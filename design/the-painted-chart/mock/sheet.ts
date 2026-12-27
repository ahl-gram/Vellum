// Issue #1611 spike. Recomposes a sheet from the engine's own layer functions in renderMap's order (src/render/map-renderer.ts), changing the ground, the marks' dress and the lettering's size and shadow, and nothing the world says.
import { minMax } from "../../../src/core/grid.ts";
import { createRng } from "../../../src/core/rng.ts";
import { coastRingsGrid } from "../../../src/render/coast.ts";
import { createLabelArena, type LabelArena, type RenderCtx } from "../../../src/render/context.ts";
import { boxesOverlap, spacedTextBox, WIDTH_FACTOR, type Box } from "../../../src/render/geometry.ts";
import { beastsLayer } from "../../../src/render/layers/beasts.ts";
import { cartoucheLayer, planCartouche } from "../../../src/render/layers/cartouche.ts";
import { compassLayer, planCompass } from "../../../src/render/layers/compass.ts";
import { featureLabelsLayer } from "../../../src/render/layers/feature-labels.ts";
import { frameLayer } from "../../../src/render/layers/frame.ts";
import { realmNameBox } from "../../../src/render/layers/glyph-clearance.ts";
import { heraldryLayer } from "../../../src/render/layers/heraldry.ts";
import { realmBordersLayer } from "../../../src/render/layers/realms.ts";
import { boxMeetsRiver } from "../../../src/render/layers/river-clearance.ts";
import { roadsLayer } from "../../../src/render/layers/roads.ts";
import { planScalebar, scalebarBacking, scalebarLayer } from "../../../src/render/layers/scalebar.ts";
import { seaDecorLayer } from "../../../src/render/layers/sea-decor.ts";
import { settlementsLayer } from "../../../src/render/layers/settlements.ts";
import { realmTintIndices } from "../../../src/render/realm-tints.ts";
import { STYLES, type MapStyle } from "../../../src/render/style.ts";
import { el, pathFrom, renderSvg, type SvgNode } from "../../../src/render/svg.ts";
import { createProjection, marginFor, type Projection } from "../../../src/render/transform.ts";
import { coastSmoothingIterations } from "../../../src/terrain/contours.ts";
import type { World } from "../../../src/world/types.ts";
import { hex } from "./exact.ts";
import type { Look } from "./looks.ts";
import { markDefs, pennant } from "./marks.ts";
import { paint, type PaintInput, type Raster } from "./paint.ts";

export const ROSE_R = 158;

/** Built on antique, so the engine's name branches give it the castle's label boxes; the castle itself is then redrawn by marks.ts. */
export function paintedStyle(look: Look): MapStyle {
  const v = look.vector;
  return {
    ...STYLES.antique,
    paper: v.paper, ink: v.ink, inkSoft: v.inkSoft, coastStroke: v.coast, river: v.riverLabel, road: v.road,
    borderStroke: v.border, borderWidth: 1.9, borderDash: [7, 4, 0.6, 4], borderOpacity: 0.9,
    labelColor: v.label, labelHalo: v.shadow, parchmentTexture: false, rhumbLines: false,
    realmTints: ["#d4553f", "#3f8f5a", "#e0a52f", "#3f73b5", "#a05aa8", "#2f9c98", "#7a8a2c"],
  };
}

type Recording = LabelArena & { readonly boxes: Box[] };
function recordingArena(): Recording {
  const inner = createLabelArena();
  const boxes: Box[] = [];
  return {
    boxes,
    tryClaim: (b, pad) => inner.tryClaim(b, pad) && (boxes.push(b), true),
    tryClaimAll: (bs, pad) => inner.tryClaimAll(bs, pad) && (boxes.push(...bs), true),
    tryClaimPoly: (poly, foot, f) => inner.tryClaimPoly(poly, foot, f) && (boxes.push(...foot), true),
    claim: (b) => { boxes.push(b); inner.claim(b); },
  };
}

