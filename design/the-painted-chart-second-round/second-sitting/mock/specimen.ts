// Issue #1616, second sitting, A: all eight marks and the reeds, side by side, as the deepest close-up and as the whole map draw them, with the box a name keeps out of. node out/1616-second/mock/specimen.ts : writes charts/marks-painted.svg and charts/marks-antique.svg, drawn 366 across so that a phone shows them at a sheet's own full size.
import { writeFileSync } from "node:fs";
import { BIOMES } from "../../../src/climate/biomes.ts";
import { createProjection } from "../../../src/render/transform.ts";
import type { RenderCtx } from "../../../src/render/context.ts";
import { markScale, ruinGlyph, settlementGlyph } from "../../../src/render/layers/settlement-marks.ts";
import type { PaintReading } from "../../../src/render/paint/reading.ts";
import { STYLES } from "../../../src/render/style.ts";
import { el, renderSvg, type SvgNode } from "../../../src/render/svg.ts";
import { ANTIQUE_FAR, ANTIQUE_NEAR } from "./antique.ts";
import { boxOf, DRESSES, penDress, type Dress } from "./dress.ts";
import { LOOKS } from "./looks.ts";
import { OUT } from "./out-root.ts";
import { asJpeg, pictureOf, type Reed } from "./picture.ts";
import { PAINTED_NIB } from "./pen.ts";
import { KINDS, type Kind } from "./places.ts";
import { penReeds, REED_BOX } from "./reeds.ts";
import { DEEPEST } from "./charts-list.ts";
import { closeUp, worldOf } from "./worlds.ts";

const ground5 = closeUp(DEEPEST).world;
/** The engine's growth at the fifth depth. */
const DEEP = 2 ** (5 / 3), W = 366, look = LOOKS.deep, TINTS: Partial<Record<Kind, string>> = { capital: "#d4553f", seat: "#3f8f5a" };
const NAMES: Readonly<Record<Kind, string>> = { capital: "Capital", seat: "Realm seat", town: "Town", village: "Village", hamlet: "Hamlet", farmstead: "Farmstead", mill: "Mill", ruin: "Ruins" };
/** A hamlet, a farm and a mill are not drawn on a whole map at all. */
const FAR: ReadonlyArray<Kind> = ["capital", "seat", "town", "village", "ruin"];
const words = (x: number, y: number, s: string, size: number, more: Record<string, string | number> = {}): SvgNode => el("text", { x, y, "font-family": "'EB Garamond', serif", "font-size": size, fill: "#fdf3d8", stroke: "#0c0f0a", "stroke-width": 2.6, "paint-order": "stroke", "stroke-linejoin": "round", ...more }, [s]);
const dashed = (b: { x: number; y: number; w: number; h: number }, dark: boolean): SvgNode[] => [el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, fill: "none", stroke: dark ? "#2a1c0e" : "#ffffff", "stroke-width": 0.6, "stroke-dasharray": "2.4 1.8", "stroke-opacity": 0.85 })];
const svg = (h: number, defs: ReadonlyArray<SvgNode>, body: ReadonlyArray<SvgNode>): string => renderSvg(el("svg", { xmlns: "http://www.w3.org/2000/svg", width: W, height: h, viewBox: `0 0 ${W} ${h}` }, [el("defs", {}, defs), ...body]));
type Row = { readonly y: number; readonly kind: Kind | "reeds" };

function painted(): string {
  const cols: ReadonlyArray<readonly [string, Dress]> = [["First sitting", DRESSES.first], ["Painterly", DRESSES.brush], ["Inked", DRESSES.pen]], cw = W / 3;
  const tall = (k: Kind | "reeds"): number => (k === "reeds" ? REED_BOX.h * DEEP : Math.max(...cols.map(([, d]) => d.box[k].h)) * DEEP);
  let y = 26; const rows: Row[] = [];
  for (const kind of [...KINDS, "reeds"] as const) { y += 20 + tall(kind); rows.push({ y, kind }); y += 6; }
  const line = y + 8, farY = line + 62, h = Math.round(farY + 12), reeds: Reed[] = [{ x: cw * 1.5, y: rows.at(-1)!.y, k: DEEP, seed: 11 }];
  const cell = 4.3, gridW = Math.ceil(W / cell) + 3, gridH = Math.ceil(h / cell) + 3, n = gridW * gridH;
  const reading: PaintReading = { sheet: { seed: 42, gridW, gridH, widthPx: W, heightPx: h, margin: 0, cell }, land: new Float64Array(n).fill(0.1), temperature: new Float64Array(n).fill(0.6), growth: new Int16Array(n).fill(BIOMES.grassland), rivers: [], coast: [[[-9, -9], [W + 9, -9], [W + 9, h + 9], [-9, h + 9]]], towns: Array.from({ length: 400 }, (_, i) => [(i % 20) * 19, Math.floor(i / 20) * (h / 20)] as const), names: [] };
  const ground = asJpeg(pictureOf(reading, { ...look, paint: { ...look.paint, vignetteK: 0 } }, 1, 3, { reeds }), 88), body: SvgNode[] = [el("image", { href: ground, x: 0, y: 0, width: W, height: h, preserveAspectRatio: "none" })];
  cols.forEach(([name, dress], c) => {
    const cx = cw * (c + 0.5);
    body.push(words(cx, 18, name, 15, { "text-anchor": "middle" }));
    for (const { y: base, kind } of rows) {
      const box = kind === "reeds" ? { x: cx - (REED_BOX.w * DEEP) / 2, y: base - REED_BOX.h * DEEP, w: REED_BOX.w * DEEP, h: REED_BOX.h * DEEP } : null;
      if (kind === "reeds") { if (dress.id !== "brush") body.push(el("use", { href: dress.id === "pen" ? "#tm-reeds-pen" : "#tm-reeds", transform: `translate(${cx.toFixed(1)} ${base}) scale(${DEEP.toFixed(3)})` })); void box; continue; }
      const b = dress.box[kind], at = { x: cx - (b.x + b.w / 2) * DEEP, y: base - (b.y + b.h) * DEEP, k: DEEP };
      body.push(...dress.on(kind, at, DEEP, TINTS[kind] ?? null, look), ...dashed(boxOf(dress, kind, at), false));
    }
    const total = FAR.reduce((s, k) => s + dress.box[k].w, 0), gap = (cw - 10 - total) / FAR.length; let x = cw * c + 5 + gap / 2;
    for (const k of FAR) { const b = dress.box[k]; body.push(...dress.on(k, { x: x - b.x, y: farY - (b.y + b.h), k: 1 }, 1, TINTS[k] ?? null, look)); x += b.w + gap; }
  });
  for (const { y: base, kind } of rows) body.push(words(6, base - tall(kind) - 4, kind === "reeds" ? "Reeds" : NAMES[kind], 13));
  body.push(el("path", { d: `M0 ${line}H${W}`, stroke: "#fdf3d8", "stroke-width": 0.8, "stroke-opacity": 0.7 }), words(6, line + 18, "As the whole map draws them", 13));
  return svg(h, [...DRESSES.first.defs(DEEP), ...DRESSES.pen.defs(DEEP).filter((d) => d.attrs["id"] !== "tm-reeds"), penReeds(PAINTED_NIB, DEEP, "tm-reeds-pen")], body).replaceAll('href="#pm-pen-', 'href="#pm-pen-');
}

