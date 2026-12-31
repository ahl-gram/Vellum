// Issue #1616, items 1 and 7. Where the names go once the marks are pictures. Three rules over the engine's own spots, order and arena: "fall" (today's, a mark claims nothing), "keep" (every mark keeps the feature names out, and a name with no spot left is not drawn) and "seek" (the same, and a name is given more spots to try before it is dropped).
import { chaikinSmooth } from "../../../src/terrain/contours.ts";
import { createLabelArena, type LabelArena, type RenderCtx } from "../../../src/render/context.ts";
import { boxesOverlap, centroidOf, polyBoxOverlapFraction, rotatedRect, rotatedSpanBoxes, spacedTextBox, textBox, WIDTH_FACTOR, type Box, type Pt } from "../../../src/render/geometry.ts";
import { featureLabelsLayer } from "../../../src/render/layers/feature-labels.ts";
import { realmNameBox } from "../../../src/render/layers/glyph-clearance.ts";
import { planCartouche, type CartouchePlan } from "../../../src/render/layers/cartouche.ts";
import { planCompass, type CompassPlan } from "../../../src/render/layers/compass.ts";
import { interiorProbes } from "../../../src/render/layers/label-probes.ts";
import { planLegend } from "../../../src/render/layers/legend.ts";
import { boxMeetsRiver } from "../../../src/render/layers/river-clearance.ts";
import { reachPlacements } from "../../../src/render/layers/river-label-placement.ts";
import { FONT_SIZE, REGION_FONT_SIZE, settlementsLayer, type LabelAnchor } from "../../../src/render/layers/settlements.ts";
import { planScalebar, scalebarBacking } from "../../../src/render/layers/scalebar.ts";
import { insideSheet } from "../../../src/render/layers/sheet-room.ts";
import { markGrowth } from "../../../src/render/layers/settlement-marks.ts";
import { namedForestBlob } from "../../../src/render/named-forest.ts";
import { el, type SvgNode } from "../../../src/render/svg.ts";
import type { World } from "../../../src/world/types.ts";
import { boxOf, type Dress } from "./dress.ts";
import type { Kind } from "./places.ts";
import { roomOf, typeOf } from "./arms.ts";

/** "stay" is ruling 6: a name looks for a clear spot, and one that finds none keeps the spot today's rule gives it, on the mark, and is drawn. */
export type Rule = "fall" | "keep" | "seek" | "stay";
export type Seat = { readonly i: number; readonly kind: Kind; readonly rank: Kind; readonly name: string; readonly x: number; readonly y: number; readonly k: number; readonly box: Box; readonly realm: number | null; readonly tier: "capital" | "seat" | "town" | "village" | "hamlet" | "farmstead" | "mill"; readonly ruined: boolean; readonly dot: boolean };
export type SetName = { readonly node: SvgNode; readonly box: Box; readonly seat: Seat };

const RANK = { capital: 0, seat: 1, town: 2, village: 3, hamlet: 4, farmstead: 5, mill: 5 } as const;
const FINER = new Set(["farmstead", "mill"]);

/** Issue #1130's other answer: today's dots for a town and a village on the whole map (settlementGlyph's own sizes), a picture from the first close-up down. */
export const DOT = { town: 3.4, village: 2.3 } as const;
const dotBox = (x: number, y: number, r: number): Box => ({ x: x - r - 1, y: y - r - 1, w: 2 * r + 2, h: 2 * r + 2 });
/** A painted mark's scale on a close-up is the engine's own growth with depth and not its half-again for a castle, since the painted castle already stands twice as tall as today's. */
export function seatsOf(ctx: RenderCtx, dress: Dress, dots = false, castle = 1): Seat[] {
  const { world, proj } = ctx;
  const grown = (proj.widthPx / 1500) * markGrowth(world);
  const realmOf = new Map(world.realms.seats.map((s, r) => [s, r] as const));
  return world.settlements.map((s, i) => {
    const tier = s.kind === "capital" ? "capital" : realmOf.has(i) ? "seat" : s.kind;
    const kind: Kind = s.ruined ? "ruin" : tier;
    const x = proj.px(s.x), y = proj.py(s.y), k = kind === "capital" || kind === "seat" ? grown * castle : grown;
    return { i, kind, rank: tier, name: s.name, x, y, k, dot: dots && (kind === "town" || kind === "village"), box: dots && (kind === "town" || kind === "village") ? dotBox(x, y, DOT[kind] * k) : boxOf(dress, kind, { x, y, k }), realm: !s.ruined && (tier === "capital" || tier === "seat") ? (realmOf.get(i) ?? null) : null, tier, ruined: !!s.ruined } as Seat;
  }).sort((a, b) => RANK[a.tier] - RANK[b.tier]);
}

