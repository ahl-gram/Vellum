// Issue #1616, item 2. The painted key. Its rows are the engine's own (planLegend), so it names only what the world has; each row about the land is a small picture made by the shipped painter in the sheet's own colours, and each place is its own mark at the size it stands on the sheet.
import { BIOMES } from "../../../src/climate/biomes.ts";
import type { RenderCtx } from "../../../src/render/context.ts";
import { boxesOverlap, type Box } from "../../../src/render/geometry.ts";
import type { Icon } from "../../../src/render/layers/legend-icons.ts";
import { planLegend } from "../../../src/render/layers/legend.ts";
import { makeCanvas } from "../../../src/render/paint/canvas.ts";
import { drawPeak } from "../../../src/render/paint/peak.ts";
import { drawHill } from "../../../src/render/paint/hill.ts";
import { drawTree } from "../../../src/render/paint/tree.ts";
import { noisesFor } from "../../../src/render/paint/noise.ts";
import { paint } from "../../../src/render/paint/paint.ts";
import type { PaintReading } from "../../../src/render/paint/reading.ts";
import { el, type SvgNode } from "../../../src/render/svg.ts";
import type { Look } from "./looks.ts";
import type { Dress } from "./dress.ts";
import type { Kind } from "./places.ts";
import { paintReeds } from "./reeds.ts";
import { asJpeg } from "./picture.ts";
import { roadLine, vellum } from "./lines.ts";

const PATCH = { w: 34, h: 19 };
const FINE = 4;
type Row = { readonly icon: Icon; readonly label: string; readonly h: number };
export type KeyGround = "vellum" | "night";
export type KeyPlan = { readonly box: Box; readonly rows: ReadonlyArray<Row>; readonly note: string; readonly ground: KeyGround };

const M = { pad: 11, title: 10, titleGap: 9, icon: 42, label: 11.5, note: 9, noteGap: 10, row: 22 };
const markOf = (icon: Icon): Kind | null => (icon.kind === "settlement" ? (icon.tier as Kind) : icon.kind === "ruin" ? "ruin" : null);
/** Each place at the size it stands on the whole map, and the three smallest and the ruin a little larger, so that no two rows of the key read alike. Values picked by eye. */
const KEY_K: Readonly<Record<Kind, number>> = { capital: 1, seat: 1, town: 1, village: 1.15, hamlet: 1.5, farmstead: 1.5, mill: 1.6, ruin: 1.1 };
/** The first sitting's own key sizes, kept for its control. */
const FIRST_K: Readonly<Record<Kind, number>> = { capital: 0.86, seat: 0.86, town: 1.15, village: 1.15, hamlet: 1.15, farmstead: 2.6, mill: 2.6, ruin: 1.15 };
const markK = (kind: Kind, dress: Dress): number => (dress.id === "first" ? FIRST_K : KEY_K)[kind];
const rowHeight = (icon: Icon, dress: Dress): number => { const m = markOf(icon); return m === null ? M.row : Math.max(M.row - 3, dress.box[m].h * markK(m, dress) + 4); };

/** The engine's own corners in its own order (planLegend): the first that meets neither the title nor the scale. */
export function planKey(ctx: RenderCtx, reserved: ReadonlyArray<Box>, ground: KeyGround, dress: Dress): KeyPlan | null {
  const own = planLegend(ctx, reserved);
  if (own === null) return null;
  const k = ctx.proj.widthPx / 1500;
  const rows = own.rows.map((r) => ({ ...r, h: rowHeight(r.icon, dress) }));
  const width = 2 * M.pad + Math.max(M.icon + Math.max(...rows.map((r) => r.label.length * M.label * 0.52)), own.note.length * M.note * 0.46);
  const height = 2 * M.pad + M.title + M.titleGap + rows.reduce((n, r) => n + r.h, 0) + M.noteGap + M.note * 0.4;
  const w = width * k, h = height * k, m = ctx.proj.margin, inset = 16 * k;
  const right = ctx.proj.widthPx - m - inset - w, bottom = ctx.proj.heightPx - m - inset - h, top = m + inset, left = m + inset;
  const corners = [{ x: right, y: bottom }, { x: right, y: top }, { x: left, y: top }, { x: left, y: bottom }].map((c) => ({ ...c, w, h }));
  const hits = corners.map((c) => reserved.filter((r) => boxesOverlap(c, r, 6 * k)).length);
  return { box: corners[hits.indexOf(Math.min(...hits))]!, rows, note: own.note, ground };
}

