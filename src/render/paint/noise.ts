import { fmix32 } from "../../core/rng.ts";

export type Noise = (x: number, y: number) => number;
export type Noises = { readonly a: Noise; readonly b: Noise; readonly c: Noise };

const C1 = 0.9238795325112867;
const S1 = 0.3826834323650898;
const D = 0.7071067811865476;
const DIRS: ReadonlyArray<readonly [number, number]> = [
  [1, 0],
  [C1, S1],
  [D, D],
  [S1, C1],
  [0, 1],
  [-S1, C1],
  [-D, D],
  [-C1, S1],
  [-1, 0],
  [-C1, -S1],
  [-D, -D],
  [-S1, -C1],
  [0, -1],
  [S1, -C1],
  [D, -D],
  [C1, -S1],
];
const GX = Float64Array.from(DIRS, (d) => d[0]);
const GY = Float64Array.from(DIRS, (d) => d[1]);

export const makeNoise = (seed: number): Noise => {
  const table = new Uint8Array(65536);
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 256; x++)
      table[x + (y << 8)] = fmix32((seed ^ Math.imul(x, 0x27d4eb2f) ^ Math.imul(y, 0x9e3779b1)) >>> 0) & 15;
  return (x, y) => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const x0 = ix & 255;
    const x1 = (ix + 1) & 255;
    const y0 = (iy & 255) << 8;
    const y1 = ((iy + 1) & 255) << 8;
    const a = table[x0 + y0]!;
    const b = table[x1 + y0]!;
    const c = table[x0 + y1]!;
    const d = table[x1 + y1]!;
    const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
    const v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
    const n0 = GX[a]! * fx + GY[a]! * fy;
    const n1 = GX[b]! * (fx - 1) + GY[b]! * fy;
    const n2 = GX[c]! * fx + GY[c]! * (fy - 1);
    const n3 = GX[d]! * (fx - 1) + GY[d]! * (fy - 1);
    const top = n0 + (n1 - n0) * u;
    const bot = n2 + (n3 - n2) * u;
    return (top + (bot - top) * v) * 1.5;
  };
};

export const noisesFor = (seed: number): Noises => ({
  a: makeNoise((seed ^ 0x51ed270b) >>> 0),
  b: makeNoise((seed ^ 0x2f6e2b1d) >>> 0),
  c: makeNoise((seed ^ 0x9d2c5681) >>> 0),
});

export const fbm = (n: Noise, x: number, y: number, octaves: number): number => {
  let sum = 0;
  let amp = 1;
  let norm = 0;
  let f = 1;
  for (let o = 0; o < octaves; o++) {
    sum += amp * n(x * f + o * 37.17, y * f + o * 71.93);
    norm += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return sum / norm;
};

export const ridged = (n: Noise, x: number, y: number, octaves: number): number => {
  let sum = 0;
  let amp = 1;
  let norm = 0;
  let f = 1;
  for (let o = 0; o < octaves; o++) {
    const r = 1 - Math.min(1, Math.abs(n(x * f + o * 19.7, y * f + o * 53.1)) * 1.4);
    sum += amp * r * r;
    norm += amp;
    amp *= 0.5;
    f *= 2.1;
  }
  return sum / norm;
};