type Spot = { readonly x: number; readonly y: number; readonly anchor: LabelAnchor };
/** The engine's eight spots in its own order (labelCandidates in src/render/layers/settlements.ts), measured from the edge of the painted mark rather than from the middle of a dot. */
function spotsRound(box: Box, py: number, fs: number, gap: number): Spot[] {
  const r = box.x + box.w, b = box.y + box.h, cx = box.x + box.w / 2;
  return [
    { x: r + gap, y: py + fs * 0.24, anchor: "start" }, { x: box.x - gap, y: py + fs * 0.24, anchor: "end" },
    { x: cx, y: box.y - gap, anchor: "middle" }, { x: cx, y: b + gap * 0.4 + fs * 0.8, anchor: "middle" },
    { x: r + gap * 0.5, y: box.y + fs * 0.5, anchor: "start" }, { x: r + gap * 0.5, y: b + fs * 0.7, anchor: "start" },
    { x: box.x - gap * 0.5, y: box.y + fs * 0.5, anchor: "end" }, { x: box.x - gap * 0.5, y: b + fs * 0.7, anchor: "end" },
  ];
}

export function placeSettlementName(ctx: RenderCtx, seat: Seat, seats: ReadonlyArray<Seat>, rule: Rule): SetName | null {
  const { world, proj, labels, style } = ctx;
  const k = proj.widthPx / 1500;
  const region = world.region !== undefined;
  const { tier } = seat;
  const own = tier === "capital" || tier === "seat" ? typeOf(tier) : null, room = tier === "capital" || tier === "seat" ? roomOf(tier) : null;
  const fs = (room ? (region ? room.close : room.whole) : (region ? REGION_FONT_SIZE : FONT_SIZE)[tier]) * k, set = own ? (region ? own.close : own.whole) * k : fs;
  const upper = room?.caps ?? false;
  const text = tier === "mill" ? `${seat.name} Mill` : seat.name;
  const ls = room?.ls ?? 0;
  const tries = spotsRound(seat.box, seat.y, fs, 2.4 * k).map((at) => ({ at, box: textBox(at.x, at.y, text, fs, at.anchor, upper ? WIDTH_FACTOR.caps : WIDTH_FACTOR.mixed, ls) }));
  const rivers = region ? { cells: world.riverCells, w: world.elev.w, h: world.elev.h } : null;
  const dry = (b: Box): boolean => rivers === null || !boxMeetsRiver(b, rivers, proj);
  const inFrame = (b: Box): boolean => insideSheet(b, proj);
  const offMarks = (b: Box): boolean => rule === "fall" || seats.every((s) => s === seat || !boxesOverlap(b, s.box, 0.5));
  const take = (fits: (b: Box) => boolean): (typeof tries)[number] | undefined => tries.find(({ box }) => fits(box) && labels.tryClaim(box));
  const dropped = tier !== "capital" && tier !== "seat" && tier !== "town";
  const placed = take((b) => offMarks(b) && dry(b) && inFrame(b)) ?? (region ? take((b) => offMarks(b) && inFrame(b)) : undefined) ?? (rule === "keep" && dropped ? undefined : take(inFrame)) ?? (dropped ? undefined : (tries.find(({ box }) => inFrame(box)) ?? tries[0]));
  if (placed === undefined) return null;
  const { at, box } = placed;
  return {
    seat, box,
    node: el("text", { x: at.x.toFixed(2), y: at.y.toFixed(2), "text-anchor": at.anchor, "font-family": style.fontFamily, "font-size": set.toFixed(1), ...(own?.bold ? { "font-weight": "bold" } : {}), ...(own ? { "letter-spacing": own.ls } : {}), ...(seat.ruined ? { "font-style": "italic" } : {}) }, [own?.caps ? text.toUpperCase() : text]),
  };
}
const isSeek = (rule: Rule): boolean => rule === "seek" || rule === "stay";
export const isFiner = (s: Seat): boolean => FINER.has(s.tier);
/** From the back of the sheet to the front, and a hamlet, farm or mill after the great places, since a mill can stand inside its castle's picture and would be lost behind it. */
export const byDepth = (a: Seat, b: Seat): number => Number(isFiner(a)) - Number(isFiner(b)) || a.y - b.y;

