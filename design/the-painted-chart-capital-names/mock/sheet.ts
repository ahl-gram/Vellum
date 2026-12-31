// Issue #1616. A painted sheet, set from the engine's own layers in renderMap's order (src/render/map-renderer.ts). The picture under it is the shipped painter's; the marks, the letters, the key and the panels are this round's. Nothing here changes what the world says.
import { minMax } from "../../../src/core/grid.ts";
import { createRng } from "../../../src/core/rng.ts";
import { coastId, coastRingsGrid } from "../../../src/render/coast.ts";
import { createLabelArena, type RenderCtx } from "../../../src/render/context.ts";
import { boxesOverlap, spacedTextBox, WIDTH_FACTOR, type Box } from "../../../src/render/geometry.ts";
import { cartoucheLayer } from "../../../src/render/layers/cartouche.ts";
import { compassLayer, planCompass } from "../../../src/render/layers/compass.ts";
import { fieldLayer, type ThemeName } from "../../../src/render/layers/field.ts";
import { glyphsLayer } from "../../../src/render/layers/glyphs.ts";
import { frameLayer } from "../../../src/render/layers/frame.ts";
import { realmNameBox } from "../../../src/render/layers/glyph-clearance.ts";
import { heraldryLayer } from "../../../src/render/layers/heraldry.ts";
import { isoLayer } from "../../../src/render/layers/iso.ts";
import { markGrowth } from "../../../src/render/layers/settlement-marks.ts";
import { realmBordersLayer, realmTintsLayer } from "../../../src/render/layers/realms.ts";
import { boxMeetsRiver } from "../../../src/render/layers/river-clearance.ts";
import { riversLayer } from "../../../src/render/layers/rivers.ts";
import { roadsLayer } from "../../../src/render/layers/roads.ts";
import { scalebarLayer } from "../../../src/render/layers/scalebar.ts";
import { seaDecorLayer } from "../../../src/render/layers/sea-decor.ts";
import { windStreamsLayer } from "../../../src/render/layers/winds.ts";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { realmTintIndices } from "../../../src/render/realm-tints.ts";
import { STYLES, type MapStyle } from "../../../src/render/style.ts";
import { el, pathFrom, renderSvg, type SvgNode } from "../../../src/render/svg.ts";
import { createProjection, marginFor, type Projection } from "../../../src/render/transform.ts";
import { coastSmoothingIterations } from "../../../src/terrain/contours.ts";
import type { World } from "../../../src/world/types.ts";
import { namesThenBeasts } from "./beasts.ts";
import { keyLayer, type KeyGround, type KeyPlan } from "./key.ts";
import { EDGES, firmPrint, isText, lettered, type Edge } from "./lettering.ts";
import { cased, panelDefs, realmBands, roseNodes, seatRose, vellum } from "./lines.ts";
import type { Letter, Look } from "./looks.ts";
import { apart, now, REALM_INK, realmFace, typeOf } from "./arms.ts";
import { FELL_BODY, fellDefs, fellPass, fellRun, type FellRun } from "./fell.ts";
import { covered, seatPanels, type PanelWay } from "./panels.ts";
import { DRESSES, type Dress } from "./dress.ts";
import { byDepth, isFiner, layNames, placeSettlementName, recordingOf, seatsOf, todaysSheet, type Recording, type Rule, type Seat, type Loose, type SetName, type WaterName } from "./names.ts";
import { asJpeg, FINENESS, pictureOf, type Extra, type Reed } from "./picture.ts";

/** Antique's marks and faces under the look's own colours: a style is a palette over one geometry (handbook/specs/chart-dress.md), and the engine's layers read these tokens. */
export function paintedStyle(look: Look): MapStyle {
  return {
    ...STYLES.antique,
    paper: look.panel.fair, land: look.panel.fair, ink: look.panel.ink, inkSoft: look.panel.soft, coastStroke: look.line.coast, river: look.water.fill, road: look.line.road,
    borderStroke: look.line.border, borderWidth: 1.9, borderDash: [7, 4, 0.6, 4], borderOpacity: 0.95, labelColor: look.land.fill, labelHalo: look.land.edge, parchmentTexture: false, rhumbLines: false,
    realmTints: ["#d4553f", "#3f8f5a", "#e0a52f", "#3f73b5", "#a05aa8", "#2f9c98", "#7a8a2c"],
  };
}