export type SheetPlan = {
  readonly world: World;
  readonly look: Look;
  readonly proj: Projection;
  readonly coast: ReadonlyArray<ReadonlyArray<readonly [number, number]>>;
  readonly coastD: string;
  readonly over: ReadonlyArray<SvgNode>;
  readonly furniture: ReadonlyArray<SvgNode>;
  readonly defs: ReadonlyArray<SvgNode>;
  readonly keep: ReadonlyArray<Box>;
  readonly towns: ReadonlyArray<readonly [number, number]>;
  readonly rose: { readonly x: number; readonly y: number; readonly r: number } | null;
  readonly realms: PaintInput["realms"];
  readonly panels: ReadonlyArray<Box>;
};

export type SheetOptions = {
  readonly widthPx?: number;
  readonly arms?: boolean;
  readonly beasts?: boolean;
  readonly dressWord?: string;
};

const isText = (n: SvgNode | string): n is SvgNode => typeof n !== "string" && n.tag === "text";

/** A name set over paint: a wide faint stroke for the soft shadow, a narrow strong one for the edge, and the letters. */
export function lettered(node: SvgNode, look: Look, k: number, weight = 1): SvgNode[] {
  const { fill, stroke: _s, "stroke-width": _w, "paint-order": _p, "fill-opacity": _o, ...rest } = node.attrs as Record<string, string | number>;
  const halo = { fill: "none", stroke: look.vector.shadow, "stroke-linejoin": "round" } as const;
  return [
    el("text", { ...rest, ...halo, "stroke-width": (6.4 * k * weight).toFixed(1), "stroke-opacity": 0.24, "aria-hidden": "true" }, node.children),
    el("text", { ...rest, fill: fill ?? look.vector.label, stroke: look.vector.shadow, "stroke-width": (2.7 * k * weight).toFixed(1), "stroke-opacity": 0.82, "stroke-linejoin": "round", "paint-order": "stroke" }, node.children),
  ];
}

function castleScale(c: SvgNode, k: number, cls: string): number {
  const m = JSON.stringify(c).match(/"stroke-width":([\d.]+)/);
  return m ? Number(m[1]) / 1.2 : k * (cls === "settlement-capital" ? 1.25 : 0.85);
}