type Patch = { readonly biome: number; readonly warmth: number; readonly rel: number; readonly river?: boolean; readonly stamps?: "peak" | "hill" };
/** A reading of a place that holds one thing and nothing else, so the shipped painter paints that thing's own ground. */
function patchReading(seed: number, p: Patch): PaintReading {
  const cell = 4.3, gridW = Math.ceil(PATCH.w / cell) + 3, gridH = Math.ceil(PATCH.h / cell) + 3, n = gridW * gridH;
  const ring: Array<readonly [number, number]> = [[-9, -9], [PATCH.w + 9, -9], [PATCH.w + 9, PATCH.h + 9], [-9, PATCH.h + 9]];
  return {
    sheet: { seed, gridW, gridH, widthPx: PATCH.w, heightPx: PATCH.h, margin: 0, cell },
    land: new Float64Array(n).fill(p.rel), temperature: new Float64Array(n).fill(p.warmth), growth: new Int16Array(n).fill(p.biome),
    rivers: p.river ? [Array.from({ length: 9 }, (_, i) => [-4 + i * 5.5, PATCH.h * 0.62 + (i % 2 ? -2.4 : 2.2) - i * 0.7, 34] as const)] : [],
    coast: [ring], towns: [], names: [],
  };
}

function patch(look: Look, seed: number, p: Patch, tree: { form: "round" | "pine" | "palm" } | null = null, reeds = false): string {
  const reading = patchReading(seed, p);
  const flat = { ...look.paint, vignetteK: 0 };
  const under = paint(reading, flat, { scale: FINE, zoom: 1 });
  const raster = { w: under.w, h: under.h, scale: FINE, zoom: 1 };
  const canvas = makeCanvas(raster);
  for (let i = 0; i < under.w * under.h; i++) canvas.set(i, [under.rgb[i * 3]!, under.rgb[i * 3 + 1]!, under.rgb[i * 3 + 2]!]);
  const n = noisesFor(seed).a;
  if (p.stamps === "peak") for (const [x, y, hh, s] of [[25, 14.6, 11, 31], [12.5, 17.2, 15.4, 12]] as const) drawPeak(canvas, flat, n, { kind: "peak", x, y, hh, hw: hh * 0.72, seed: s, snow: 0.38, lean: -0.05 });
  if (p.stamps === "hill") for (const [x, y, hw, s] of [[23, 9.5, 9, 3], [10, 12.5, 10, 8], [25, 17, 10, 15]] as const) drawHill(canvas, flat, n, { kind: "hill", x, y, hw, hh: hw * 0.6, seed: s }, canvas.at(Math.floor(y * FINE - 4) * raster.w + Math.floor(x * FINE)));
  if (tree) for (let row = 0; row < 5; row++) for (let c = 0; c < 9; c++) { const j = (row * 9 + c) * 7; drawTree(canvas, flat, n, { kind: "tree", x: 1.5 + c * 4.2 + (row % 2) * 2 + ((j % 5) - 2) * 0.35, y: 4.6 + row * 3.6 + ((j % 3) - 1) * 0.5, r: tree.form === "pine" ? 2.5 + (j % 4) * 0.25 : 2.7 + (j % 4) * 0.3, form: tree.form, tone: ((j % 7) - 3) * 0.04, seed: j }); }
  if (reeds) for (const [x, y] of [[24, 9.6], [9.5, 16]] as const) paintReeds(canvas, flat, n, { x, y, k: 1, seed: x });
  const rgb = new Uint8Array(under.w * under.h * 3);
  for (let i = 0; i < under.w * under.h; i++) { const c = canvas.at(i); for (let q = 0; q < 3; q++) rgb[i * 3 + q] = Math.max(0, Math.min(255, Math.round(c[q]!))); }
  return asJpeg({ w: under.w, h: under.h, rgb }, 88);
}