export type SheetOptions = {
  readonly rule?: Rule;
  readonly edge?: Edge;
  readonly key?: KeyGround | null;
  readonly theme?: { readonly name: ThemeName; readonly over: number };
  readonly words?: string;
  readonly zoom?: number;
  readonly dress?: Dress;
  /** How much bigger again a castle stands than the other marks beside it, on a close-up. */
  readonly castle?: number;
  readonly beasts?: boolean;
  readonly arms?: boolean;
  readonly reeds?: boolean;
  readonly panels?: PanelWay;
  /** Spots a moving panel keeps off for a name's sake. The planner fills this in itself. */
  readonly spare?: ReadonlyArray<Box>;
};

export type SheetPlan = {
  readonly world: World; readonly look: Look; readonly proj: Projection; readonly coast: RenderCtx["coastRings"]; readonly zoom: number;
  readonly names: ReadonlyArray<Box>; readonly defs: ReadonlyArray<SvgNode>; readonly over: ReadonlyArray<SvgNode>; readonly furniture: ReadonlyArray<SvgNode>;
  readonly seats: ReadonlyArray<Seat>; readonly placed: ReadonlyArray<SetName>; readonly waters: ReadonlyArray<WaterName>; readonly stayed: ReadonlyArray<WaterName>; readonly loose: ReadonlyArray<Loose>; readonly realms: ReadonlyArray<Box>; readonly realmSets: ReadonlyArray<RealmSet>; readonly realmNodes: ReadonlyArray<SvgNode>; /** The sea's name, where it is set large. */ readonly sea: Box | null; readonly key: KeyPlan | null; readonly compass: Box | null; readonly panels: ReadonlyArray<Box>; readonly dress: Dress; readonly growth: number; readonly reeds: ReadonlyArray<Reed>;
};

export type RealmSet = { readonly name: string; readonly fs: number; readonly box: Box };
type Setting = { readonly ctx: RenderCtx; readonly arena: Recording; readonly look: Look; readonly k: number; readonly edge: Edge };
const kids = (n: SvgNode): SvgNode[] => n.children.filter((c): c is SvgNode => typeof c !== "string");

/** The same edge as `lettered` gives a name (lettering.ts), round letters drawn as outlines. */
const fellNames = (run: FellRun, letter: Letter, edge: Edge, k: number, weight: number): SvgNode[] => [el("g", { class: "fell-name", "data-name": run.name }, [
  fellPass(run, { fill: "none", stroke: letter.edge, "stroke-opacity": edge.softO }, edge.soft * k * weight), fellPass(run, { fill: "none", stroke: letter.edge, "stroke-opacity": edge.tightO }, edge.tight * k * weight), fellPass(run, { fill: letter.fill, stroke: letter.fill }, FELL_BODY * k),
])];

