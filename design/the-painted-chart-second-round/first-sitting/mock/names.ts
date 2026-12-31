// Issue #1616, items 1 and 7. Where the names go once the marks are pictures. Three rules over the engine's own spots, order and arena: "fall" (today's, a mark claims nothing), "keep" (every mark keeps the feature names out, and a name with no spot left is not drawn) and "seek" (the same, and a name is given more spots to try before it is dropped).
import { chaikinSmooth } from "../../../src/terrain/contours.ts";
import type { LabelArena, RenderCtx } from "../../../src/render/context.ts";
import { boxesOverlap, centroidOf, polyBoxOverlapFraction, rotatedRect, rotatedSpanBoxes, textBox, WIDTH_FACTOR, type Box, type Pt } from "../../../src/render/geometry.ts";
import { interiorProbes } from "../../../src/render/layers/label-probes.ts";
import { boxMeetsRiver } from "../../../src/render/layers/river-clearance.ts";
import { reachPlacements } from "../../../src/render/layers/river-label-placement.ts";
import { FONT_SIZE, REGION_FONT_SIZE, type LabelAnchor } from "../../../src/render/layers/settlements.ts";
import { insideSheet } from "../../../src/render/layers/sheet-room.ts";
import { markGrowth } from "../../../src/render/layers/settlement-marks.ts";
import { namedForestBlob } from "../../../src/render/named-forest.ts";
import { el, type SvgNode } from "../../../src/render/svg.ts";
import type { World } from "../../../src/world/types.ts";
import { boxAt, type Kind } from "./marks.ts";

export type Rule = "fall" | "keep" | "seek";
export type Seat = { readonly i: number; readonly kind: Kind; readonly rank: Kind; readonly name: string; readonly x: number; readonly y: number; readonly k: number; readonly box: Box; readonly realm: number | null; readonly tier: "capital" | "seat" | "town" | "village" | "hamlet" | "farmstead" | "mill"; readonly ruined: boolean; readonly dot: boolean };
export type SetName = { readonly node: SvgNode; readonly box: Box; readonly seat: Seat };

const RANK = { capital: 0, seat: 1, town: 2, village: 3, hamlet: 4, farmstead: 5, mill: 5 } as const;
const FINER = new Set(["farmstead", "mill"]);

