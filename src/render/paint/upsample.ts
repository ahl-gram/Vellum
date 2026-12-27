import type { PaintReading } from "./reading.ts";
import type { Raster } from "./view.ts";

export type Upsampler = (values: ArrayLike<number>) => Float32Array;

type Weights = { readonly at: Int32Array; readonly w: Float64Array };

const splineWeights = (n: number, cells: number, toCell: (p: number) => number): Weights => {
  const at = new Int32Array(n * 4);
  const w = new Float64Array(n * 4);
  for (let p = 0; p < n; p++) {
    const c = Math.min(cells - 1, Math.max(0, toCell(p)));
    const i = Math.floor(c);
    const t = c - i;
    const t2 = t * t;
    const t3 = t2 * t;
    const ws = [(1 - 3 * t + 3 * t2 - t3) / 6, (4 - 6 * t2 + 3 * t3) / 6, (1 + 3 * t + 3 * t2 - 3 * t3) / 6, t3 / 6];
    for (let k = 0; k < 4; k++) {
      at[p * 4 + k] = Math.min(cells - 1, Math.max(0, i - 1 + k));
      w[p * 4 + k] = ws[k]!;
    }
  }
  return { at, w };
};

export const upsampler = (
  { gridW, gridH, margin, cell }: PaintReading["sheet"],
  { w, h, scale }: Raster,
): Upsampler => {
  const wx = splineWeights(w, gridW, (px) => ((px + 0.5) / scale - margin) / cell);
  const wy = splineWeights(h, gridH, (py) => ((py + 0.5) / scale - margin) / cell);
  return (values) => {
    const rows = new Float64Array(w * gridH);
    for (let y = 0; y < gridH; y++) {
      const base = y * gridW;
      for (let x = 0; x < w; x++) {
        const q = x * 4;
        rows[x + y * w] =
          values[base + wx.at[q]!]! * wx.w[q]! +
          values[base + wx.at[q + 1]!]! * wx.w[q + 1]! +
          values[base + wx.at[q + 2]!]! * wx.w[q + 2]! +
          values[base + wx.at[q + 3]!]! * wx.w[q + 3]!;
      }
    }
    const out = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      const q = y * 4;
      const a = wy.at[q]! * w,
        b = wy.at[q + 1]! * w,
        c = wy.at[q + 2]! * w,
        d = wy.at[q + 3]! * w;
      const wa = wy.w[q]!,
        wb = wy.w[q + 1]!,
        wc = wy.w[q + 2]!,
        wd = wy.w[q + 3]!;
      for (let x = 0; x < w; x++)
        out[x + y * w] = rows[a + x]! * wa + rows[b + x]! * wb + rows[c + x]! * wc + rows[d + x]! * wd;
    }
    return out;
  };
};

const blurred = (cur: Float64Array, w: number, h: number, x: number, y: number): number => {
  let sum = 0;
  let n = 0;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx,
        ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const k = (2 - Math.abs(dx)) * (2 - Math.abs(dy));
      sum += cur[nx + ny * w]! * k;
      n += k;
    }
  }
  return sum / n;
};

export const blurGrid = (values: ArrayLike<number>, w: number, h: number, passes: number): Float64Array => {
  let cur = Float64Array.from(values);
  for (let p = 0; p < passes; p++) {
    const next = new Float64Array(cur.length);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) next[x + y * w] = blurred(cur, w, h, x, y);
    cur = next;
  }
  return cur;
};