/** Round one's realm names: the engine's own seat, and the largest of seven sizes that clears every other name (and, where marks keep names out, every mark). */
/** Which realm the capital is the seat of. */
export const seatOfCapital = (world: World): number => world.realms.seats.findIndex((i) => world.settlements[i]?.kind === "capital");
function realmNames({ ctx, arena, look, k, edge }: Setting, nodes: ReadonlyArray<SvgNode>, keepOff: ReadonlyArray<Box>): { nodes: SvgNode[]; boxes: Box[]; sets: RealmSet[] } {
  const { proj } = ctx, named = ctx, type = now.arm.realm;
  const sets: RealmSet[] = [], out: SvgNode[] = [], boxes: Box[] = [], taken = [...arena.boxes, ...keepOff];
  const nudges = [[0, 0], [0, -14], [0, 14], [-18, 0], [18, 0], [-18, -14], [18, 14], [18, -14], [-18, 14], [0, -28], [0, 28], [-36, 0], [36, 0], [-36, 24], [36, -24]] as const;
  for (const n of nodes) {
    const text = String(n.children[0]), x = Number(n.attrs["x"]), y = Number(n.attrs["y"]);
    const own = spacedTextBox(x, y, text, 16.5 * k, 4 * k, WIDTH_FACTOR.caps);
    const others = taken.filter((b) => !(Math.abs(b.x - own.x) < 1.5 && Math.abs(b.y - own.y) < 4));
    const crown = named.world.names.realms[seatOfCapital(named.world)]?.toUpperCase() === text ? typeOf("capital")[named.world.region ? "close" : "whole"] : null;
    const tries = [36, 33, 30, 27, 24, 21.5, 19].filter((fs) => crown === null || apart(fs, crown)).flatMap((fs) => nudges.map(([dx, dy]) => { const at = { fs: fs * k, ls: fs * 0.3 * k, x: x + dx * k, y: y + (fs - 16.5) * 0.36 * k + dy * k }; return { ...at, box: spacedTextBox(at.x, at.y, text, at.fs, at.ls, WIDTH_FACTOR.caps) }; }));
    const m = proj.margin + 14;
    const set = tries.find(({ box }) => box.x >= m && box.x + box.w <= proj.widthPx - m && box.y >= m && box.y + box.h <= proj.heightPx - m && !others.some((b) => boxesOverlap(b, box, 1)) && !boxes.some((b) => boxesOverlap(b, box, 6))) ?? { fs: 16.5 * k, ls: 4 * k, x, y, box: own };
    boxes.push(set.box);
    sets.push({ name: text, fs: set.fs / k, box: set.box });
    const letter: Letter = type.ink === "own" ? { ...look.land, fill: REALM_INK[look.key] } : look.land;
    out.push(...(type.face === "plate" ? fellNames(fellRun(text, set.x, set.y, set.fs, set.ls), letter, edge, k, 1.2) : lettered({ ...n, attrs: { ...n.attrs, x: (set.x + set.ls / 2).toFixed(1), y: set.y.toFixed(1), "font-size": set.fs.toFixed(1), "letter-spacing": set.ls.toFixed(1), "font-weight": type.weight === "as drawn" ? 600 : type.weight, "font-family": realmFace(String(n.attrs["font-family"])), ...(type.slant ? { "font-style": "italic" } : {}) } }, letter, edge, k, 1.2)));
  }
  return { nodes: out, boxes, sets };
}

/** Round one's sea name: as large as the open water allows, on a shallow arc. */
function seaName({ ctx, arena, look, k, edge }: Setting, node: SvgNode, extra: ReadonlyArray<Box>): { nodes: SvgNode[]; defs: SvgNode[]; box: Box | null } {
  const { world, proj } = ctx;
  const text = String(node.children[0]).toUpperCase(), ownX = Number(node.attrs["x"]), ownY = Number(node.attrs["y"]);
  const others = [...arena.boxes.filter((b) => !(Math.abs(b.x + b.w / 2 - ownX) < 1 && b.y < ownY && b.y + b.h > ownY)), ...extra];
  const { w, h } = world.elev, m = proj.margin;
  const cell = (v: number): number => (v - m) / proj.scale;
  const dry = (b: Box): boolean => { for (let y = Math.max(0, Math.floor(cell(b.y))); y <= Math.min(h - 1, Math.ceil(cell(b.y + b.h))); y += 2) for (let x = Math.max(0, Math.floor(cell(b.x))); x <= Math.min(w - 1, Math.ceil(cell(b.x + b.w))); x += 2) if (world.oceanDist[x + y * w]! < 3) return true; return false; };
  for (const fs of [44, 40, 36, 32, 28, 24, 21, 18]) {
    const ls = fs * 0.34;
    let best: { x: number; y: number; box: Box; d: number } | null = null;
    for (let gy = 8; gy < h - 6; gy += 3) for (let gx = 8; gx < w - 8; gx += 3) {
      const d = world.oceanDist[gx + gy * w]!;
      if (d < 6 || (best && d <= best.d)) continue;
      const x = proj.px(gx), y = proj.py(gy), flat = spacedTextBox(x, y, text, fs * k, ls * k, WIDTH_FACTOR.caps), bow = flat.w * 0.05;
      const box = { x: flat.x - 6, y: flat.y - bow, w: flat.w + 12, h: flat.h + bow };
      if (box.x < m + 22 || box.x + box.w > proj.widthPx - m - 22 || box.y < m + 20 || box.y + box.h > proj.heightPx - m - 20) continue;
      if (others.some((b) => boxesOverlap(b, box, 9 * k)) || dry(box)) continue;
      best = { x, y, box, d };
    }
    if (!best) continue;
    const half = best.box.w / 2, bow = best.box.w * 0.05;
    const arc = el("path", { id: "sea-arc", d: `M${(best.x - half).toFixed(1)} ${best.y.toFixed(1)}Q${best.x.toFixed(1)} ${(best.y - bow * 2).toFixed(1)} ${(best.x + half).toFixed(1)} ${best.y.toFixed(1)}`, fill: "none" });
    const set = el("text", { "text-anchor": "middle", "font-family": ctx.style.fontFamilyTitle, "font-size": (fs * k).toFixed(1), "letter-spacing": (ls * k).toFixed(1) }, [el("textPath", { href: "#sea-arc", startOffset: "50%" }, [text])]);
    return { nodes: lettered(set, look.sea, edge, k, 1.2), defs: [arc], box: best.box };
  }
  return { nodes: lettered(node, look.sea, edge, k), defs: [], box: null };
}