const RIVER_OVERLAP = 0.15;
/** Where a river's name may lie across its river, in sheet units from the water to the letters' foot: over it as today, under it, then a line further off on either side. */
const SEEK_LINES = [-4, 11, -14, 21];
export type WaterName = { readonly kind: "river" | "lake" | "wood"; readonly name: string; readonly node: SvgNode; readonly ink: ReadonlyArray<Pt>; /** What it claims, so a second arena can be told of it. */ readonly foot: ReadonlyArray<Box> };

/** The engine's river names (riverLabelNodes in src/render/layers/feature-labels.ts) with two changes in "seek": twice as many reaches are tried, and each is tried on both sides of its river, near and then a line further off. A mark refuses a name's letters outright, where the engine's own rule lets a name graze it by up to 15%. */
export function riverNames(ctx: RenderCtx, seats: ReadonlyArray<Seat>, rule: Rule, walls: ReadonlyArray<Box> = []): WaterName[] {
  const { world, proj, style, labels } = ctx;
  const k = proj.widthPx / 1500;
  const fs = 10.5 * k;
  const named = [...world.names.rivers.entries()].map(([idx, name]) => ({ river: world.rivers[idx]!, name })).sort((a, b) => b.river.points.length - a.river.points.length);
  return named.flatMap(({ river, name }) => {
    const pts = chaikinSmooth(river.points.map((p) => [proj.px(p.x), proj.py(p.y)] as const), false, 2);
    const reaches = reachPlacements(pts, name.length * fs * 0.52, isSeek(rule) ? 16 : 8);
    const tries = (isSeek(rule) ? SEEK_LINES : SEEK_LINES.slice(0, 1)).flatMap((dy) => reaches.map((r) => ({ r, dy: dy * k })));
    const inkOf = (r: (typeof reaches)[number], dy: number): Pt[] => rotatedRect(textBox(r.x, r.y + dy, name, fs, "middle"), r.angleDeg, r.x, r.y);
    const hit = tries.find(({ r, dy }) => {
      const box = textBox(r.x, r.y + dy, name, fs, "middle");
      const ink = inkOf(r, dy);
      if (isSeek(rule) && (!insideSheet(polyBounds(ink), proj) || [...walls, ...seats.map((s) => s.box)].some((b) => polyBoxOverlapFraction(ink, b) > 0))) return false;
      return labels.tryClaimPoly(ink, rotatedSpanBoxes(box, r.angleDeg, r.x, r.y), RIVER_OVERLAP);
    });
    if (!hit) return [];
    const { r, dy } = hit;
    return [{ kind: "river" as const, name, ink: inkOf(r, dy), foot: rotatedSpanBoxes(textBox(r.x, r.y + dy, name, fs, "middle"), r.angleDeg, r.x, r.y), node: el("text", { x: r.x.toFixed(1), y: r.y.toFixed(1), "text-anchor": "middle", transform: `rotate(${r.angleDeg.toFixed(1)} ${r.x.toFixed(1)} ${r.y.toFixed(1)})`, "font-family": style.fontFamily, "font-size": fs.toFixed(1), "font-style": "italic" }, [el("tspan", { dy: dy.toFixed(1) }, [name])]) }];
  });
}

/** A range's or a sea's name, held where today's sheet prints it. */
export type Loose = { readonly kind: "range" | "sea"; readonly name: string; readonly nodes: ReadonlyArray<SvgNode>; readonly foot: ReadonlyArray<Box> };

export const corners = (b: Box): Pt[] => [{ x: b.x, y: b.y }, { x: b.x + b.w, y: b.y }, { x: b.x + b.w, y: b.y + b.h }, { x: b.x, y: b.y + b.h }];
const polyBounds = (p: ReadonlyArray<Pt>): Box => { const xs = p.map((q) => q.x), ys = p.map((q) => q.y); const x = Math.min(...xs), y = Math.min(...ys); return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }; };

const plain = (ctx: RenderCtx, at: Pt, name: string, fs: number): SvgNode => el("text", { x: at.x.toFixed(1), y: at.y.toFixed(1), "text-anchor": "middle", "font-family": ctx.style.fontFamily, "font-size": fs.toFixed(1), "font-style": "italic" }, [name]);

