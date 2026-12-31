// Issue #1616, second sitting, A: the reeds, drawn again. One clump of fourteen blades and three heads, leaning as wind and water leave them, laid down twice: with the brush into the painting, and with the pen over it.
import { clamp01, mixRgb, type Rgb } from "../../../src/render/paint/arithmetic.ts";
import type { Canvas } from "../../../src/render/paint/canvas.ts";
import type { PaintLook } from "../../../src/render/paint/look.ts";
import type { Noise } from "../../../src/render/paint/noise.ts";
import { el, type SvgNode } from "../../../src/render/svg.ts";
import type { Nib } from "./pen.ts";

/** A blade: where it stands, how far its tip leans, how tall it is, how wide at the foot, and how pale. Sheet units, from the clump's own foot. */
type Blade = readonly [number, number, number, number, number, number];
const BLADES: ReadonlyArray<Blade> = [
  [-5.2, -0.5, -1.5, 3.1, 0.4, 0.45], [-4.3, 0.3, 0.6, 4.6, 0.42, 0.7], [-3.4, -0.7, -1.1, 5.4, 0.44, 0.35], [-2.7, 0.2, -0.3, 6.6, 0.46, 0.8], [-1.9, -0.6, 1.2, 5.6, 0.42, 0.5], [-1.1, 0.4, -0.6, 7.3, 0.46, 0.6], [-0.4, -0.5, 0.8, 6.2, 0.44, 0.9],
  [0.5, 0.2, 0.5, 7.8, 0.46, 0.4], [1.2, -0.6, 1.7, 6.1, 0.42, 0.75], [2, 0.4, -0.4, 5.2, 0.42, 0.55], [2.8, -0.4, 1.4, 6.4, 0.44, 0.65], [3.6, 0.2, 0.9, 4.4, 0.4, 0.4], [4.4, -0.5, 1.9, 4.9, 0.4, 0.8], [5.2, 0.1, 1.2, 3, 0.36, 0.5],
];
const HEADS: ReadonlyArray<number> = [3, 7, 10];
const WATER: ReadonlyArray<readonly [number, number, number]> = [[-6.4, 0.9, 4.2], [-1.4, 1.35, 5.2], [3, 0.8, 3.6], [-4, 1.8, 3], [1.6, 1.95, 2.6]];
export const REED_BOX = { x: -7.2, y: -8.2, w: 14.4, h: 10.4 } as const;
const along = ([x, y, lean, tall]: Blade, t: number): { x: number; y: number } => ({ x: x + lean * (0.25 * t + 0.75 * t * t), y: y - tall * t * (1.12 - 0.12 * t) });