/** The engine's beast, its drawing left at the engine's own faintness and its name taken out of that so it is lettered like any other. */
function beastNodes(layer: SvgNode | null, { look, k, edge }: Setting): SvgNode[] {
  if (layer === null) return [];
  return [el("g", { id: "layer-bestiary" }, kids(layer).flatMap((g) => {
    const { opacity, ...attrs } = g.attrs as Record<string, string | number>;
    return [el("g", attrs, [...kids(g).filter((c) => c.tag !== "text").map((c) => (c.tag === "title" ? c : { ...c, attrs: { ...c.attrs, opacity: opacity ?? 1 } })), ...kids(g).filter(isText).flatMap((t) => lettered(t, look.sea, edge, k))])];
  }))];
}

const letteredAll = (nodes: ReadonlyArray<SvgNode>, letter: Letter, edge: Edge, k: number, weight = 1): SvgNode[] => nodes.flatMap((n) => (isText(n) ? lettered(n, letter, edge, k, weight) : []));
const swapPanel = (n: SvgNode, ground: ReadonlyArray<SvgNode>): SvgNode => ({ ...n, children: [...ground, ...kids(n).slice(1)] });
const restyled = (frame: SvgNode, look: Look, words: string): SvgNode => ({ ...frame, children: kids(frame).map((c) => (isText(c) ? { ...c, attrs: { ...c.attrs, fill: look.frame.words }, children: [words] } : c)) });
/** Ruling 9: PAINTED, with its sea. The limned sea's own word is not ruled; this one is mine. */
export const SEA_WORDS: Readonly<Record<string, string>> = { bright: "BRIGHT SEA", deep: "DEEP SEA", limned: "LIMNED SEA" };
export const frameWords = (seed: number, look: Look): string => `VELLUM · CHART № ${seed} · PAINTED, ${SEA_WORDS[look.id.split(" ")[0]!.split("-")[0]!] ?? look.id.toUpperCase()}`;

/** What every plan of a painted sheet starts from: the engine's own context under the look's colours. */
export function contextOf(world: World, look: Look, theme?: ThemeName): RenderCtx & { readonly labels: Recording } {
  const style = paintedStyle(look), region = world.region, widthPx = 1500;
  const proj = createProjection(world.elev.w, world.elev.h, widthPx, marginFor(widthPx));
  return {
    world, style, proj, coastRings: coastRingsGrid(world, coastSmoothingIterations(widthPx)).map((ring) => ring.map(([x, y]) => [proj.px(x), proj.py(y)] as const)),
    elevSpan: Math.max(1e-9, minMax(world.elev).max - world.seaLevel), rng: createRng(world.recipe.seed).fork("render"), labels: recordingOf(),
    realmTint: region?.parentRealmLabels ? realmTintIndices(region.parentRealmLabels, region.worldGridW, region.worldGridH ?? world.elev.h, world.realms.seats.length, style) : realmTintIndices(world.realms.labels, world.elev.w, world.elev.h, world.realms.seats.length, style),
    ...(theme ? { theme } : {}),
  };
}