/** Today's own marks beside the redrawn ones in antique's ink. */
function antique(): string {
  const A = STYLES.antique, cw = W / 2, near = penDress(ANTIQUE_NEAR), far = penDress(ANTIQUE_FAR), ink = { style: A, world: worldOf(42), proj: createProjection(320, 240, 1500, 68) } as unknown as RenderCtx;
  const glyph = (kind: Kind, x: number, y: number, k: number): SvgNode[] => (kind === "ruin" ? [el("g", { transform: `translate(${x} ${y}) scale(${k})` }, [ruinGlyph(0, 0, ink)])] : [settlementGlyph(kind, x, y, ink, k)]);
  let y = 26; const rows: Array<{ y: number; kind: Kind }> = [];
  for (const kind of KINDS) { y += 20 + near.box[kind].h * DEEP; rows.push({ y, kind }); y += 6; }
  const line = y + 8, farY = line + 62, h = Math.round(farY + 12), body: SvgNode[] = [el("rect", { width: W, height: h, fill: A.land })];
  const plain = { fill: A.ink, stroke: A.labelHalo };
  body.push(words(cw * 0.5, 18, "Today's", 15, { "text-anchor": "middle", ...plain }), words(cw * 1.5, 18, "Redrawn", 15, { "text-anchor": "middle", ...plain }));
  for (const { y: base, kind } of rows) {
    const b = near.box[kind], at = { x: cw * 1.5 - (b.x + b.w / 2) * DEEP, y: base - (b.y + b.h) * DEEP, k: DEEP }, own = kind === "ruin" ? DEEP : markScale(kind, ground5);
    body.push(...near.on(kind, at, DEEP, TINTS[kind] ?? null, look), ...dashed(boxOf(near, kind, at), true), ...glyph(kind, cw * 0.5, base - (b.h * DEEP) / 2, own), words(6, base - b.h * DEEP - 4, NAMES[kind], 13, plain));
  }
  const total = FAR.reduce((s, k) => s + far.box[k].w, 0), gap = (cw - 20 - total) / FAR.length; let x = cw + 10 + gap / 2;
  for (const k of FAR) { const b = far.box[k]; body.push(...far.on(k, { x: x - b.x, y: farY - (b.y + b.h), k: 1 }, 1, TINTS[k] ?? null, look), ...glyph(k, x - cw + b.w / 2, farY - b.h / 2, 1)); x += b.w + gap; }
  body.push(el("path", { d: `M0 ${line}H${W}`, stroke: A.ink, "stroke-width": 0.8, "stroke-opacity": 0.7 }), words(6, line + 18, "As the whole map draws them", 13, plain));
  const farDefs = far.defs(1).map((d) => ({ ...d, attrs: { ...d.attrs, id: `far-${d.attrs["id"]}` } }));
  return svg(h, [...near.defs(DEEP), ...farDefs], body.map((n, i) => (i > body.length - 2 - FAR.length * 4 && n.tag === "use" && String(n.attrs["href"]).startsWith("#pm-") && !String(n.attrs["transform"]).includes(DEEP.toFixed(3)) ? { ...n, attrs: { ...n.attrs, href: `#far-${String(n.attrs["href"]).slice(1)}` } } : n)));
}
writeFileSync(`${OUT}/charts/marks-painted.svg`, painted());
writeFileSync(`${OUT}/charts/marks-antique.svg`, antique());
