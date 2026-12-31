// Issue #1616. A painted sheet, set from the engine's own layers in renderMap's order (src/render/map-renderer.ts). The picture under it is the shipped painter's; the marks, the letters, the key and the panels are this round's. Nothing here changes what the world says.
import { minMax } from "../../../src/core/grid.ts";
import { createRng } from "../../../src/core/rng.ts";
import { coastId, coastRingsGrid } from "../../../src/render/coast.ts";
import { createLabelArena, type RenderCtx } from "../../../src/render/context.ts";
import { boxesOverlap, spacedTextBox, WIDTH_FACTOR, type Box } from "../../../src/render/geometry.ts";
import { beastsLayer } from "../../../src/render/layers/beasts.ts";
import { cartoucheLayer, planCartouche } from "../../../src/render/layers/cartouche.ts";
import { compassLayer, planCompass } from "../../../src/render/layers/compass.ts";
import { featureLabelsLayer } from "../../../src/render/layers/feature-labels.ts";
import { fieldLayer, type ThemeName } from "../../../src/render/layers/field.ts";
import { glyphsLayer } from "../../../src/render/layers/glyphs.ts";
import { frameLayer } from "../../../src/render/layers/frame.ts";
import { realmNameBox } from "../../../src/render/layers/glyph-clearance.ts";
import { heraldryLayer } from "../../../src/render/layers/heraldry.ts";
import { isoLayer } from "../../../src/render/layers/iso.ts";
import { realmBordersLayer, realmTintsLayer } from "../../../src/render/layers/realms.ts";
import { boxMeetsRiver } from "../../../src/render/layers/river-clearance.ts";
import { riversLayer } from "../../../src/render/layers/rivers.ts";
import { roadsLayer } from "../../../src/render/layers/roads.ts";
import { planScalebar, scalebarBacking, scalebarLayer } from "../../../src/render/layers/scalebar.ts";
import { seaDecorLayer } from "../../../src/render/layers/sea-decor.ts";
import { windStreamsLayer } from "../../../src/render/layers/winds.ts";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { realmTintIndices } from "../../../src/render/realm-tints.ts";
import { STYLES, type MapStyle } from "../../../src/render/style.ts";
import { el, pathFrom, renderSvg, type SvgNode } from "../../../src/render/svg.ts";
import { createProjection, marginFor, type Projection } from "../../../src/render/transform.ts";
import { coastSmoothingIterations } from "../../../src/terrain/contours.ts";
import type { World } from "../../../src/world/types.ts";
import { keyLayer, planKey, type KeyGround, type KeyPlan } from "./key.ts";
import { EDGES, firmPrint, isText, lettered, type Edge } from "./lettering.ts";
import { cased, panelDefs, realmBands, roseNodes, seatRose, vellum } from "./lines.ts";
import type { Letter, Look } from "./looks.ts";
import { markDefs, markUse, PAINTED, reedDef, type MarkInk } from "./marks.ts";
import { DOT, isFiner, lakeAndWoodNames, placeSettlementName, riverNames, seatsOf, withoutWaters, type Recording, type Rule, type Seat, type SetName, type WaterName } from "./names.ts";
import { asJpeg, FINENESS, pictureOf } from "./picture.ts";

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
  readonly marks?: MarkInk;
  readonly beasts?: boolean;
  readonly arms?: boolean;
  readonly reeds?: boolean;
  readonly dots?: boolean;
};

export type SheetPlan = {
  readonly world: World; readonly look: Look; readonly proj: Projection; readonly coast: RenderCtx["coastRings"]; readonly zoom: number;
  readonly names: ReadonlyArray<Box>; readonly defs: ReadonlyArray<SvgNode>; readonly over: ReadonlyArray<SvgNode>; readonly furniture: ReadonlyArray<SvgNode>;
  readonly seats: ReadonlyArray<Seat>; readonly placed: ReadonlyArray<SetName>; readonly waters: ReadonlyArray<WaterName>; readonly key: KeyPlan | null; readonly panels: ReadonlyArray<Box>;
};