/** The brush: wet ground, then each blade as a run of soft dabs, from the back ones to the front. */
export function paintReeds(canvas: Canvas, look: PaintLook, n: Noise, at: { readonly x: number; readonly y: number; readonly k: number; readonly seed: number }): void {
  const { x, y, k, seed } = at, { w: W, h: H, scale: s } = canvas.raster;
  const dab = (cx: number, cy: number, rx: number, ry: number, c: Rgb, share: number): void => {
    const X = (x + cx * k) * s, Y = (y + cy * k) * s, rX = Math.max(0.62, rx * k * s), rY = Math.max(0.62, ry * k * s);
    for (let py = Math.max(0, Math.floor(Y - rY - 1)); py <= Math.min(H - 1, Math.ceil(Y + rY + 1)); py++) for (let px = Math.max(0, Math.floor(X - rX - 1)); px <= Math.min(W - 1, Math.ceil(X + rX + 1)); px++) {
      const u = (px + 0.5 - X) / rX, v = (py + 0.5 - Y) / rY, d = Math.sqrt(u * u + v * v), cov = clamp01((1 - d) * Math.min(rX, rY) + 0.5);
      if (cov > 0) canvas.lay(px + py * W, c, cov * share);
    }
  };
  const wet = mixRgb(look.river, look.wood.under, 0.35), glint = mixRgb(look.riverLit, look.river, 0.3), dark = mixRgb(look.wood.under, [38, 52, 26], 0.5), green = mixRgb(look.wood.round.mid, [112, 122, 62], 0.6), straw = mixRgb(look.wood.round.lit, [196, 182, 112], 0.7), head = mixRgb([92, 60, 36], look.rock.shade, 0.15);
  for (let i = 0; i < 26; i++) { const a = n(i * 1.7 + seed, 3.3) * 1.5, b = n(i * 2.3, seed + 9.1) * 1.5; dab(a * 5.4, 0.7 + b * 1.1, 1.9, 0.62, wet, 0.3); }
  for (const [wx, wy, l] of WATER) dab(wx + l / 2, wy - 0.2, l / 2, 0.16, glint, 0.45);
  BLADES.forEach((b, i) => {
    const steps = Math.max(5, Math.ceil(b[3] * k * s * 1.3));
    for (const pass of [0, 1] as const) for (let j = 0; j <= steps; j++) {
      const t = j / steps, q = along(b, t), wide = b[4] * (1 - 0.82 * t);
      if (pass === 0) dab(q.x + 0.2, q.y + 0.12, wide * 0.7, wide * 0.7, dark, 0.24);
      else dab(q.x, q.y, wide * 0.52, wide * 0.52, mixRgb(mixRgb(dark, green, clamp01(0.45 + t * 1.6)), straw, clamp01((t - 0.18) * 1.5) * (0.35 + 0.65 * b[5])), 0.86);
    }
    if (HEADS.includes(i)) { const tip = along(b, 0.98); for (let j = 0; j < 4; j++) dab(tip.x + b[2] * 0.03 * j, tip.y - 0.1 - j * 0.34, 0.3, 0.34, j > 2 ? mixRgb(head, straw, 0.35) : head, 0.85); }
  });
}

const f = (v: number): string => (Math.round(v * 100) / 100).toString();
/** The pen: each blade one stroke of ink with a thread of wash beside it, and the water three or four level strokes. */
export function penReeds(nib: Nib, growth: number, id = "tm-reeds"): SvgNode {
  const w = (0.34 * nib.line) / Math.pow(growth, 0.6), leaf = nib.wash.leaf!, coloured = leaf[0] !== nib.paper;
  const curve = (b: Blade): string => { const a = along(b, 0), m = along(b, 0.55), e = along(b, 1); return `M${f(a.x)} ${f(a.y)}Q${f(2 * m.x - (a.x + e.x) / 2)} ${f(2 * m.y - (a.y + e.y) / 2)} ${f(e.x)} ${f(e.y)}`; };
  const heads = HEADS.map((i) => { const b = BLADES[i]!, t = along(b, 1), lean = b[2] * 0.12; return `M${f(t.x - 0.32)} ${f(t.y + 0.3)}Q${f(t.x - 0.42 + lean)} ${f(t.y - 1)} ${f(t.x + lean)} ${f(t.y - 1.35)}Q${f(t.x + 0.42 + lean)} ${f(t.y - 1)} ${f(t.x + 0.32)} ${f(t.y + 0.3)}Z`; }).join("");
  const water = WATER.map(([x, y, l]) => `M${f(x)} ${f(y)}h${f(l)}`).join("");
  return el("g", { id }, [
    ...(coloured ? [el("path", { d: `M-6.6 0.7Q-3 -1.1 1 -0.9Q5.6 -0.8 6.6 0.6Q4 2.4 -0.6 2.3Q-5 2.2 -6.6 0.7Z`, fill: nib.wash.water![0], "fill-opacity": 0.55 }), el("path", { d: BLADES.map(curve).join(""), fill: "none", stroke: "#d6d59c", "stroke-width": f(w * 3.1), "stroke-linecap": "round", "stroke-opacity": 0.85 })] : []),
    el("path", { d: water, fill: "none", stroke: nib.ink, "stroke-width": f(w * 0.75), "stroke-linecap": "round", "stroke-opacity": 0.8 }),
    el("path", { d: BLADES.map(curve).join(""), fill: "none", stroke: nib.ink, "stroke-width": f(w), "stroke-linecap": "round" }),
    el("path", { d: heads, fill: coloured ? "#8f6a45" : nib.ink, stroke: nib.ink, "stroke-width": f(w * 0.6) }),
  ]);
}