/** The engine's lake and forest names, at its own sizes and in its own order of spots; "seek" adds four spots round a lake. */
export function lakeAndWoodNames(ctx: RenderCtx, rule: Rule): WaterName[] {
  const { world, proj, labels } = ctx;
  const k = proj.widthPx / 1500;
  const lakes = world.names.lakes.flatMap((lake): WaterName[] => {
    const x = proj.px(lake.x), y = proj.py(lake.y), fs = 11.5 * k;
    const w = lake.name.length * fs * 0.28;
    const tries: Pt[] = [{ x, y }, { x, y: y - 15 * k }, { x, y: y + 15 * k }, ...(isSeek(rule) ? [{ x: x + w, y }, { x: x - w, y }, { x, y: y - 27 * k }, { x, y: y + 27 * k }] : [])];
    const at = tries.find((p) => { const b = textBox(p.x, p.y, lake.name, fs, "middle"); return (!isSeek(rule) || insideSheet(b, proj)) && labels.tryClaim(b, 3); });
    return at ? [{ kind: "lake", name: lake.name, ink: corners(textBox(at.x, at.y, lake.name, fs, "middle")), foot: [textBox(at.x, at.y, lake.name, fs, "middle")], node: plain(ctx, at, lake.name, fs) }] : [];
  });
  const blob = namedForestBlob(world);
  const forest = world.names.forest;
  if (!forest || blob === null) return lakes;
  const c = centroidOf(blob.map((i) => ({ x: proj.px(i % world.elev.w), y: proj.py((i / world.elev.w) | 0) })));
  const fs = 12.5 * k;
  const at = [...[0, -26, 26, -52, 52].map((d) => ({ x: c.x, y: c.y + d * k })), ...interiorProbes(blob, world.elev.w, proj, c)].find((p) => labels.tryClaim(textBox(p.x, p.y, forest, fs, "middle"), 4));
  return at ? [...lakes, { kind: "wood", name: forest, ink: corners(textBox(at.x, at.y, forest, fs, "middle")), foot: [textBox(at.x, at.y, forest, fs, "middle")], node: plain(ctx, at, forest, fs) }] : lakes;
}

/** The world without the names those three functions place, so the engine's own layer places the rest. */
export const withoutWaters = (world: World): World => ({ ...world, names: { ...world.names, rivers: new Map(), lakes: [], forest: null } });
export type Recording = LabelArena & { readonly boxes: Box[] };

export function recordingOf(boxes: ReadonlyArray<Box> = []): Recording {
  const inner = createLabelArena(), kept: Box[] = [];
  const own: Recording = {
    boxes: kept,
    tryClaim: (b, pad) => inner.tryClaim(b, pad) && (kept.push(b), true),
    tryClaimAll: (bs, pad) => inner.tryClaimAll(bs, pad) && (kept.push(...bs), true),
    tryClaimPoly: (poly, foot, f) => inner.tryClaimPoly(poly, foot, f) && (kept.push(...foot), true),
    claim: (b) => { kept.push(b); inner.claim(b); },
  };
  for (const b of boxes) own.claim(b);
  return own;
}

const clearOf = (walls: ReadonlyArray<Box>, foot: ReadonlyArray<Box>): boolean => !foot.some((f) => walls.some((b) => boxesOverlap(f, b, 0)));
const sameName = (a: WaterName, b: WaterName): boolean => a.kind === b.kind && a.name === b.name;
const watersBy = (ctx: RenderCtx, seats: ReadonlyArray<Seat>, rule: Rule, walls: ReadonlyArray<Box> = []): WaterName[] => (isSeek(rule) ? [...lakeAndWoodNames(ctx, rule), ...riverNames(ctx, seats, rule, walls)] : [...riverNames(ctx, seats, rule), ...lakeAndWoodNames(ctx, rule)]);
/** Which names a sheet gives its waters and its wood. `taken` is every name and panel already set; `marks` is what "fall" pays no heed to. Under "stay" a name that found no clear spot goes down first, where today's rule puts it, and the others look again around it, until every name in `carried` that today's rule would draw is drawn: a name no sheet has carried is not put on a town to make room for it. */
export function setWaters(ctx: RenderCtx, seats: ReadonlyArray<Seat>, rule: Rule, taken: ReadonlyArray<Box>, marks: ReadonlyArray<Box>, carried: ReadonlyArray<WaterName> = [], walls: ReadonlyArray<Box> = []): { readonly waters: ReadonlyArray<WaterName>; readonly stayed: ReadonlyArray<WaterName> } {
  const on = (boxes: ReadonlyArray<Box>, r: Rule): WaterName[] => watersBy({ ...ctx, labels: recordingOf(boxes) }, seats, r);
  if (rule === "fall") return { waters: on(taken, rule), stayed: [] };
  if (rule !== "stay") return { waters: on([...taken, ...marks], rule), stayed: [] };
  const today = on(taken, "fall");
  let stayed: ReadonlyArray<WaterName> = [];
  for (;;) {
    const kept = stayed, world = withoutNamed(ctx.world, kept);
    const sought = watersBy({ ...ctx, world, labels: recordingOf([...taken, ...marks, ...kept.flatMap((n) => n.foot)]) }, seats, "seek", walls);
    const missing = today.filter((t) => clearOf(walls, t.foot) && carried.some((n) => sameName(n, t)) && ![...sought, ...kept].some((n) => sameName(n, t)));
    if (missing.length === 0) return { waters: [...kept, ...sought], stayed: kept };
    stayed = [...kept, ...missing];
  }
}
const withoutNamed = (world: World, set: ReadonlyArray<WaterName>): World => {
  const has = (kind: WaterName["kind"], name: string): boolean => set.some((n) => n.kind === kind && n.name === name);
  return { ...world, names: { ...world.names, rivers: new Map([...world.names.rivers].filter(([, name]) => !has("river", name))), lakes: world.names.lakes.filter((l) => !has("lake", l.name)), forest: world.names.forest && has("wood", world.names.forest) ? null : world.names.forest } };
};

