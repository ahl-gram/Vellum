import { clamp01, mixRgb, type Rgb } from "./arithmetic.ts";
import { castShadow, type Canvas } from "./canvas.ts";
import type { Crown, PaintLook } from "./look.ts";
import type { Noise } from "./noise.ts";
import type { Tree } from "./seat.ts";

type Leaf = { readonly cov: number; readonly k: number };

export const rampTone = (crown: Crown, k: number, tone: number): Rgb => {
  const t = clamp01(k + tone);
  return t > 0.5 ? mixRgb(crown.mid, crown.lit, t * 2 - 1) : mixRgb(crown.dark, crown.mid, t * 2);
};

const pineLeaf = (u: number, v: number, rad: number, s: number): Leaf | null => {
  if (v < 0 || v > 1) return null;
  const tier = v * 3.2;
  const saw = tier - Math.floor(tier);
  const half = (1 - v) * 0.92 + 0.16 * (1 - saw) * (1 - v);
  const d = (half - Math.abs(u)) * rad * s;
  return { cov: clamp01(d + 0.5), k: 0.56 - u * 0.62 + 0.18 * v - 0.2 * saw };
};

const roundLeaf = (n: Noise, u: number, v: number, seed: number, rad: number, s: number): Leaf => {
  const wob = 1 + 0.2 * n(u * 1.6 + seed, v * 1.6 + seed);
  const d2 = Math.sqrt(u * u + v * v);
  return {
    cov: clamp01((wob - d2) * rad * s * 0.9 + 0.5),
    k: 0.52 - 0.36 * u - 0.46 * v + 0.2 * n(u * 2.4 + seed, v * 2.4),
  };
};

export const drawTree = (canvas: Canvas, look: PaintLook, n: Noise, tree: Tree): void => {
  const { w, h, scale: s } = canvas.raster;
  const { x, y, r: rad, form, tone, seed } = tree;
  castShadow(canvas, { x: x + rad * 0.55, y: y + rad * 0.1, rx: rad * 1.35, ry: rad * 0.75 }, look.wood.under, 0.62);
  const crown = look.wood[form];
  const up = form === "pine" ? 2.5 : 1.75;
  const x0 = Math.max(0, Math.floor((x - rad * 1.2) * s)),
    x1 = Math.min(w - 1, Math.ceil((x + rad * 1.2) * s));
  const y0 = Math.max(0, Math.floor((y - rad * up - 1) * s)),
    y1 = Math.min(h - 1, Math.ceil((y + rad * 0.2) * s));
  for (let py = y0; py <= y1; py++) {
    for (let px = x0; px <= x1; px++) {
      const u = (px / s - x) / rad;
      const leaf =
        form === "pine"
          ? pineLeaf(u, (y - py / s) / (rad * up), rad, s)
          : roundLeaf(n, u, (py / s - (y - rad * 0.82)) / (rad * 0.9), seed, rad, s);
      if (leaf === null || leaf.cov <= 0) continue;
      canvas.lay(px + py * w, rampTone(crown, leaf.k, tone), leaf.cov);
    }
  }
};