function marked(node: SvgNode, look: Look, k: number): SvgNode {
  const kids = node.children.filter((c): c is SvgNode => typeof c !== "string");
  const out: SvgNode[] = [];
  let tint: string | null = null;
  let cy = 0;
  let tall = 0;
  for (const c of kids) {
    if (c.attrs["class"] === "seat-halo") { tint = String(c.attrs["fill"]); continue; }
    if (isText(c)) continue;
    const cls = String(c.attrs["class"] ?? "");
    let id = "pm-town";
    let cx: number;
    let grow = k;
    if (cls === "settlement-capital" || cls === "settlement-seat") {
      id = cls === "settlement-capital" ? "pm-capital" : "pm-seat";
      const ks = castleScale(c, k, cls);
      const d = JSON.stringify(c).match(/"d":"M(-?[\d.]+) (-?[\d.]+)/)!;
      cx = Number(d[1]) + 5.5 * ks; cy = Number(d[2]);
      grow = ks / (cls === "settlement-capital" ? 1.25 : 0.85);
      tall = cls === "settlement-capital" ? 1 : 0.55;
    } else if (cls === "ruin") {
      id = "pm-ruin";
      const d = JSON.stringify(c).match(/"d":"M(-?[\d.]+) (-?[\d.]+)/)!;
      cx = Number(d[1]) + 3 * k; cy = Number(d[2]);
    } else {
      const r = Number(c.attrs["r"]) / k;
      cx = Number(c.attrs["cx"]); cy = Number(c.attrs["cy"]) + 1.2 * k;
      grow = k * 1.3;
      id = c.attrs["fill"] !== look.vector.ink ? "pm-village" : r < 2.4 ? "pm-hamlet" : "pm-town";
    }
    out.push(el("use", { href: `#${id}`, transform: `translate(${cx.toFixed(2)} ${cy.toFixed(2)}) scale(${grow.toFixed(3)})` }));
    if (tint) out.push(pennant(cx, cy, grow, tint, id === "pm-capital" ? "capital" : "seat"));
  }
  for (const c of kids.filter(isText)) {
    const anchor = c.attrs["text-anchor"];
    const x = Number(c.attrs["x"]), y = Number(c.attrs["y"]);
    const moved = { ...c.attrs, x: x + (anchor === "start" ? 3 : anchor === "end" ? -3 : 0) * tall * k, y: y - (anchor === "middle" && y < cy ? 17 * tall * k : 0) };
    out.push(...lettered({ ...c, attrs: moved }, look, k));
  }
  return { ...node, children: out };
}

function realmNames(plan: { arena: Recording; proj: Projection; look: Look; k: number }, nodes: ReadonlyArray<SvgNode>): { nodes: SvgNode[]; boxes: Box[] } {
  const { arena, proj, look, k } = plan;
  const out: SvgNode[] = [];
  const boxes: Box[] = [];
  const taken = [...arena.boxes];
  for (const n of nodes) {
    const text = String(n.children[0]);
    const x = Number(n.attrs["x"]), y = Number(n.attrs["y"]);
    const own = spacedTextBox(x, y, text, 16.5 * k, 4 * k, WIDTH_FACTOR.caps);
    const others = taken.filter((b) => !(Math.abs(b.x - own.x) < 1.5 && Math.abs(b.y - own.y) < 4));
    let seat = { fs: 16.5 * k, x, y, ls: 4 * k };
    let set = own;
    search: for (const fs of [36, 33, 30, 27, 24, 21.5, 19]) {
      for (const [dx, dy] of [[0, 0], [0, -14], [0, 14], [-18, 0], [18, 0], [-18, -14], [18, 14], [18, -14], [-18, 14], [0, -28], [0, 28], [-36, 0], [36, 0], [-36, 24], [36, -24]] as const) {
        const ls = fs * 0.3;
        const at = { x: x + dx * k, y: y + (fs - 16.5) * 0.36 * k + dy * k };
        const box = spacedTextBox(at.x, at.y, text, fs * k, ls * k, WIDTH_FACTOR.caps);
        if (box.x < proj.margin + 14 || box.x + box.w > proj.widthPx - proj.margin - 14 || box.y < proj.margin + 14 || box.y + box.h > proj.heightPx - proj.margin - 14) continue;
        if (others.some((b) => boxesOverlap(b, box, 1)) || boxes.some((b) => boxesOverlap(b, box, 6))) continue;
        seat = { fs: fs * k, x: at.x, y: at.y, ls: ls * k };
        set = box;
        break search;
      }
    }
    boxes.push(set);
    out.push(...lettered({ ...n, attrs: { ...n.attrs, x: (seat.x + seat.ls / 2).toFixed(1), y: seat.y.toFixed(1), "font-size": seat.fs.toFixed(1), "letter-spacing": seat.ls.toFixed(1), "font-weight": 600, fill: look.vector.label } }, look, k, 1.25));
  }
  return { nodes: out, boxes };
}

/** The sea's name, as big as the open water allows, on a shallow arc. */
function seaName(plan: { ctx: RenderCtx; arena: Recording; look: Look; k: number; extra: ReadonlyArray<Box> }, node: SvgNode): { nodes: SvgNode[]; defs: SvgNode[]; box: Box | null } {
  const { ctx, arena, look, k, extra } = plan;
  const { world, proj } = ctx;
  const text = String(node.children[0]).toUpperCase();
  const own = { x: Number(node.attrs["x"]), y: Number(node.attrs["y"]) };
  const others = [...arena.boxes.filter((b) => !(Math.abs(b.x + b.w / 2 - own.x) < 1 && b.y < own.y && b.y + b.h > own.y)), ...extra];
  const { w, h } = world.elev;
  const dry = (b: Box): boolean => {
    const x0 = Math.max(0, Math.floor((b.x - proj.margin) / proj.scale)), x1 = Math.min(w - 1, Math.ceil((b.x + b.w - proj.margin) / proj.scale));
    const y0 = Math.max(0, Math.floor((b.y - proj.margin) / proj.scale)), y1 = Math.min(h - 1, Math.ceil((b.y + b.h - proj.margin) / proj.scale));
    for (let y = y0; y <= y1; y += 2) for (let x = x0; x <= x1; x += 2) if (world.oceanDist[x + y * w]! < 3) return true;
    return false;
  };
  for (const fs of [44, 40, 36, 32, 28, 24, 21, 18]) {
    const ls = fs * 0.34;
    let best: { x: number; y: number; box: Box; d: number } | null = null;
    for (let gy = 8; gy < h - 6; gy += 3) {
      for (let gx = 8; gx < w - 8; gx += 3) {
        const d = world.oceanDist[gx + gy * w]!;
        if (d < 6 || (best && d <= best.d)) continue;
        const x = proj.px(gx), y = proj.py(gy);
        const flat = spacedTextBox(x, y, text, fs * k, ls * k, WIDTH_FACTOR.caps);
        const bow = flat.w * 0.05;
        const box = { x: flat.x - 6, y: flat.y - bow, w: flat.w + 12, h: flat.h + bow };
        if (box.x < proj.margin + 22 || box.x + box.w > proj.widthPx - proj.margin - 22 || box.y < proj.margin + 20 || box.y + box.h > proj.heightPx - proj.margin - 20) continue;
        if (others.some((b) => boxesOverlap(b, box, 9 * k)) || dry(box)) continue;
        best = { x, y, box, d };
      }
    }
    if (!best) continue;
    const half = best.box.w / 2, bow = best.box.w * 0.05;
    const arc = el("path", { id: "sea-arc", d: `M${(best.x - half).toFixed(1)} ${best.y.toFixed(1)}Q${best.x.toFixed(1)} ${(best.y - bow * 2).toFixed(1)} ${(best.x + half).toFixed(1)} ${best.y.toFixed(1)}`, fill: "none" });
    const set = el("text", { "text-anchor": "middle", "font-family": ctx.style.fontFamilyTitle, "font-size": (fs * k).toFixed(1), "letter-spacing": (ls * k).toFixed(1), fill: look.vector.seaLabel }, [el("textPath", { href: "#sea-arc", startOffset: "50%" }, [text])]);
    return { nodes: lettered(set, look, k, 1.3), defs: [arc], box: best.box };
  }
  return { nodes: lettered({ ...node, attrs: { ...node.attrs, fill: look.vector.seaLabel } }, look, k), defs: [], box: null };
}

/** The painted rose's own seat: the widest open water left by the names and the panels, its points free to run in under the land. */
function seatRose(world: World, proj: Projection, k: number, boxes: ReadonlyArray<Box>): { x: number; y: number; r: number } | null {
  const { w, h } = world.elev;
  let best: { x: number; y: number; r: number } | null = null;
  for (let gy = 4; gy < h - 4; gy += 3) {
    for (let gx = 4; gx < w - 4; gx += 3) {
      const x = proj.px(gx), y = proj.py(gy);
      let r = Math.min(world.oceanDist[gx + gy * w]! * proj.scale * 1.12, (x - proj.margin) * 1.04, (y - proj.margin) * 1.04, (proj.widthPx - proj.margin - x) * 1.04, (proj.heightPx - proj.margin - y) * 1.04, ROSE_R * k);
      if (best && r <= best.r) continue;
      for (const b of boxes) {
        const dx = Math.max(b.x - x, 0, x - b.x - b.w), dy = Math.max(b.y - y, 0, y - b.y - b.h);
        r = Math.min(r, Math.sqrt(dx * dx + dy * dy) * 1.02);
      }
      if (!best || r > best.r) best = { x, y, r };
    }
  }
  return best && best.r > 40 * k ? best : null;
}

const thin = (n: SvgNode): SvgNode => ({
  ...n,
  attrs: n.tag === "rect" && n.attrs["fill-opacity"] !== undefined ? { ...n.attrs, "fill-opacity": 0 } : n.attrs,
  children: n.children.map((c) => (typeof c === "string" ? c : thin(c))),
});

function relabel(frame: SvgNode, look: Look, line: string): SvgNode {
  return { ...frame, children: frame.children.map((c) => (isText(c) ? { ...c, attrs: { ...c.attrs, fill: look.vector.frameText }, children: [line] } : c)) };
}

export function planSheet(world: World, look: Look, opts: SheetOptions = {}): SheetPlan {
  const widthPx = opts.widthPx ?? 1500;
  const k = widthPx / 1500;
  const style = paintedStyle(look);
  const proj = createProjection(world.elev.w, world.elev.h, widthPx, marginFor(widthPx));
  const coast = coastRingsGrid(world, coastSmoothingIterations(widthPx)).map((ring) => ring.map(([x, y]) => [proj.px(x), proj.py(y)] as const));
  const { max } = minMax(world.elev);
  const arena = recordingArena();
  const region = world.region;
  const ctx: RenderCtx = {
    world, style, proj, coastRings: coast, elevSpan: Math.max(1e-9, max - world.seaLevel), rng: createRng(world.recipe.seed).fork("render"),
    realmTint: region?.parentRealmLabels
      ? realmTintIndices(region.parentRealmLabels, region.worldGridW, region.worldGridH ?? world.elev.h, world.realms.seats.length, style)
      : realmTintIndices(world.realms.labels, world.elev.w, world.elev.h, world.realms.seats.length, style),
    labels: arena,
  };
  const cartouche = planCartouche(ctx);
  arena.claim(cartouche.rect);
  const scalebar = planScalebar(ctx, cartouche.rect);
  arena.claim(scalebar.box);
  const compass = planCompass(ctx, cartouche, scalebar.box);
  if (compass) arena.claim(compass.box);
  const room = region === undefined ? null : {
    furniture: [cartouche.rect, scalebarBacking(scalebar.box, k), ...(compass ? [compass.box] : [])],
    dry: (b: Box) => !boxMeetsRiver(b, { cells: world.riverCells, w: world.elev.w, h: world.elev.h }, proj),
  };
  const draft = settlementsLayer(ctx);
  const features = featureLabelsLayer(ctx, room);
  const placed = draft.finish();
  const beastCtx: RenderCtx = { ...ctx, style: { ...style, ink: look.vector.beastInk, inkSoft: look.vector.beastInk, paper: look.vector.beastPaper } };
  const bestiary = opts.beasts === false ? null : beastsLayer({ ...beastCtx, style: { ...beastCtx.style, inkSoft: look.vector.seaLabel } }, cartouche, compass);
  const decor = seaDecorLayer(beastCtx, cartouche, compass, { serpent: bestiary === null });
  const heraldry = opts.arms === false ? null : heraldryLayer(ctx, features.realmAnchors);

  const names = features.node.children.filter((c): c is SvgNode => typeof c !== "string");
  const isSea = (n: SvgNode): boolean => n.children[0] === world.names.sea && n.attrs["fill"] === style.inkSoft;
  const isRealm = (n: SvgNode): boolean => n.attrs["font-weight"] === 700;
  const realms = realmNames({ arena, proj, look, k }, names.filter(isRealm));
  const seaNode = names.find(isSea);
  const sea = seaNode ? seaName({ ctx, arena, look, k, extra: realms.boxes }, seaNode) : { nodes: [], defs: [], box: null };
  const small = names.filter((n) => isText(n) && !isSea(n) && !isRealm(n)).flatMap((n) => lettered(n, look, k, n.attrs["fill"] === style.river ? 0.85 : n.attrs["letter-spacing"] === (3 * k).toFixed(1) ? 1.45 : 1));

  const cased = (n: SvgNode | null, colour: string, extra: number, opacity: number): SvgNode[] =>
    n === null ? [] : [
      el("g", { "aria-hidden": "true" }, n.children.filter((c): c is SvgNode => typeof c !== "string").map((c) => {
        const { "stroke-dasharray": _d, id: _i, ...a } = c.attrs as Record<string, string | number>;
        return el(c.tag, { ...a, stroke: colour, "stroke-width": Number(c.attrs["stroke-width"]) + extra * k, "stroke-opacity": opacity, "stroke-linecap": "round" });
      })),
      n,
    ];
  const towns = world.settlements.map((s) => [proj.px(s.x), proj.py(s.y)] as const);
  const nameBoxes = [...placed.nameBoxes, ...features.realmAnchors.map(realmNameBox), ...realms.boxes];
  const rose = compass && region === undefined ? seatRose(world, proj, k, [...arena.boxes.filter((b) => b !== compass.box), ...realms.boxes, ...(sea.box ? [sea.box] : [])]) : null;
  const coastD = coast.map((r) => pathFrom(r, true)).join("");
  const frameCtx: RenderCtx = { ...ctx, style: { ...style, ink: look.vector.frame, inkSoft: look.vector.frameText } };

  return {
    world, look, proj, coast, coastD,
    over: [
      el("use", { href: "#coast-line", fill: "none", stroke: look.vector.coast, "stroke-width": 1.5 * k, "stroke-opacity": look.vector.coastOpacity, "stroke-linejoin": "round" }),
      ...cased(roadsLayer(ctx), look.vector.roadCase, 1.7, 0.6),
      ...cased(realmBordersLayer(ctx), look.vector.borderCase, 1.9, 0.5),
      ...[decor, bestiary].filter((n): n is SvgNode => n !== null),
      ...sea.nodes,
      { ...placed.node, children: placed.node.children.map((c) => (typeof c === "string" ? c : marked(c, look, k))) },
      el("g", { id: "layer-feature-labels" }, [...small, ...realms.nodes]),
      ...(heraldry ? [heraldry] : []),
    ],
    furniture: [...(compass && !rose ? [compassLayer({ ...ctx, style: { ...style, ink: look.vector.label, paper: look.vector.shadow } }, compass)] : []), thin(scalebarLayer(ctx, scalebar)), thin(cartoucheLayer(ctx, cartouche)), relabel(frameLayer(frameCtx), look, `VELLUM · CHART № ${world.recipe.seed} · ${opts.dressWord ?? "PAINTED"}`)],
    defs: [el("path", { id: "coast-line", d: coastD }), el("clipPath", { id: "map-clip" }, [el("path", { "clip-rule": "evenodd", d: [{ x: proj.margin, y: proj.margin, w: proj.widthPx - 2 * proj.margin, h: proj.heightPx - 2 * proj.margin }, cartouche.rect, scalebarBacking(scalebar.box, k)].map((b) => pathFrom([[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]], true)).join("") })]), ...markDefs(), ...sea.defs],
    keep: nameBoxes, towns, rose,
    realms: region === undefined && world.realms.seats.length > 1 ? { labels: world.realms.labels, colours: world.realms.seats.map((_, i) => hex(style.realmTints[ctx.realmTint[i]!]!)) } : null,
    panels: [cartouche.rect, scalebarBacking(scalebar.box, k)],
  };
}

export function paintPlan(plan: SheetPlan, scale: number, extra: Partial<PaintInput> = {}): Raster {
  return paint({ world: plan.world, proj: plan.proj, coast: plan.coast, look: plan.look, scale, keep: plan.keep, towns: plan.towns, rose: plan.rose, realms: plan.realms, panels: plan.panels, ...extra });
}

/** The sheet over a ground: a data URI for the baked arm, null for the arm whose page lays the paint beneath. */
export function sheetSvg(plan: SheetPlan, ground: string | null, below: ReadonlyArray<SvgNode> = []): string {
  const { proj } = plan;
  return renderSvg(el("svg", { xmlns: "http://www.w3.org/2000/svg", width: Math.round(proj.widthPx), height: Math.round(proj.heightPx), viewBox: `0 0 ${proj.widthPx} ${proj.heightPx}`, role: "img", "aria-label": `Painted chart of ${plan.world.title.title}` }, [
    el("title", {}, [plan.world.title.title]),
    el("defs", {}, plan.defs),
    ...(ground ? [el("image", { id: "layer-paint", href: ground, x: 0, y: 0, width: proj.widthPx, height: proj.heightPx, preserveAspectRatio: "none" })] : []),
    ...below,
    el("g", { id: "map", "clip-path": "url(#map-clip)" }, plan.over),
    el("g", { id: "furniture" }, plan.furniture),
  ]));
}