const kids = (n: SvgNode): SvgNode[] => n.children.filter((c): c is SvgNode => typeof c !== "string");
type Features = ReturnType<typeof featureLabelsLayer>;
type Room = Parameters<typeof featureLabelsLayer>[1];
export type Named = { readonly placed: ReadonlyArray<SetName>; readonly features: Features; readonly waters: ReadonlyArray<WaterName>; readonly stayed: ReadonlyArray<WaterName>; /** Range and sea names held at today's spot. */ readonly loose: ReadonlyArray<Loose>; readonly boxes: ReadonlyArray<Box>; /** Where today's sheet has the names that a panel has left no spot for. */ readonly barred: ReadonlyArray<Box> };

/** What a sheet laid by today's rule prints: which names, and where. */
export type Today = { readonly waters: ReadonlyArray<WaterName>; readonly places: ReadonlyMap<number, SetName>; readonly loose: ReadonlyArray<Loose>; /** Every box today's sheet has claimed by then. */ readonly boxes: ReadonlyArray<Box>; readonly realms: ReadonlyArray<Box> };
/** The sea's and the range's names among a layer's nodes, with the ground each stands on. */
function looseOf(ctx: RenderCtx, others: ReadonlyArray<SvgNode>): Loose[] {
  const sea = others.find((n) => n.children[0] === ctx.world.names.sea && n.attrs["font-style"] === "italic"), at = others.findIndex((n) => n.attrs["class"] === "range-casing"), v = (n: SvgNode, k: string): number => Number(n.attrs[k]);
  /** The range's name stands turned in its casing, so its foot is the casing's own, turned as the engine turns it. */
  const footOf = (rect: SvgNode): Box[] => { const [a, cx, cy] = /rotate\((\S+) (\S+) (\S+)\)/.exec(String(rect.attrs["transform"]))!.slice(1).map(Number) as [number, number, number]; return rotatedSpanBoxes({ x: v(rect, "x"), y: v(rect, "y"), w: v(rect, "width"), h: v(rect, "height") }, a, cx, cy); };
  return [...(sea ? [{ kind: "sea" as const, name: ctx.world.names.sea, nodes: [sea], foot: [spacedTextBox(v(sea, "x"), v(sea, "y"), ctx.world.names.sea, v(sea, "font-size"), v(sea, "letter-spacing"))] }] : []), ...(at < 0 ? [] : [{ kind: "range" as const, name: ctx.world.names.range!, nodes: others.slice(at, at + 2), foot: footOf(others[at]!) }])];
}
/** Today's own layout, with today's marks, round the panels it is given. */
function asToday(ctx: RenderCtx, seats: ReadonlyArray<Seat>, room: Room, panels: ReadonlyArray<Box>): Today {
  const labels = recordingOf(panels), own = { ...ctx, labels }, draft = settlementsLayer(own);
  const features = featureLabelsLayer({ ...own, world: withoutWaters(ctx.world) }, room), others = kids(features.node);
  const loose = looseOf(ctx, others);
  const waters = watersBy(own, [], "fall"), groups = kids(draft.finish().node);
  const places = new Map(groups.flatMap((g): Array<readonly [number, SetName]> => {
    const i = Number(g.attrs["data-idx"]), seat = seats.find((q) => q.i === i), node = kids(g).find((c) => c.tag === "text");
    if (!node || !seat) return [];
    const caps = seat.tier === "capital" || seat.tier === "seat", text = seat.tier === "mill" ? `${seat.name} Mill` : seat.name, at = String(node.attrs["text-anchor"] ?? "start") as LabelAnchor;
    return [[i, { seat, node, box: textBox(Number(node.attrs["x"]), Number(node.attrs["y"]), text, Number(node.attrs["font-size"]), at, caps ? WIDTH_FACTOR.caps : WIDTH_FACTOR.mixed, Number(node.attrs["letter-spacing"] ?? 0)) }]];
  }));
  return { waters, places, loose, boxes: labels.boxes, realms: features.realmAnchors.map(realmNameBox) };
}
/** Today's map as a reader has it: the shipped sheet's own names, laid round its own title, scale, compass and key. This is what "as is" means in ruling 6. The key it is laid round is today's and not the painted one, which is larger. */
export function todaysSheet(ctx: RenderCtx, seats: ReadonlyArray<Seat>, keyed: boolean): Today & { readonly panels: ReadonlyArray<Box>; readonly title: CartouchePlan; readonly compass: CompassPlan | null } {
  const { world, proj } = ctx, title = planCartouche(ctx), scale = planScalebar(ctx, title.rect), legend = keyed ? planLegend(ctx, [title.rect, scale.box]) : null, compass = planCompass(ctx, title, scale.box, legend?.box);
  const extra = [...(legend ? [legend.box] : []), ...(compass ? [compass.box] : [])], panels = [title.rect, scale.box, ...extra];
  const room = world.region === undefined ? null : { furniture: [title.rect, scalebarBacking(scale.box, proj.widthPx / 1500), ...extra], dry: (b: Box) => !boxMeetsRiver(b, { cells: world.riverCells, w: world.elev.w, h: world.elev.h }, proj) };
  return { ...asToday(ctx, seats, room, panels), panels, title, compass };
}