function recording(): Recording {
  const inner = createLabelArena(), boxes: Box[] = [];
  return {
    boxes,
    tryClaim: (b, pad) => inner.tryClaim(b, pad) && (boxes.push(b), true),
    tryClaimAll: (bs, pad) => inner.tryClaimAll(bs, pad) && (boxes.push(...bs), true),
    tryClaimPoly: (poly, foot, f) => inner.tryClaimPoly(poly, foot, f) && (boxes.push(...foot), true),
    claim: (b) => { boxes.push(b); inner.claim(b); },
  };
}

type Setting = { readonly ctx: RenderCtx; readonly arena: Recording; readonly look: Look; readonly k: number; readonly edge: Edge };
const kids = (n: SvgNode): SvgNode[] => n.children.filter((c): c is SvgNode => typeof c !== "string");

/** Round one's realm names: the engine's own seat, and the largest of seven sizes that clears every other name (and, where marks keep names out, every mark). */
function realmNames({ ctx, arena, look, k, edge }: Setting, nodes: ReadonlyArray<SvgNode>, keepOff: ReadonlyArray<Box>): { nodes: SvgNode[]; boxes: Box[] } {
  const { proj } = ctx;
  const out: SvgNode[] = [], boxes: Box[] = [], taken = [...arena.boxes, ...keepOff];
  const nudges = [[0, 0], [0, -14], [0, 14], [-18, 0], [18, 0], [-18, -14], [18, 14], [18, -14], [-18, 14], [0, -28], [0, 28], [-36, 0], [36, 0], [-36, 24], [36, -24]] as const;
  for (const n of nodes) {
    const text = String(n.children[0]), x = Number(n.attrs["x"]), y = Number(n.attrs["y"]);
    const own = spacedTextBox(x, y, text, 16.5 * k, 4 * k, WIDTH_FACTOR.caps);
    const others = taken.filter((b) => !(Math.abs(b.x - own.x) < 1.5 && Math.abs(b.y - own.y) < 4));
    const tries = [36, 33, 30, 27, 24, 21.5, 19].flatMap((fs) => nudges.map(([dx, dy]) => { const at = { fs: fs * k, ls: fs * 0.3 * k, x: x + dx * k, y: y + (fs - 16.5) * 0.36 * k + dy * k }; return { ...at, box: spacedTextBox(at.x, at.y, text, at.fs, at.ls, WIDTH_FACTOR.caps) }; }));
    const m = proj.margin + 14;
    const set = tries.find(({ box }) => box.x >= m && box.x + box.w <= proj.widthPx - m && box.y >= m && box.y + box.h <= proj.heightPx - m && !others.some((b) => boxesOverlap(b, box, 1)) && !boxes.some((b) => boxesOverlap(b, box, 6))) ?? { fs: 16.5 * k, ls: 4 * k, x, y, box: own };
    boxes.push(set.box);
    out.push(...lettered({ ...n, attrs: { ...n.attrs, x: (set.x + set.ls / 2).toFixed(1), y: set.y.toFixed(1), "font-size": set.fs.toFixed(1), "letter-spacing": set.ls.toFixed(1), "font-weight": 600 } }, look.land, edge, k, 1.2));
  }
  return { nodes: out, boxes };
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
export const frameWords = (seed: number, extra = ""): string => `VELLUM · CHART № ${seed} · PAINTED${extra}`;

export function planSheet(world: World, look: Look, opts: SheetOptions = {}): SheetPlan {
  const widthPx = 1500, k = 1, zoom = opts.zoom ?? 1, rule = opts.rule ?? "seek", edge = opts.edge ?? EDGES.firm, ink = opts.marks ?? PAINTED;
  const style = paintedStyle(look), region = world.region;
  const proj = createProjection(world.elev.w, world.elev.h, widthPx, marginFor(widthPx));
  const coast = coastRingsGrid(world, coastSmoothingIterations(widthPx)).map((ring) => ring.map(([x, y]) => [proj.px(x), proj.py(y)] as const));
  const arena = recording();
  const ctx: RenderCtx = {
    world, style, proj, coastRings: coast, elevSpan: Math.max(1e-9, minMax(world.elev).max - world.seaLevel), rng: createRng(world.recipe.seed).fork("render"), labels: arena,
    realmTint: region?.parentRealmLabels ? realmTintIndices(region.parentRealmLabels, region.worldGridW, region.worldGridH ?? world.elev.h, world.realms.seats.length, style) : realmTintIndices(world.realms.labels, world.elev.w, world.elev.h, world.realms.seats.length, style),
    ...(opts.theme ? { theme: opts.theme.name } : {}),
  };
  const set: Setting = { ctx, arena, look, k, edge };
  const cartouche = planCartouche(ctx);
  arena.claim(cartouche.rect);
  const scalebar = planScalebar(ctx, cartouche.rect);
  arena.claim(scalebar.box);
  const key = opts.key ? planKey(ctx, [cartouche.rect, scalebar.box], opts.key) : null;
  if (key) arena.claim(key.box);
  const compass = planCompass(ctx, cartouche, scalebar.box, key?.box);
  if (compass) arena.claim(compass.box);
  const scaleBox = scalebarBacking(scalebar.box, k);
  const room = region === undefined ? null : { furniture: [cartouche.rect, scaleBox, ...(key ? [key.box] : []), ...(compass ? [compass.box] : [])], dry: (b: Box) => !boxMeetsRiver(b, { cells: world.riverCells, w: world.elev.w, h: world.elev.h }, proj) };

  const seats = seatsOf(ctx, opts.dots);
  for (const s of seats.filter(isFiner)) arena.claim(s.box);
  const placeAll = (list: ReadonlyArray<Seat>): SetName[] => list.flatMap((s) => { const n = placeSettlementName(ctx, s, seats, rule); return n ? [n] : []; });
  const early = placeAll(seats.filter((s) => !isFiner(s)));
  const marksKeepOff = rule === "fall" ? [] : seats.filter((s) => !isFiner(s)).map((s) => s.box);
  for (const b of marksKeepOff) arena.claim(b);
  const features = featureLabelsLayer({ ...ctx, world: withoutWaters(world) }, room);
  const waters = rule === "seek" ? [...lakeAndWoodNames(ctx, rule), ...riverNames(ctx, seats, rule)] : [...riverNames(ctx, seats, rule), ...lakeAndWoodNames(ctx, rule)];
  const placed = [...early, ...placeAll(seats.filter(isFiner))];

  const seaCtx: RenderCtx = { ...ctx, style: { ...style, ink: look.line.beast, inkSoft: look.line.beast, paper: look.line.beastPaper, land: look.line.beastPaper } };
  const bestiary = opts.beasts === false ? null : beastsLayer(seaCtx, cartouche, compass);
  const decor = seaDecorLayer(seaCtx, cartouche, compass, { serpent: bestiary === null });
  const heraldry = opts.arms === false ? null : heraldryLayer(ctx, features.realmAnchors);

  const named = kids(features.node);
  const isRealm = (n: SvgNode): boolean => n.attrs["font-weight"] === 700;
  const isSea = (n: SvgNode): boolean => n.children[0] === world.names.sea && n.attrs["font-style"] === "italic";
  const realms = realmNames(set, named.filter(isRealm), marksKeepOff);
  const seaNode = named.find(isSea);
  const sea = seaNode ? seaName(set, seaNode, realms.boxes) : { nodes: [], defs: [], box: null };
  const range = letteredAll(named.filter((n) => !isRealm(n) && !isSea(n)), look.land, edge, k, 1.15);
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
  const names = [...placed.map((p) => p.box), ...features.realmAnchors.map(realmNameBox), ...realms.boxes];
  const tufts = opts.reeds === false || opts.theme ? [] : kids(glyphsLayer(ctx, names) ?? el("g")).filter((n) => n.attrs["href"] === "#gl-marsh").map((n) => ({ ...n, attrs: { ...n.attrs, href: "#tm-reeds" } }));
  const panels = [cartouche.rect, scaleBox, ...(key ? [key.box] : [])];

  return {
    world, look, proj, coast, zoom, seats, placed, waters, key, panels,
    names,
    defs: [
      el("path", { id, d: coastD }),
      el("clipPath", { id: "map-clip" }, [el("rect", { x: m, y: m, width: proj.widthPx - 2 * m, height: proj.heightPx - 2 * m })]),
      el("clipPath", { id: seaClip }, [el("path", { d: `M${m} ${m}H${proj.widthPx - m}V${proj.heightPx - m}H${m}Z${coastD}`, "clip-rule": "evenodd" })]),
      el("clipPath", { id: "own-land" }, [el("use", { href: `#${id}`, "clip-rule": "evenodd" })]),
      ...panelDefs(look), ...markDefs(ink), reedDef(), ...sea.defs, ...bands.defs,
    ],
    over: [
      ...theme,
      ...(rose ? roseNodes(rose, look, k, seaClip) : []),
      el("use", { href: `#${id}`, fill: "none", stroke: look.line.coast, "stroke-width": 1.5 * k, "stroke-opacity": look.line.coastO, "stroke-linejoin": "round" }),
      ...(tufts.length ? [el("g", { id: "layer-reeds" }, tufts)] : []),
      el("g", landClip, bands.nodes),
      ...cased(roadsLayer(ctx), look.line.roadCase, 1.7, 0.6, k),
      el("g", landClip, cased(borders, look.line.borderCase, 1.9, 0.5, k)),
      ...(decor ? [decor] : []), ...beastNodes(bestiary, set),
      el("g", { id: "layer-sea-name" }, sea.nodes),
      el("g", { id: "layer-settlements" }, [
        ...[...seats].sort((a, b) => a.y - b.y).map((s) => el("g", { class: "settlement", "data-idx": s.i, "data-name": `${s.name} (${s.kind})` }, s.dot ? [dotMark(s, look)] : markUse(s.kind, ink, { x: s.x, y: s.y, k: s.k }, tintOf(s.realm)))),
        ...placed.flatMap((p) => lettered(p.node, look.land, edge, k)),
      ]),
      el("g", { id: "layer-feature-labels" }, [...range, ...water, ...realms.nodes]),
      ...(heraldry ? [heraldry] : []),
    ],
    furniture: [
      ...(compassNode ? [{ ...compassNode, children: kids(compassNode).flatMap((c) => (isText(c) ? lettered(c, look.land, edge, k) : [c])) }] : []),
      firmPrint(swapPanel(scalebarLayer(ctx, scalebar), vellum(scaleBox, look, k, "vellum")), k),
      firmPrint(swapPanel(cartoucheLayer(ctx, cartouche), vellum(cartouche.rect, look, k, "vellum")), k),
      ...(key ? [firmPrint(keyLayer(ctx, key, look, ink, keyTints.length > 1 ? keyTints : [...keyTints, "#3f8f5a"]), k)] : []),
      firmPrint(restyled(frameLayer(frameCtx), look, opts.words ?? frameWords(world.recipe.seed)), k),
    ],
  };
}

/** Today's town and village dots in the look's own two colours: solid for a town, hollow for a village. */
const dotMark = (s: Seat, look: Look): SvgNode => {
  const town = s.kind === "town", dark = look.panel.ink, pale = look.panel.fair;
  return el("circle", { cx: s.x.toFixed(2), cy: s.y.toFixed(2), r: ((town ? DOT.town : DOT.village) * s.k).toFixed(2), fill: town ? dark : pale, stroke: town ? pale : dark, "stroke-width": (town ? 1.2 : 1.3) * s.k });
};

const pictures = new Map<string, string>();
/** One picture for every sheet with the same land, names and colours, kept because several arms lay different lines over the same paint. */
export function pictureFor(plan: SheetPlan, scale = FINENESS): string {
  const reading = readSheet({ world: plan.world, proj: plan.proj, coast: plan.coast, names: plan.names });
  const key = `${plan.look.id} ${plan.world.title.title} ${plan.zoom} ${scale} ${JSON.stringify(reading.names)}`;
  if (!pictures.has(key)) pictures.set(key, asJpeg(pictureOf(reading, plan.look, plan.zoom, scale)));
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
