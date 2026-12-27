import type { Raster } from "./view.ts";

type Ring = ReadonlyArray<readonly [number, number]>;

const SUB = 4;

const crossingsOf = (rings: ReadonlyArray<Ring>, { h, scale }: Raster): number[][] => {
  const crossings: number[][] = Array.from({ length: h * SUB }, () => []);
  for (const ring of rings) {
    for (let i = 0; i < ring.length; i++) {
      const [ax, ay] = ring[i]!;
      const [bx, by] = ring[(i + 1) % ring.length]!;
      const x0 = ax * scale,
        y0 = ay * scale * SUB,
        x1 = bx * scale,
        y1 = by * scale * SUB;
      if (y0 === y1) continue;
      const lo = Math.min(y0, y1);
      const hi = Math.max(y0, y1);
      const from = Math.max(0, Math.ceil(lo - 0.5));
      const to = Math.min(h * SUB - 1, Math.ceil(hi - 0.5) - 1);
      for (let s = from; s <= to; s++) crossings[s]!.push(x0 + ((s + 0.5 - y0) / (y1 - y0)) * (x1 - x0));
    }
  }
  return crossings;
};

export const coverage = (rings: ReadonlyArray<Ring>, raster: Raster): Float32Array => {
  const { w, h } = raster;
  const data = new Float32Array(w * h);
  const span = (row: number, a: number, b: number): void => {
    const pa = Math.floor(a);
    const pb = Math.min(w - 1, Math.floor(b));
    if (pa === pb) {
      data[row + pa]! += (b - a) / SUB;
      return;
    }
    data[row + pa]! += (pa + 1 - a) / SUB;
    for (let x = pa + 1; x < pb; x++) data[row + x]! += 1 / SUB;
    data[row + pb]! += (b - pb) / SUB;
  };
  const crossings = crossingsOf(rings, raster);
  for (let s = 0; s < h * SUB; s++) {
    const xs = crossings[s]!.sort((a, b) => a - b);
    const row = Math.floor(s / SUB) * w;
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const a = Math.max(0, xs[i]!);
      const b = Math.min(w, xs[i + 1]!);
      if (b > a) span(row, a, b);
    }
  }
  return data;
};

const FAR = 1e12;

const lineTransform = (n: number) => {
  const f = new Float64Array(n);
  const d = new Float64Array(n);
  const v = new Int32Array(n + 1);
  const z = new Float64Array(n + 2);
  const run = (count: number): void => {
    let k = 0;
    v[0] = 0;
    z[0] = -FAR;
    z[1] = FAR;
    for (let q = 1; q < count; q++) {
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
    for (let q = 0; q < count; q++) {
      while (z[k + 1]! < q) k++;
      const p = v[k]!;
      d[q] = (q - p) * (q - p) + f[p]!;
    }
  };
  return { f, d, run };
};

const distanceTo = (w: number, h: number, inside: (i: number) => boolean): Float32Array => {
  const line = lineTransform(Math.max(w, h));
  const g = new Float64Array(w * h);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) line.f[y] = inside(x + y * w) ? 0 : FAR / 4;
    line.run(h);
    for (let y = 0; y < h; y++) g[x + y * w] = line.d[y]!;
  }
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) line.f[x] = g[x + y * w]!;
    line.run(w);
    for (let x = 0; x < w; x++) out[x + y * w] = Math.sqrt(line.d[x]!);
  }
  return out;
};

export const signedCoast = (cover: Float32Array, { w, h, scale }: Raster): Float32Array => {
  const toLand = distanceTo(w, h, (i) => cover[i]! > 0.5);
  const toSea = distanceTo(w, h, (i) => cover[i]! <= 0.5);
  const out = new Float32Array(w * h);
  for (let i = 0; i < out.length; i++) {
    const c = cover[i]!;
    out[i] = (c > 0.5 ? -(toSea[i]! - 1 + c - 0.5) : toLand[i]! - 0.5 - c) / scale;
  }
  return out;
};
