// Issue #1616 (kept for Issue #1611). Round one's reading of those pixels (design/the-painted-chart/plate-read/probe/analyse.ts and analyse2x.ts), one function over any width: the contrast of a letter's body with the ring round it, and the letters that lie on a mark.
import { execFileSync } from "node:child_process";
import { HEIGHT, px as file } from "./shots.ts";

type Quad = ReadonlyArray<readonly [number, number]>;
type Geo = { names: Array<{ t: string; layer: string; fs: number; italic: boolean; land: number; quads: Quad[] }>; obst: Array<{ k: string; id: string; b: [number, number, number, number] }>; panels: Array<{ k: string; b: [number, number, number, number] }> };
export type Read = { t: string; layer: string; css: number; land: number; thin: boolean; edge: number | null; edge1: number | null; under: number | null; ink: number; on: number; hits: Record<string, number> };

const raw = (p: string): Buffer => execFileSync("magick", [p, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
const lin = (v: number): number => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (b: Buffer, i: number): number => 0.2126 * lin(b[i]!) + 0.7152 * lin(b[i + 1]!) + 0.0722 * lin(b[i + 2]!);
const cr = (a: number, b: number): number => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const q = (a: number[], f: number): number => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * f))]! : NaN; };
const inPoly = (x: number, y: number, p: Quad): boolean => { let inside = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i]!, [xj, yj] = p[j]!; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside; } return inside; };
const med = (a: number[]): number | null => (a.length ? +q(a, 0.5).toFixed(2) : null);

/** The ring read at each width, in its own pixels: one to two sheet units out from the letter, as near as whole pixels go. */
const RING: Readonly<Record<number, readonly [number, number]>> = { 806: [1, 1], 1500: [1, 2], 1612: [1, 2], 3000: [2, 4] };

/** `by` is the mask read: round one's own, or each letter drawn once. */
export function readLetters(id: string, geoAny: unknown, W: number, by: "mask" | "once" = "mask"): Read[] {
  const g = geoAny as Geo;
  const k = W / 1500, H = Math.ceil((W * HEIGHT) / 1500);
  const f = (v: string): Buffer => raw(file(id, W, v));
  const plain = f("plain"), bg = f("bg"), mask = f(by);
  const marks: readonly [Buffer, Buffer] | null = null as readonly [Buffer, Buffer] | null;
  const cov = (i: number): number => mask[i * 3]! / 255;
  const onMark = (i: number): boolean => marks !== null && 1 - (marks[1][i * 3 + 1]! - marks[0][i * 3 + 1]!) / 255 > 0.5;
  const [lo, hi] = RING[W]!;
  return g.names.map((n) => {
    const px = new Set<number>();
    for (const quad of n.quads) {
      const p = quad.map(([x, y]) => [x * k, y * k] as const);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]);
      for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(H - 1, Math.ceil(Math.max(...ys))); y++) for (let x = Math.max(0, Math.floor(Math.min(...xs))); x <= Math.min(W - 1, Math.ceil(Math.max(...xs))); x++) if (inPoly(x + 0.5, y + 0.5, p)) px.add(y * W + x);
    }
    const inked = [...px].filter((i) => mask[i * 3]! > 20);
    let core = inked.filter((i) => mask[i * 3]! >= 191);
    const thin = core.length < 8;
    if (thin) { const s = [...inked].sort((a, b) => mask[b * 3]! - mask[a * 3]!); core = s.slice(0, Math.max(8, s.length >> 2)); }
    const inkL = q(core.map((i) => lum(plain, i * 3)), 0.5);
    const ringOf = (from: number, to: number): number[] => {
      const set = new Set<number>();
      for (const i of inked) { const x = i % W, y = (i / W) | 0; for (let dy = -to; dy <= to; dy++) for (let dx = -to; dx <= to; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < H) set.add(Y * W + X); } }
      return [...set].filter((j) => {
        if (cov(j) > 0.08) return false;
        const x = j % W, y = (j / W) | 0;
        let near = 99;
        for (let dy = -to; dy <= to; dy++) for (let dx = -to; dx <= to; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < H && cov(Y * W + X) > 0.3) near = Math.min(near, Math.max(Math.abs(dx), Math.abs(dy))); }
        return near >= from && near <= to;
      });
    };
    const ring = (from: number, to: number): number[] => ringOf(from, to).map((j) => cr(inkL, lum(plain, j * 3)));
    const body = inked.filter((i) => mask[i * 3]! > 75);
    const hits: Record<string, number> = {};
    let on = 0;
    for (const i of body) if (onMark(i)) {
      on++;
      const vx = (i % W) / k, vy = ((i / W) | 0) / k;
      const o = g.obst.find(({ b }) => vx >= b[0] && vx <= b[2] && vy >= b[1] && vy <= b[3]);
      if (o) hits[`${o.k} ${o.id}`] = (hits[`${o.k} ${o.id}`] ?? 0) + 1;
    }
    const home: Record<string, string> = { "title panel": "layer-cartouche", "scale bar": "layer-scalebar", key: "layer-legend" };
    for (const p of g.panels) {
      const under = body.filter((i) => { const vx = (i % W) / k, vy = ((i / W) | 0) / k; return vx >= p.b[0] && vx <= p.b[2] && vy >= p.b[1] && vy <= p.b[3]; }).length;
      if (under && n.layer !== home[p.k]) hits[p.k] = under;
    }
    return { t: n.t, layer: n.layer, css: +(n.fs * k).toFixed(2), land: +n.land.toFixed(2), thin, edge: med(ring(lo, hi)), edge1: med(ring(lo, lo)), under: med(core.map((i) => cr(inkL, lum(bg, i * 3)))), ink: body.length, on, hits };
  });
}

export const onMap = (n: Read): boolean => !/cartouche|scalebar|legend|compass|frame/.test(n.layer);
export const under = (names: ReadonlyArray<Read>, limit = 4.5): Read[] => names.filter((n) => n.edge !== null && n.edge < limit);