export function planSheet(world: World, look: Look, opts: SheetOptions = {}): SheetPlan {
  const k = 1, zoom = opts.zoom ?? 1, rule = opts.rule ?? "stay", edge = opts.edge ?? EDGES.firm, dress = opts.dress ?? DRESSES.brush, growth = markGrowth(world), region = world.region;
  const ctx = contextOf(world, look, opts.theme?.name), { style, proj, coastRings: coast, labels: arena } = ctx;
  const set: Setting = { ctx, arena, look, k, edge };
  const seats = seatsOf(ctx, dress, false, opts.castle ?? 1), way = opts.panels ?? "home";
  const { title: cartouche, scale: scalebar, scaleBox, key } = seatPanels(ctx, seats, opts.key ?? null, dress, way, opts.spare);
  arena.claim(cartouche.rect);
  arena.claim(way === "home" ? scalebar.box : scaleBox);
  if (key) arena.claim(key.box);
  const compass = planCompass(ctx, cartouche, scalebar.box, key?.box);
  if (compass) arena.claim(compass.box);
  const room = region === undefined ? null : { furniture: [cartouche.rect, scaleBox, ...(key ? [key.box] : []), ...(compass ? [compass.box] : [])], dry: (b: Box) => !boxMeetsRiver(b, { cells: world.riverCells, w: world.elev.w, h: world.elev.h }, proj) };

  const marksKeepOff = rule === "fall" ? [] : seats.filter((s) => !isFiner(s)).map((s) => s.box), furnished = arena.boxes.length;
  const base = rule === "stay" ? todaysSheet({ ...ctx, labels: recordingOf() }, seats, key !== null) : null, walls = [cartouche.rect, scaleBox, ...(key ? [key.box] : [])];
  const seaCtx: RenderCtx = { ...ctx, style: { ...style, ink: look.line.beast, inkSoft: look.line.beast, paper: look.line.beastPaper, land: look.line.beastPaper } }, set0 = [...arena.boxes];
  const { laid: { placed, features: named, waters, stayed, loose, barred }, bestiary, boxes: laid } = namesThenBeasts((more) => { const l = layNames(ctx, seats, rule, room, [...set0, ...more], base, walls); return { laid: l, arena: recordingOf(l.boxes) }; }, seaCtx, cartouche, compass, set0, base, opts.beasts !== false);
  for (const b of laid.slice(furnished)) arena.claim(b);
  const decor = seaDecorLayer(seaCtx, cartouche, compass, { serpent: bestiary === null });
  const heraldry = opts.arms === false ? null : heraldryLayer(ctx, named.realmAnchors);

  const featureNodes = kids(named.node);
  const isRealm = (n: SvgNode): boolean => n.attrs["font-weight"] === 700;
  const isSea = (n: SvgNode): boolean => n.children[0] === world.names.sea && n.attrs["font-style"] === "italic";
  const realms = realmNames(set, featureNodes.filter(isRealm), marksKeepOff);
  const seaNode = featureNodes.find(isSea);
  const sea = seaNode ? seaName(set, seaNode, realms.boxes) : { nodes: [], defs: [], box: null };
  /** A panel that has moved on to a realm's or the sea's name, or on to a name's only spot, looks again with that ground kept clear, until it finds nothing new in its way. */
  const inWay = way === "move" ? [...barred, ...[...realms.boxes, ...(sea.box ? [sea.box] : [])].filter((n) => walls.some((b) => boxesOverlap(n, b, 0)))].filter((n) => !(opts.spare ?? []).some((q) => q.x === n.x && q.y === n.y && q.w === n.w)) : [];
  if (inWay.length > 0) return planSheet(world, look, { ...opts, spare: [...(opts.spare ?? []), ...inWay] });
  const range = letteredAll(featureNodes.filter((n) => !isRealm(n) && !isSea(n)), look.land, edge, k, 1.15);
  const water = waters.flatMap((n) => lettered(n.node, n.kind === "wood" ? look.land : look.water, edge, k, 0.96));

  const coastD = coast.map((r) => pathFrom(r, true)).join(""), id = coastId(coastD), seaClip = "open-sea";
  const rose = compass && region === undefined ? seatRose(world, proj, k, [...arena.boxes.filter((b) => b !== compass.box), ...realms.boxes, ...(sea.box ? [sea.box] : [])]) : null;
  const borders = realmBordersLayer(ctx);
  const bands = opts.theme ? { nodes: [], defs: [] } : realmBands(realmTintsLayer(ctx), borders, look, k);
  const m = proj.margin;
  const theme = opts.theme ? [el("g", { opacity: opts.theme.over }, [fieldLayer(ctx), windStreamsLayer(ctx), isoLayer(ctx)].filter((n): n is SvgNode => n !== null)), ...(opts.theme.over === 1 ? cased(riversLayer({ ...ctx, style: { ...style, river: `rgb(${look.paint.river.join(" ")})` } }), "#16323b", 0.9, 0.45, k) : [])] : [];
  const landClip: Record<string, string> = region === undefined ? {} : { "clip-path": "url(#own-land)" };
  const tintOf = (r: number | null): string | null => (r === null ? null : style.realmTints[ctx.realmTint[r]!]!);
  const keyTints = [...new Set(world.realms.seats.map((_, r) => tintOf(r)!))];
  const frameCtx: RenderCtx = { ...ctx, style: { ...style, ink: look.frame.line, inkSoft: look.frame.words } };
  const roseCtx: RenderCtx = { ...ctx, style: { ...style, ink: look.land.fill, inkSoft: look.land.fill, paper: look.land.edge, labelHalo: look.land.edge } };
  const compassNode = compass && !rose ? compassLayer(roseCtx, compass) : null;
  const names = [...placed.map((p) => p.box), ...named.realmAnchors.map(realmNameBox), ...realms.boxes];
  const tufts = opts.reeds === false || opts.theme ? [] : kids(glyphsLayer(ctx, names) ?? el("g")).filter((n) => n.attrs["href"] === "#gl-marsh").map((n) => ({ ...n, attrs: { ...n.attrs, href: "#tm-reeds" } }));
  const panels = [cartouche.rect, scaleBox, ...(key ? [key.box] : [])];

  /** Under "through" only a panel with a place beneath it thins. */
  const thin = (b: Box): boolean => way === "through" && seats.some((s) => covered(s, b) > 0);
  const ground = (b: Box): SvgNode[] => (thin(b) ? [el("g", { opacity: THROUGH }, vellum(b, look, k, "vellum"))] : vellum(b, look, k, "vellum"));
  /** Under "through" a covered place that has found no clear spot for its name wears it where it would stand with no panel there: under the panel, with its picture, and nothing is printed over either. */
  const beneath = way === "through" ? seats.filter((s) => panels.some((p) => covered(s, p) > 0) && !placed.some((p) => p.seat.i === s.i)).flatMap((s) => lettered(underPanel(ctx, s), look.land, edge, k)) : [];
  return {
    world, look, proj, coast, zoom, seats, placed, waters, stayed, loose, realms: realms.boxes, realmSets: realms.sets, realmNodes: realms.nodes, sea: sea.box, key, compass: compass?.box ?? null, panels, dress, growth,
    reeds: dress.baked ? tufts.map(reedAt) : [],
    names,
    defs: [
      el("path", { id, d: coastD }),
      el("clipPath", { id: "map-clip" }, [el("rect", { x: m, y: m, width: proj.widthPx - 2 * m, height: proj.heightPx - 2 * m })]),
      el("clipPath", { id: seaClip }, [el("path", { d: `M${m} ${m}H${proj.widthPx - m}V${proj.heightPx - m}H${m}Z${coastD}`, "clip-rule": "evenodd" })]),
      el("clipPath", { id: "own-land" }, [el("use", { href: `#${id}`, "clip-rule": "evenodd" })]),
      ...(now.arm.realm.face === "plate" ? fellDefs(world.names.realms) : []), ...panelDefs(look), ...dress.defs(growth), ...sea.defs, ...bands.defs,
    ],
    over: [
      ...theme,
      ...(rose ? roseNodes(rose, look, k, seaClip) : []),
      el("use", { href: `#${id}`, fill: "none", stroke: look.line.coast, "stroke-width": 1.5 * k, "stroke-opacity": look.line.coastO, "stroke-linejoin": "round" }),
      ...(tufts.length && !dress.baked ? [el("g", { id: "layer-reeds" }, tufts)] : []),
      el("g", landClip, bands.nodes),
      ...cased(roadsLayer(ctx), look.line.roadCase, 1.7, 0.6, k),
      el("g", landClip, cased(borders, look.line.borderCase, 1.9, 0.5, k)),
      ...(decor ? [decor] : []), ...beastNodes(bestiary, set),
      el("g", { id: "layer-sea-name" }, sea.nodes),
      el("g", { id: "layer-settlements" }, [
        ...[...seats].sort(byDepth).map((s) => el("g", { class: "settlement", "data-idx": s.i, "data-name": `${s.name} (${s.kind})` }, dress.on(s.kind, { x: s.x, y: s.y, k: s.k }, growth, tintOf(s.realm), look))),
        ...placed.flatMap((p) => lettered(p.node, look.land, edge, k)), ...beneath,
      ]),
      el("g", { id: "layer-feature-labels" }, [...range, ...water, ...realms.nodes]),
      ...(heraldry ? [heraldry] : []),
    ],
    furniture: [
      ...(compassNode ? [{ ...compassNode, children: kids(compassNode).flatMap((c) => (isText(c) ? lettered(c, look.land, edge, k) : [c])) }] : []),
      firmPrint(swapPanel(scalebarLayer(ctx, scalebar), ground(scaleBox)), k),
      firmPrint(swapPanel(cartoucheLayer(ctx, cartouche), ground(cartouche.rect)), k),
      ...(key ? [firmPrint(keyLayer(ctx, key, look, dress, keyTints.length > 1 ? keyTints : [...keyTints, "#3f8f5a"], thin(key.box) ? THROUGH : 1), k)] : []),
      firmPrint(restyled(frameLayer(frameCtx), look, opts.words ?? frameWords(world.recipe.seed, look)), k),
    ],
  };
}

