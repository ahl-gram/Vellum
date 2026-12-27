// Issue #1611 spike. The planes the painter reads: the coast's own mask, the true distance to it, and the world's fields brought up to pixels.
import type { Field } from "../../../src/core/grid.ts";

export type Plane = { readonly w: number; readonly h: number; readonly data: Float32Array };
type Pt = readonly [number, number];

/** Even-odd coverage in [0, 1] of closed rings, four sub-scanlines to a pixel, exact across. */
export function coverage(rings: ReadonlyArray<ReadonlyArray<Pt>>, w: number, h: number, scale: number): Plane {
  const SUB = 4;
  const data = new Float32Array(w * h);
  const crossings: number[][] = Array.from({ length: h * SUB }, () => []);
  for (const ring of rings) {
    for (let i = 0; i < ring.length; i++) {
      const [ax, ay] = ring[i]!;
      const [bx, by] = ring[(i + 1) % ring.length]!;
      const x0 = ax * scale, y0 = ay * scale * SUB, x1 = bx * scale, y1 = by * scale * SUB;
      if (y0 === y1) continue;
      const lo = Math.min(y0, y1);
      const hi = Math.max(y0, y1);
      const from = Math.max(0, Math.ceil(lo - 0.5));
      const to = Math.min(h * SUB - 1, Math.ceil(hi - 0.5) - 1);
      for (let s = from; s <= to; s++) crossings[s]!.push(x0 + ((s + 0.5 - y0) / (y1 - y0)) * (x1 - x0));
    }
  }
  for (let s = 0; s < h * SUB; s++) {
    const xs = crossings[s]!.sort((a, b) => a - b);
    const row = Math.floor(s / SUB) * w;
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const a = Math.max(0, xs[i]!);
      const b = Math.min(w, xs[i + 1]!);
      if (b <= a) continue;
      const pa = Math.floor(a);
      const pb = Math.min(w - 1, Math.floor(b));
      if (pa === pb) data[row + pa]! += (b - a) / SUB;
      else {
        data[row + pa]! += (pa + 1 - a) / SUB;
        for (let x = pa + 1; x < pb; x++) data[row + x]! += 1 / SUB;
        data[row + pb]! += (b - pb) / SUB;
      }
    }
  }
  return { w, h, data };
}

const FAR = 1e12;

function transform1d(f: Float64Array, n: number, d: Float64Array, v: Int32Array, z: Float64Array): void {
  let k = 0;
  v[0] = 0;
  z[0] = -FAR;
  z[1] = FAR;
  for (let q = 1; q < n; q++) {
    let s = (f[q]! + q * q - (f[v[k]!]! + v[k]! * v[k]!)) / (2 * q - 2 * v[k]!);
    while (s <= z[k]!) {
      k--;
      s = (f[q]! + q * q - (f[v[k]!]! + v[k]! * v[k]!)) / (2 * q - 2 * v[k]!);
    }
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = FAR;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1]! < q) k++;
    const p = v[k]!;
    d[q] = (q - p) * (q - p) + f[p]!;
  }
}

/** Distance in pixels from every pixel to the nearest one the predicate holds (Felzenszwalb and Huttenlocher, exact arithmetic). */
export function distanceTo(w: number, h: number, inside: (i: number) => boolean): Float32Array {
  const n = Math.max(w, h);
  const f = new Float64Array(n);
  const d = new Float64Array(n);
  const v = new Int32Array(n + 1);
  const z = new Float64Array(n + 2);
  const g = new Float64Array(w * h);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = inside(x + y * w) ? 0 : FAR / 4;
    transform1d(f, h, d, v, z);
    for (let y = 0; y < h; y++) g[x + y * w] = d[y]!;
  }
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = g[x + y * w]!;
    transform1d(f, w, d, v, z);
    for (let x = 0; x < w; x++) out[x + y * w] = Math.sqrt(d[x]!);
  }
  return out;
}

/** Signed distance to the drawn coast in chart px, positive at sea. */
export function signedCoast(land: Plane, scale: number): Float32Array {
  const { w, h, data } = land;
  const toLand = distanceTo(w, h, (i) => data[i]! > 0.5);
  const toSea = distanceTo(w, h, (i) => data[i]! <= 0.5);
  const out = new Float32Array(w * h);
  for (let i = 0; i < out.length; i++) {
    const c = data[i]!;
    out[i] = (c > 0.5 ? -(toSea[i]! - 1 + c - 0.5) : toLand[i]! - 0.5 - c) / scale;
  }
  return out;
}

type Weights = { readonly at: Int32Array; readonly w: Float64Array };

function splineWeights(n: number, cells: number, toCell: (p: number) => number): Weights {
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
}

export type Upsampler = (values: ArrayLike<number>) => Float32Array;

/** A cubic B-spline from grid cells to pixels: smooth to the second derivative, so a slope shades without the cell grid showing. */
export function upsampler(field: Pick<Field, "w" | "h">, w: number, h: number, toCellX: (px: number) => number, toCellY: (py: number) => number): Upsampler {
  const wx = splineWeights(w, field.w, toCellX);
  const wy = splineWeights(h, field.h, toCellY);
  return (values) => {
    const rows = new Float64Array(w * field.h);
    for (let y = 0; y < field.h; y++) {
      const base = y * field.w;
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
      const a = wy.at[q]! * w, b = wy.at[q + 1]! * w, c = wy.at[q + 2]! * w, d = wy.at[q + 3]! * w;
      const wa = wy.w[q]!, wb = wy.w[q + 1]!, wc = wy.w[q + 2]!, wd = wy.w[q + 3]!;
      for (let x = 0; x < w; x++) out[x + y * w] = rows[a + x]! * wa + rows[b + x]! * wb + rows[c + x]! * wc + rows[d + x]! * wd;
    }
    return out;
  };
}

export function blurGrid(values: ArrayLike<number>, w: number, h: number, passes: number): Float64Array {
  let cur = Float64Array.from(values);
  for (let p = 0; p < passes; p++) {
    const next = new Float64Array(cur.length);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sum = 0;
        let n = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            const k = (2 - Math.abs(dx)) * (2 - Math.abs(dy));
            sum += cur[nx + ny * w]! * k;
            n += k;
          }
        }
        next[x + y * w] = sum / n;
      }
    }
    cur = next;
  }
  return cur;
}
