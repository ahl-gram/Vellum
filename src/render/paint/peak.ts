import { smoothstep } from "../../core/math.ts";
import { clamp01, mixRgb, type Rgb } from "./arithmetic.ts";
import { castShadow, type Canvas } from "./canvas.ts";
import type { PaintLook } from "./look.ts";
import { fbm, ridged, type Noise } from "./noise.ts";
import type { Peak } from "./seat.ts";

type Row = {
  readonly py: number;
  readonly v: number;
  readonly t: number;
  readonly slope: number;
  readonly uL: number;
  readonly uR: number;
  readonly uS: number;
  readonly foot: number;
};

type Shape = { readonly fine: number; readonly folds: number };

const rowOf = (n: Noise, { x, y, hw, hh, seed, lean }: Peak, { fine }: Shape, s: number, py: number): Row => {
  const v = (y - py / s) / hh;
  const t = Math.max(0, 1 - v);
  const slope = 0.6 * t + 0.4 * t * t;
  const jag = 0.16 * t * (1.05 - t * 0.5);
  const uL = lean - slope * (1 + lean) + n(v * 5.3 * fine + seed, seed * 0.37) * jag;
  const uR = lean + slope * (1 - lean) + n(v * 4.7 * fine + seed * 1.7, seed * 0.91) * jag;
  const zig =
    n(v * 4.1 * Math.min(fine, 1.7) + seed * 2.3, 7.7) * 0.34 + n(v * 9.7 * fine + seed, 3.1) * 0.12 * (1 - 0.75 * t);
  const uS = lean + t * (0.2 + zig);
  const foot = smoothstep(-0.1, 0.24, v + 0.16 * n(x / hw + v + seed, v * 3));
  return { py, v, t, slope, uL, uR, uS, foot };
};

export const drawPeak = (canvas: Canvas, look: PaintLook, n: Noise, peak: Peak): void => {
  const { w, h, scale: s } = canvas.raster;
  const { x, y, hw, hh, seed, snow, lean } = peak;
  castShadow(canvas, { x: x + hw * 0.55, y: y - hh * 0.02, rx: hw * 1.15, ry: hh * 0.3 }, look.dusk, 0.5);
  const { rock, snow: ice } = look;
  const x0 = Math.max(0, Math.floor((x - hw * 1.25) * s)),
    x1 = Math.min(w - 1, Math.ceil((x + hw * 1.25) * s));
  const y0 = Math.max(0, Math.floor((y - hh - 2) * s)),
    y1 = Math.min(h - 1, Math.ceil((y + hh * 0.12) * s));
  const shape = { fine: Math.min(3, 1 + hw / 22), folds: hw < 16 ? 0 : Math.min(5, 1.6 + hw / 26) };
  const { fine, folds } = shape;
  const touch = (px: number, { py, v, t, slope, uL, uR, uS, foot }: Row): void => {
    const u = (px / s - x) / hw;
    const dl = (u - uL) * hw * s;
    const dr = (uR - u) * hw * s;
    const top = v > 1 ? 0 : 1;
    const edge = Math.min(dl, dr) * 0.86;
    const cov = clamp01(edge + 0.5) * top;
    if (cov <= 0) return;
    const west = u < uS;
    const f = west ? (uS - u) / Math.max(0.02, uS - uL) : (u - uS) / Math.max(0.02, uR - uS);
    const streak = ridged(n, f * 2.6 * fine + seed * 3.1 + (west ? 0 : 40), v * 1.9 + seed, 2);
    const grit = fbm(n, px / s / 2.6 + seed, py / s / 2.6, 2);
    const spur = smoothstep(0.62, 0.92, streak);
    let fold = 0;
    let tone = west
      ? 0.86 - 0.42 * spur - 0.16 * f + 0.1 * (1 - t)
      : 0.2 + 0.34 * spur * (1 - f * 0.5) + 0.07 * (1 - t);
    tone += grit * 0.13;
    if (folds > 0) {
      const a = (u - lean) / Math.max(0.04, slope);
      const q =
        a * folds * 1.15 + 0.62 * n(v * 2.1 + seed * 1.3, a * 1.7 + 4.4) + 0.16 * n(v * 8.3 + seed, a * 6) + 0.37;
      const cell = q - Math.floor(q);
      const depth =
        smoothstep(0.04, 0.42, 1 - v) *
        smoothstep(0.02, 0.2, f) *
        smoothstep(-0.55, 0.15, n(a * 2.3 + seed, v * 1.7 + 6));
      const lit = smoothstep(0.5, 0.42, cell) - 0.5;
      tone += depth * (west ? 0.36 * lit - 0.06 : 0.3 * lit + 0.02);
      fold = depth * smoothstep(0.075, 0.0, Math.abs(cell - 0.46)) * (0.25 + 0.65 * smoothstep(-0.2, 0.4, grit));
    }
    const ridge = Math.abs(u - uS) * hw;
    if (west) tone += 0.16 * smoothstep(2.4, 0.2, ridge);
    tone = clamp01(tone);
    let colour: Rgb =
      tone > 0.5 ? mixRgb(rock.mid, rock.lit, (tone - 0.5) * 2) : mixRgb(rock.shade, rock.mid, tone * 2);
    if (snow < 1) {
      const reach =
        v -
        snow -
        0.22 * n(u * 3.6 * fine + seed, v * 2.2 + 9) -
        0.1 * n(u * 9.5 * fine + seed, v * 3 + 4) +
        0.1 * (spur - 0.4);
      const cover = smoothstep(-0.03, 0.05, reach);
      if (cover > 0) {
        const k =
          folds > 0 ? clamp01((tone - 0.5) * 1.5 + (west ? 0.62 : 0.42)) : west ? 1 - 0.42 * spur : 0.1 + 0.3 * spur;
        colour = mixRgb(colour, mixRgb(ice.shade, ice.lit, k), cover);
      }
    }
    const line = smoothstep(1.5 * s, 0.2, edge) * (west ? 0.5 : 0.8) * (0.3 + 0.7 * clamp01(v * 1.4));
    const crest = west ? 0 : smoothstep(1.1, 0.1, ridge) * 0.45 * clamp01(v * 1.5);
    const ink = Math.max(line, crest, fold * 0.55);
    canvas.lay(px + py * w, mixRgb(colour, rock.ink, ink), cov * foot);
  };
  for (let py = y0; py <= y1; py++) {
    const row = rowOf(n, peak, shape, s, py);
    for (let px = x0; px <= x1; px++) touch(px, row);
  }
};