const GRASS: Patch = { biome: BIOMES.grassland, warmth: 0.55, rel: 0.12 };
function glyphPatch(sym: string, look: Look, seed: number, dress: Dress): string {
  if (sym === "gl-mtn-1") return patch(look, seed, { biome: BIOMES.shrubland, warmth: 0.4, rel: 0.3, stamps: "peak" });
  if (sym === "gl-hill-1") return patch(look, seed, { ...GRASS, rel: 0.2, stamps: "hill" });
  if (sym === "gl-marsh") return patch(look, seed, { biome: BIOMES.marsh, warmth: 0.55, rel: 0.05 }, null, dress.baked);
  if (sym === "gl-dune") return patch(look, seed, { biome: BIOMES.desert, warmth: 0.8, rel: 0.1 });
  const form = sym === "gl-tree-pine" ? "pine" : sym === "gl-tree-palm" ? "palm" : "round";
  return patch(look, seed, { biome: form === "pine" ? BIOMES.taiga : form === "palm" ? BIOMES.jungle : BIOMES.temperateForest, warmth: 0.55, rel: 0.12 }, { form });
}

export function keyLayer(ctx: RenderCtx, plan: KeyPlan, look: Look, dress: Dress, realmTints: ReadonlyArray<string>, solid = 1): SvgNode {
  const k = ctx.proj.widthPx / 1500, seed = ctx.world.recipe.seed;
  const { box, rows, note } = plan;
  const night = plan.ground === "night";
  /** Limned's frame is itself pale, so its words stay dark on it. */
  const words = night && !look.id.startsWith("limned") ? { ink: "#fbf2d8", soft: "#e3cf9d" } : { ink: look.panel.ink, soft: look.panel.soft };
  const text = (x: number, y: number, size: number, s: string, extra: Record<string, string | number> = {}): SvgNode => el("text", { x: x.toFixed(1), y: y.toFixed(1), "font-family": ctx.style.fontFamily, "font-size": (size * k).toFixed(1), fill: words.ink, ...extra }, [s]);
  const slip = vellum(box, look, k, night ? "night" : "vellum"), out: SvgNode[] = [...(solid < 1 ? [el("g", { opacity: solid }, slip)] : slip), text(box.x + M.pad * k, box.y + (M.pad + M.title * 0.8) * k, M.title, "KEY", { "letter-spacing": (2 * k).toFixed(1), fill: words.soft })];
  let y = box.y + (M.pad + M.title + M.titleGap) * k;
  const px = box.x + M.pad * k, mid = px + (PATCH.w / 2) * k;
  const frame = (cy: number, href: string | null, over: SvgNode[] = []): SvgNode[] => {
    const at = { x: px, y: cy - (PATCH.h / 2) * k, width: PATCH.w * k, height: PATCH.h * k };
    return [...(href ? [el("image", { href, ...at, preserveAspectRatio: "none" })] : []), ...over, el("rect", { ...at, fill: "none", stroke: night ? "#caa968" : look.panel.soft, "stroke-width": 0.8 * k })];
  };
  const grass = patch(look, seed, GRASS);
  /** Under a theme no land is painted, so a river and a road are shown on the key's own ground. */
  const themed = ctx.theme !== undefined;
  const onGround = (cy: number, over: SvgNode[]): SvgNode[] => (themed ? over : frame(cy, grass, over));
  const bend = (cy: number, stroke: string, w: number, o: number): SvgNode => el("path", { d: `M${px} ${cy + 2 * k}Q${px + 8 * k} ${cy - 5 * k} ${mid} ${cy}T${px + PATCH.w * k} ${cy - 2 * k}`, fill: "none", stroke, "stroke-width": w * k, "stroke-opacity": o, "stroke-linecap": "round" });
  rows.forEach((row) => {
    const h = row.h * k, cy = y + h / 2;
    const kind = markOf(row.icon);
    const { icon } = row;
    if (kind !== null) {
      const b = dress.box[kind], mk = markK(kind, dress) * k;
      out.push(...dress.inKey(kind, { x: mid - (b.x + b.w / 2) * mk, y: cy - (b.y + b.h / 2) * mk, k: mk }, look, kind === "capital" || kind === "seat" ? realmTints[kind === "capital" ? 0 : 1]! : null));
    } else if (icon.kind === "glyph") out.push(...frame(cy, glyphPatch(icon.sym, look, seed, dress), icon.sym === "gl-marsh" && !dress.baked ? [[9, 5.4], [24, 8]].map(([dx, dy]) => el("use", { href: "#tm-reeds", transform: `translate(${(px + dx! * k).toFixed(1)} ${(cy + dy! * k).toFixed(1)}) scale(${k})` })) : []));
    else if (icon.kind === "river" && themed) out.push(bend(cy, look.line.roadCase, 3.4, 0.5), bend(cy, `rgb(${look.paint.river.join(" ")})`, 2.2, 1));
    else if (icon.kind === "river") out.push(...frame(cy, patch(look, seed, { ...GRASS, river: true })));
    else if (icon.kind === "road") out.push(...onGround(cy, roadLine(`M${px + 1 * k} ${cy + 3 * k}Q${mid} ${cy - 6 * k} ${px + (PATCH.w - 1) * k} ${cy + 1 * k}`, icon.rank, ctx.world.region !== undefined, look, k)));
    else if (icon.kind === "realm") out.push(...frame(cy, grass, realmSwatch(px, cy, k, look, realmTints)));
    else if (icon.kind === "swatch") out.push(...frame(cy, null, [el("rect", { x: px, y: cy - (PATCH.h / 2) * k, width: PATCH.w * k, height: PATCH.h * k, fill: icon.color })]));
    else if (icon.kind === "iso") out.push(el("path", { d: `M${px + 2 * k} ${cy + 3 * k}Q${mid - 5 * k} ${cy - 6 * k} ${mid} ${cy}T${px + (PATCH.w - 2) * k} ${cy - 2 * k}`, fill: "none", stroke: words.soft, "stroke-width": 1.2 * k }));
    out.push(text(box.x + (M.pad + M.icon) * k, cy + M.label * 0.34 * k, M.label, row.label));
    y += h;
  });
  out.push(text(box.x + M.pad * k, y + M.noteGap * k, M.note, note, { "font-style": "italic", fill: words.soft }));
  return el("g", { id: "layer-legend" }, out);
}

const realmSwatch = (px: number, cy: number, k: number, look: Look, tints: ReadonlyArray<string>): SvgNode[] => {
  const top = cy - (PATCH.h / 2) * k, mid = px + (PATCH.w / 2) * k, bottom = top + PATCH.h * k;
  const d = `M${mid} ${top}V${bottom}`;
  const band = (x: number, w: number, fill: string, o: number): SvgNode => el("rect", { x, y: top, width: w, height: PATCH.h * k, fill, "fill-opacity": o });
  return [
    ...[[8, 0.3], [5.2, 0.3], [2.6, 0.3]].flatMap(([w, o]) => [band(mid - w! * k, w! * k, tints[0]!, o! * look.wash), band(mid, w! * k, tints[1]!, o! * look.wash)]),
    el("path", { d, fill: "none", stroke: look.line.borderCase, "stroke-width": 3.8 * k, "stroke-opacity": 0.5 }),
    el("path", { d, fill: "none", stroke: look.line.border, "stroke-width": 1.9 * k, "stroke-dasharray": [7, 4, 0.6, 4].map((q) => q * k).join(" "), "stroke-linecap": "round" }),
  ];
};