/** Issue #1130's other answer: today's dots for a town and a village on the whole map (settlementGlyph's own sizes), a picture from the first close-up down. */
export const DOT = { town: 3.4, village: 2.3 } as const;
const dotBox = (x: number, y: number, r: number): Box => ({ x: x - r - 1, y: y - r - 1, w: 2 * r + 2, h: 2 * r + 2 });
/** A painted mark's scale on a close-up is the engine's own growth with depth and not its half-again for a castle, since the painted castle already stands twice as tall as today's. */
export function seatsOf(ctx: RenderCtx, dots = false): Seat[] {
  const { world, proj } = ctx;
  const k = (proj.widthPx / 1500) * markGrowth(world);
  const realmOf = new Map(world.realms.seats.map((s, r) => [s, r] as const));
  return world.settlements.map((s, i) => {
    const tier = s.kind === "capital" ? "capital" : realmOf.has(i) ? "seat" : s.kind;
    const kind: Kind = s.ruined ? "ruin" : tier;
    const x = proj.px(s.x), y = proj.py(s.y);
    return { i, kind, rank: tier, name: s.name, x, y, k, dot: dots && (kind === "town" || kind === "village"), box: dots && (kind === "town" || kind === "village") ? dotBox(x, y, DOT[kind] * k) : boxAt(kind, x, y, k), realm: !s.ruined && (tier === "capital" || tier === "seat") ? (realmOf.get(i) ?? null) : null, tier, ruined: !!s.ruined } as Seat;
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
  const fs = (region ? REGION_FONT_SIZE : FONT_SIZE)[tier] * k;
  const upper = tier === "capital" || tier === "seat";
  const text = tier === "mill" ? `${seat.name} Mill` : seat.name;
  const ls = tier === "capital" ? 0.8 : tier === "seat" ? 0.5 : 0;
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
    node: el("text", { x: at.x.toFixed(2), y: at.y.toFixed(2), "text-anchor": at.anchor, "font-family": style.fontFamily, "font-size": fs.toFixed(1), ...(tier === "capital" ? { "font-weight": "bold" } : {}), ...(ls ? { "letter-spacing": ls } : {}), ...(seat.ruined ? { "font-style": "italic" } : {}) }, [upper ? text.toUpperCase() : text]),
  };
}
export const isFiner = (s: Seat): boolean => FINER.has(s.tier);

const RIVER_OVERLAP = 0.15;
/** Where a river's name may lie across its river, in sheet units from the water to the letters' foot: over it as today, under it, then a line further off on either side. */
const SEEK_LINES = [-4, 11, -14, 21];
export type WaterName = { readonly kind: "river" | "lake" | "wood"; readonly name: string; readonly node: SvgNode; readonly ink: ReadonlyArray<Pt> };

/** The engine's river names (riverLabelNodes in src/render/layers/feature-labels.ts) with two changes in "seek": twice as many reaches are tried, and each is tried on both sides of its river, near and then a line further off. A mark refuses a name's letters outright, where the engine's own rule lets a name graze it by up to 15%. */
export function riverNames(ctx: RenderCtx, seats: ReadonlyArray<Seat>, rule: Rule): WaterName[] {
  const { world, proj, style, labels } = ctx;
  const k = proj.widthPx / 1500;
  const fs = 10.5 * k;
  const named = [...world.names.rivers.entries()].map(([idx, name]) => ({ river: world.rivers[idx]!, name })).sort((a, b) => b.river.points.length - a.river.points.length);
  return named.flatMap(({ river, name }) => {
    const pts = chaikinSmooth(river.points.map((p) => [proj.px(p.x), proj.py(p.y)] as const), false, 2);
    const reaches = reachPlacements(pts, name.length * fs * 0.52, rule === "seek" ? 16 : 8);
    const tries = (rule === "seek" ? SEEK_LINES : SEEK_LINES.slice(0, 1)).flatMap((dy) => reaches.map((r) => ({ r, dy: dy * k })));
    const inkOf = (r: (typeof reaches)[number], dy: number): Pt[] => rotatedRect(textBox(r.x, r.y + dy, name, fs, "middle"), r.angleDeg, r.x, r.y);
    const hit = tries.find(({ r, dy }) => {
      const box = textBox(r.x, r.y + dy, name, fs, "middle");
      const ink = inkOf(r, dy);
      if (rule === "seek" && (!insideSheet(polyBounds(ink), proj) || seats.some((s) => polyBoxOverlapFraction(ink, s.box) > 0))) return false;
      return labels.tryClaimPoly(ink, rotatedSpanBoxes(box, r.angleDeg, r.x, r.y), RIVER_OVERLAP);
    });
    if (!hit) return [];
    const { r, dy } = hit;
    return [{ kind: "river" as const, name, ink: inkOf(r, dy), node: el("text", { x: r.x.toFixed(1), y: r.y.toFixed(1), "text-anchor": "middle", transform: `rotate(${r.angleDeg.toFixed(1)} ${r.x.toFixed(1)} ${r.y.toFixed(1)})`, "font-family": style.fontFamily, "font-size": fs.toFixed(1), "font-style": "italic" }, [el("tspan", { dy: dy.toFixed(1) }, [name])]) }];
  });
}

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
    const tries: Pt[] = [{ x, y }, { x, y: y - 15 * k }, { x, y: y + 15 * k }, ...(rule === "seek" ? [{ x: x + w, y }, { x: x - w, y }, { x, y: y - 27 * k }, { x, y: y + 27 * k }] : [])];
    const at = tries.find((p) => labels.tryClaim(textBox(p.x, p.y, lake.name, fs, "middle"), 3));
    return at ? [{ kind: "lake", name: lake.name, ink: corners(textBox(at.x, at.y, lake.name, fs, "middle")), node: plain(ctx, at, lake.name, fs) }] : [];
  });
  const blob = namedForestBlob(world);
  const forest = world.names.forest;
  if (!forest || blob === null) return lakes;
  const c = centroidOf(blob.map((i) => ({ x: proj.px(i % world.elev.w), y: proj.py((i / world.elev.w) | 0) })));
  const fs = 12.5 * k;
  const at = [...[0, -26, 26, -52, 52].map((d) => ({ x: c.x, y: c.y + d * k })), ...interiorProbes(blob, world.elev.w, proj, c)].find((p) => labels.tryClaim(textBox(p.x, p.y, forest, fs, "middle"), 4));
  return at ? [...lakes, { kind: "wood", name: forest, ink: corners(textBox(at.x, at.y, forest, fs, "middle")), node: plain(ctx, at, forest, fs) }] : lakes;
}

/** The world without the names those three functions place, so the engine's own layer places the rest. */
export const withoutWaters = (world: World): World => ({ ...world, names: { ...world.names, rivers: new Map(), lakes: [], forest: null } });
export type Recording = LabelArena & { readonly boxes: Box[] };
