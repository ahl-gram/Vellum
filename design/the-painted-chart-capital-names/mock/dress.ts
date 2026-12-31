// Issue #1616, second sitting, A. What a settlement and a marsh wear on a painted sheet: "brush" (painted into the picture), "pen" (inked over it), and "first", the first sitting's marks, kept as the control.
import { makeCanvas } from "../../../src/render/paint/canvas.ts";
import { noisesFor } from "../../../src/render/paint/noise.ts";
import type { Rgb } from "../../../src/render/paint/arithmetic.ts";
import type { Box } from "../../../src/render/geometry.ts";
import { el, type SvgNode } from "../../../src/render/svg.ts";
import { paintPlace } from "./brush.ts";
import { MARK_BOX as FIRST_BOX, markDefs, markUse, PAINTED, reedDef } from "./first-marks.ts";
import type { Look } from "./looks.ts";
import { PAINTED_NIB, penDefs, penUse, type Nib } from "./pen.ts";
import { KINDS, MARK_BOX, type Kind } from "./places.ts";
import { pngUri } from "./png.ts";
import { penReeds } from "./reeds.ts";

export type DressId = "brush" | "pen" | "first";
export type At = { readonly x: number; readonly y: number; readonly k: number };
export type Dress = {
  readonly id: string;
  /** Its reeds are painted into the picture. Its places are painted too, but each as a small picture of its own laid over the roads and the coast, which would otherwise run across them. */
  readonly baked: boolean;
  readonly box: Readonly<Record<Kind, Box>>;
  readonly defs: (growth: number) => ReadonlyArray<SvgNode>;
  readonly on: (kind: Kind, at: At, growth: number, tint: string | null, look: Look) => ReadonlyArray<SvgNode>;
  readonly inKey: (kind: Kind, at: At, look: Look, tint: string | null) => ReadonlyArray<SvgNode>;
};

export const rgbOf = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as unknown as Rgb;
const sprites = new Map<string, string>();
/** One painted place on a clear ground, for the key: painted once on black and once on white, and what differs is what shows through. A PNG, since the house's own encoder has no clear ground; a build would paint the key's own patch instead. */
export function spriteOf(kind: Kind, look: Look, tint: string | null, k: number, fine: number): { readonly href: string; readonly box: Box } {
  const b = MARK_BOX[kind], pad = 3.2, box = { x: b.x - pad, y: b.y - pad, w: b.w + 2 * pad, h: b.h + 2 * pad }, key = `${kind} ${look.id} ${tint} ${k} ${fine}`;
  if (!sprites.has(key)) {
    const w = Math.round(box.w * k * fine), h = Math.round(box.h * k * fine), n = noisesFor(7).a;
    const [night, day] = ([0, 255] as const).map((v) => { const c = makeCanvas({ w, h, scale: fine, zoom: 1 }); for (let i = 0; i < w * h; i++) c.set(i, [v, v, v]); paintPlace(c, look.paint, n, { kind, x: -box.x * k, y: -box.y * k, k, tint: tint === null ? null : rgbOf(tint), seed: 3 }); return c; }) as [ReturnType<typeof makeCanvas>, ReturnType<typeof makeCanvas>];
    const data = new Uint8Array(w * h * 4);
    for (let i = 0; i < w * h; i++) { const a = night.at(i), z = day.at(i), alpha = 1 - (z[1] - a[1]) / 255; for (let q = 0; q < 3; q++) data[i * 4 + q] = alpha > 0.004 ? Math.max(0, Math.min(255, Math.round(a[q]! / alpha))) : 0; data[i * 4 + 3] = Math.max(0, Math.min(255, Math.round(alpha * 255))); }
    sprites.set(key, pngUri(w, h, 4, data));
  }
  return { href: sprites.get(key)!, box };
}

/** Dots a painted place is worked at for each sheet unit it covers: four on the whole map, where the picture under it has one and a half, down to two on the deepest close-up. Values picked by eye. */
export const markFineness = (k: number): number => (k < 1.2 ? 4 : k < 2.2 ? 3 : 2);
const spriteAt = (kind: Kind, at: At, look: Look, tint: string | null): SvgNode[] => { const { href, box } = spriteOf(kind, look, tint, at.k, markFineness(at.k)); return [el("image", { href, x: (at.x + box.x * at.k).toFixed(2), y: (at.y + box.y * at.k).toFixed(2), width: (box.w * at.k).toFixed(2), height: (box.h * at.k).toFixed(2) })]; };

export const penDress = (nib: Nib): Dress => ({
  id: nib.id, baked: false, box: MARK_BOX, defs: (growth) => [...penDefs(nib, growth, KINDS), penReeds(nib, growth)],
  on: (kind, at, growth, tint) => penUse(kind, nib, at, growth, tint), inKey: (kind, at, _look, tint) => penUse(kind, nib, at, 1, tint),
});
export const DRESSES: Readonly<Record<DressId, Dress>> = {
  brush: {
    id: "brush", baked: true, box: MARK_BOX, defs: () => [penReeds(PAINTED_NIB, 1)], on: (kind, at, _g, tint, look) => spriteAt(kind, at, look, tint),
    inKey: (kind, at, look, tint) => spriteAt(kind, at, look, tint) },
  pen: penDress(PAINTED_NIB),
  first: { id: "first", baked: false, box: FIRST_BOX, defs: () => [...markDefs(PAINTED), reedDef()], on: (kind, at, _g, tint) => markUse(kind, PAINTED, at, tint), inKey: (kind, at, _l, tint) => markUse(kind, PAINTED, at, tint) },
};
export const boxOf = (dress: Dress, kind: Kind, { x, y, k }: At): Box => { const b = dress.box[kind]; return { x: x + b.x * k, y: y + b.y * k, w: b.w * k, h: b.h * k }; };