/** How much of the vellum is left under "through". A value picked by eye. */
export const THROUGH = 0.55;
/** A covered place's name at the first of the engine's own spots, since the arena gave it none it could have. */
const underPanel = (ctx: RenderCtx, s: Seat): SvgNode => { const n = placeSettlementName({ ...ctx, labels: recordingOf() }, s, [s], "fall"); if (n === null) throw new Error(`no spot at all for ${s.name}`); return n.node; };
const reedAt = (n: SvgNode): Reed => { const t = String(n.attrs["transform"] ?? ""), at = /translate\((-?[\d.]+)[ ,]+(-?[\d.]+)\)/.exec(t), by = /scale\((-?[\d.]+)/.exec(t); if (!at || !by) throw new Error(`a tuft without a place: ${t}`); return { x: +at[1]!, y: +at[2]!, k: +by[1]!, seed: +at[1]! % 97 }; };

const pictures = new Map<string, string>();
/** One picture for every sheet with the same land, names and colours, kept because several arms lay different lines over the same paint. */
export const extraOf = (plan: SheetPlan): Extra => (plan.reeds.length ? { reeds: plan.reeds } : {});
export function pictureFor(plan: SheetPlan, scale = FINENESS): string {
  const reading = readSheet({ world: plan.world, proj: plan.proj, coast: plan.coast, names: plan.names });
  const key = `${plan.look.id} ${plan.world.title.title} ${plan.zoom} ${scale} ${plan.dress.baked} ${plan.reeds.length} ${JSON.stringify(reading.names)}`;
  if (!pictures.has(key)) pictures.set(key, asJpeg(pictureOf(reading, plan.look, plan.zoom, scale, extraOf(plan))));
  return pictures.get(key)!;
}

export function sheetSvg(plan: SheetPlan, picture: string): string {
  const { proj } = plan;
  return renderSvg(el("svg", { xmlns: "http://www.w3.org/2000/svg", width: Math.round(proj.widthPx), height: Math.round(proj.heightPx), viewBox: `0 0 ${proj.widthPx} ${proj.heightPx}`, role: "img", "aria-label": `Painted chart of ${plan.world.title.title}` }, [
    el("title", {}, [plan.world.title.title]),
    el("defs", {}, plan.defs),
    el("image", { id: "layer-paint", href: picture, x: 0, y: 0, width: proj.widthPx, height: proj.heightPx, preserveAspectRatio: "none" }),
    el("g", { id: "map", "clip-path": "url(#map-clip)" }, plan.over),
    el("g", { id: "furniture" }, plan.furniture),
  ]));
}