const withoutLoose = (world: World, held: ReadonlyArray<Loose>): World => ({ ...world, names: { ...world.names, ...(held.some((h) => h.kind === "range") ? { range: null } : {}), ...(held.some((h) => h.kind === "sea") ? { sea: "" } : {}) } });
const says = (f: Features, l: Loose): boolean => kids(f.node).some((n) => n.tag === "text" && n.children[0] === (l.kind === "range" ? l.name.toUpperCase() : l.name));
type Held = { readonly waters: ReadonlyArray<WaterName>; readonly first: ReadonlySet<number>; readonly pinned: ReadonlyArray<SetName>; readonly loose: ReadonlyArray<Loose> };
const NONE: Held = { waters: [], first: new Set(), pinned: [], loose: [] };

/** Every name on a sheet, in the engine's order. Under "stay" the sheet is laid until every name `base` (today's map, todaysSheet) prints is on it: one that has lost its place to another is given back today's spot before the others look for theirs. `furniture` is every box already set; `walls` those of them that are panels, which no name may lie under, not even one that stays. */
export function layNames(ctx: RenderCtx, seats: ReadonlyArray<Seat>, rule: Rule, room: Room, furniture: ReadonlyArray<Box>, base: Today | null = null, walls: ReadonlyArray<Box> = []): Named {
  const keepOff = rule === "fall" ? [] : seats.filter((s) => !isFiner(s)).map((s) => s.box), kept = (boxes: ReadonlyArray<Box>): boolean => boxes.length > 0;
  const today = rule === "stay" ? asToday(ctx, seats, room, furniture) : null, fallen = today ? layNames(ctx, seats, "fall", room, furniture).waters.filter((n) => !today.waters.some((t) => sameName(n, t))) : [], carried = today ? [...today.waters, ...fallen] : [];
  const once = (h: Held): Named => {
    const pin = new Set(h.pinned.map((n) => n.seat.i)), arena = recordingOf([...furniture, ...h.waters.flatMap((n) => n.foot), ...h.pinned.map((n) => n.box), ...h.loose.flatMap((l) => l.foot)]), own = { ...ctx, labels: arena }, order = (list: ReadonlyArray<Seat>): Seat[] => [...list.filter((s) => h.first.has(s.i)), ...list.filter((s) => !h.first.has(s.i))];
    for (const s of seats.filter(isFiner)) arena.claim(s.box);
    const placeAll = (list: ReadonlyArray<Seat>): SetName[] => list.filter((s) => !pin.has(s.i)).flatMap((s) => { const n = placeSettlementName(own, s, seats, rule); return n ? [n] : []; });
    const lostFine = seats.filter((s) => isFiner(s) && h.first.has(s.i)), early = placeAll([...order(seats.filter((s) => !isFiner(s))), ...lostFine]), before = [...arena.boxes], rest = withoutLoose(withoutWaters(ctx.world), h.loose);
    /** The realm, range and sea names look clear of the marks as well; one that finds nowhere takes the spot it would have had without them. */
    const free = recordingOf(before), loose = featureLabelsLayer({ ...ctx, world: rest, labels: free }, room), clear = recordingOf([...before, ...keepOff]), tight = kept(keepOff) ? featureLabelsLayer({ ...ctx, world: rest, labels: clear }, room) : loose;
    const whole = kids(tight.node).length >= kids(loose.node).length, chosen = whole ? tight : loose, features: Features = h.loose.length === 0 ? chosen : { ...chosen, node: { ...chosen.node, children: [...h.loose.flatMap((l) => l.nodes), ...kids(chosen.node).filter((n) => n.children[0] !== "")] } };
    for (const b of (whole && kept(keepOff) ? clear : free).boxes.slice(whole && kept(keepOff) ? before.length + keepOff.length : before.length)) arena.claim(b);
    const { waters, stayed } = setWaters({ ...ctx, world: withoutNamed(ctx.world, h.waters) }, seats, rule, arena.boxes, keepOff, carried, walls);
    for (const n of waters) for (const b of n.foot) arena.claim(b);
    for (const b of keepOff) arena.claim(b);
    const placed = [...h.pinned, ...early, ...placeAll(seats.filter((s) => isFiner(s) && !h.first.has(s.i)))];
    return { placed, features, waters: [...h.waters, ...waters], stayed: [...h.waters, ...stayed], loose: h.loose, boxes: arena.boxes, barred: [] };
  };
  if (today === null) return once(NONE);
  /** Where a name goes that has to be held: the spot it had, or, where a panel lies on that, the first spot it finds with nothing in its way but panels, marks and names already held, and then with the marks let go. Nothing at all means a panel has it. */
  const spotFor = (n: WaterName, h: Held): WaterName | null => {
    if (clearOf(walls, n.foot)) return n;
    const others = [...furniture, ...h.waters.flatMap((q) => q.foot), ...h.pinned.map((q) => q.box), ...h.loose.flatMap((q) => q.foot)], alone = onlyNamed(ctx.world, n);
    const look = (r: Rule, who: ReadonlyArray<Seat>, more: ReadonlyArray<Box>): WaterName | undefined => watersBy({ ...ctx, world: alone, labels: recordingOf([...others, ...more]) }, who, r, walls).find((q) => clearOf(walls, q.foot));
    return look("seek", seats, keepOff) ?? look("seek", [], []) ?? slid(n.foot, others, (dx, dy) => shifted(n, dx, dy));
  };
  /** The least step that takes a name off the panel lying on today's spot, clear of every name held; off the marks too if it can be. */
  const slid = <T,>(foot: ReadonlyArray<Box>, others: ReadonlyArray<Box>, to: (dx: number, dy: number) => T, far = 32): T | null => {
    const k = ctx.proj.widthPx / 1500, by = (dx: number, dy: number): Box[] => foot.map((b) => ({ ...b, x: b.x + dx * k, y: b.y + dy * k }));
    const fits = (d: readonly [number, number], more: ReadonlyArray<Box>): boolean => { const at = by(...d); return at.every((b) => insideSheet(b, ctx.proj)) && clearOf([...walls, ...others, ...more], at); };
    const steps = SLIDES.filter(([x, y]) => x * x + y * y <= far * far), hit = steps.find((d) => fits(d, keepOff)) ?? steps.find((d) => fits(d, []));
    return hit ? to(hit[0] * k, hit[1] * k) : null;
  };
  /** The same for the range's and the sea's: a step off the panel, or failing that wherever the engine would set that name alone, clear of the marks if it can be. */
  const looseSpot = (l: Loose, others: ReadonlyArray<Box>): Loose | null => {
    const step = slid(l.foot, others, (dx, dy) => ({ ...l, foot: l.foot.map((b) => ({ ...b, x: b.x + dx, y: b.y + dy })), nodes: l.nodes.map((n) => moveNode(n, dx, dy)) }));
    const alone = { ...ctx.world, names: { ...ctx.world.names, ...(l.kind === "sea" ? { range: null } : { sea: "" }), realms: [] } };
    const look = (more: ReadonlyArray<Box>): Loose | undefined => looseOf(ctx, kids(featureLabelsLayer({ ...ctx, world: withoutWaters(alone), labels: recordingOf([...others, ...more]) }, room).node)).find((q) => q.kind === l.kind && clearOf([...walls, ...others], q.foot));
    return step ?? look(keepOff) ?? look([]) ?? null;
  };
  let h = NONE, laid = once(h);
  const givenUp = new Set<string>();
  /** A place that still finds no room after it has gone first keeps the very spot today's sheet gives it. A water that only the new marks' own fall would have named is given that spot unless a name already held has it. */
  for (let i = 0; i < 12; i++) {
    const gone = (n: WaterName): boolean => !laid.waters.some((q) => sameName(q, n)) && !givenUp.has(`${n.kind} ${n.name}`), hits = (a: ReadonlyArray<Box>, b: ReadonlyArray<Box>): boolean => a.some((f) => b.some((g) => boxesOverlap(f, g, 0)));
    const sure = [...today.waters.filter(gone), ...(base?.waters ?? []).filter((n) => gone(n) && !today.waters.some((q) => sameName(q, n)))], lost = [...sure, ...fallen.filter((n) => gone(n) && !sure.some((q) => sameName(q, n)) && ![...h.waters, ...sure].some((q) => hits(q.foot, n.foot)))];
    const printed = new Map([...(base?.places ?? []), ...today.places]), missed = [...printed.keys()].filter((q) => !laid.placed.some((p) => p.seat.i === q) && !givenUp.has(`place ${q}`));
    const unsaid = (base?.loose ?? []).filter((l) => !says(laid.features, l) && !givenUp.has(l.kind));
    if (lost.length === 0 && missed.length === 0 && unsaid.length === 0) break;
    const loose = [...h.loose];
    for (const l of unsaid) { const at = clearOf(walls, l.foot) ? l : looseSpot(l, [...furniture, ...h.waters.flatMap((q) => q.foot), ...h.pinned.map((q) => q.box), ...loose.flatMap((q) => q.foot)]); if (at) loose.push(at); else givenUp.add(l.kind); }
    let waters = h.waters;
    for (const n of lost) { const at = spotFor(n, { ...h, waters, loose }); if (at) waters = [...waters, at]; else givenUp.add(`${n.kind} ${n.name}`); }
    const pinned = [...h.pinned];
    for (const q of missed.filter((m) => h.first.has(m))) { const n = printed.get(q)!, at = clearOf(walls, [n.box]) ? n : slid([n.box], [...furniture, ...pinned.map((p) => p.box)], (dx, dy) => ({ ...n, box: { ...n.box, x: n.box.x + dx, y: n.box.y + dy }, node: moveNode(n.node, dx, dy) }), BESIDE); if (at) pinned.push(at); else givenUp.add(`place ${q}`); }
    h = { waters, loose, pinned, first: new Set([...h.first, ...missed]) }; laid = once(h);
  }
  const all = [...today.waters, ...(base?.waters ?? []), ...(base?.loose ?? []), ...fallen];
  return { ...laid, barred: all.filter((n) => givenUp.has(`${n.kind} ${n.name}`) || givenUp.has(n.kind)).flatMap((n) => n.foot) };
}
/** How far a name may slide off a panel: no further than a river's name already stands from its river when it looks for clear ground, and half as far again. Nearest first. */
const SLIDES = Array.from({ length: 17 * 17 }, (_, i) => [((i % 17) - 8) * 4, (Math.floor(i / 17) - 8) * 4] as const).filter(([x, y]) => (x || y) && x * x + y * y <= 32 * 32).sort((a, b) => a[0] * a[0] + a[1] * a[1] - b[0] * b[0] - b[1] * b[1]);
/** A place's name may step no further than this, or it no longer stands beside its place. A value picked by eye. */
const BESIDE = 12;
const moveNode = (n: SvgNode, dx: number, dy: number): SvgNode => ({ ...n, attrs: { ...n.attrs, x: (Number(n.attrs["x"]) + dx).toFixed(1), y: (Number(n.attrs["y"]) + dy).toFixed(1), ...(n.attrs["transform"] ? { transform: String(n.attrs["transform"]).replace(/rotate\((\S+) (\S+) (\S+)\)/, (_, a: string, x: string, y: string) => `rotate(${a} ${(+x + dx).toFixed(1)} ${(+y + dy).toFixed(1)})`) } : {}) } });
const shifted = (n: WaterName, dx: number, dy: number): WaterName => ({ ...n, node: moveNode(n.node, dx, dy), ink: n.ink.map((p) => ({ x: p.x + dx, y: p.y + dy })), foot: n.foot.map((b) => ({ ...b, x: b.x + dx, y: b.y + dy })) });
const onlyNamed = (world: World, n: WaterName): World => ({ ...world, names: { ...world.names, rivers: n.kind === "river" ? new Map([...world.names.rivers].filter(([, name]) => name === n.name)) : new Map(), lakes: n.kind === "lake" ? world.names.lakes.filter((l) => l.name === n.name) : [], forest: n.kind === "wood" ? n.name : null } });
