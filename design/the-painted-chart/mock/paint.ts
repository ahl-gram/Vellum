// Issue #1611 spike. The painter: a world and a look in, an RGB raster out. Reads no clock, no entropy, no trig, no locale.
import { BIOMES } from "../../../src/climate/biomes.ts";
import { minMax } from "../../../src/core/grid.ts";
import { createRng } from "../../../src/core/rng.ts";
import { GLYPH_HILL_REL, GLYPH_MTN_REL, TREE_BIOMES } from "../../../src/render/layers/glyphs.ts";
import type { Box } from "../../../src/render/geometry.ts";
import type { Projection } from "../../../src/render/transform.ts";
import type { World } from "../../../src/world/types.ts";
import { clamp01, fbm, len, makeNoise, mix, quantize, ridged, smooth, type Rgb } from "./exact.ts";
import type { Ground, Look, Stops } from "./looks.ts";
import { blurGrid, coverage, signedCoast, upsampler } from "./plane.ts";
import { drawStamp, type Canvas, type Stamp } from "./stamps.ts";

export type Raster = { readonly w: number; readonly h: number; readonly rgb: Uint8Array };
export type PaintInput = {
  readonly world: World;
  readonly proj: Projection;
  readonly coast: ReadonlyArray<ReadonlyArray<readonly [number, number]>>;
  readonly look: Look;
  readonly scale: number;
  /** How much larger than the world sheet's a painted thing stands, for a close-up. */
  readonly zoom?: number;
  /** The names and marks the relief gives way to. */
  readonly keep?: ReadonlyArray<Box>;
  readonly towns?: ReadonlyArray<readonly [number, number]>;
  readonly rose?: { readonly x: number; readonly y: number; readonly r: number } | null;
  readonly timings?: Record<string, number>;
  /** Each realm's land and colour, for the limner's band along its border. */
  readonly realms?: { readonly labels: ArrayLike<number>; readonly colours: ReadonlyArray<Rgb> } | null;
  /** The cartouche and the scale bar, whose vellum is painted under them. */
  readonly panels?: ReadonlyArray<Box>;
  /** Hears the seats, so the arm of vectors alone stands the same trees in the same places. */
  readonly onStamps?: (stamps: ReadonlyArray<Stamp>) => void;
};

const Q = 1e6;

function ramp(stops: Stops, d: number, out: Float64Array): void {
  let i = 0;
  while (i < stops.length - 2 && d > stops[i + 1]![0]) i++;
  const [d0, a] = stops[i]!;
  const [d1, b] = stops[i + 1]!;
  const t = smooth(0, 1, (d - d0) / (d1 - d0)) * 0.5 + clamp01((d - d0) / (d1 - d0)) * 0.5;
  out[0] = mix(a[0], b[0], t);
  out[1] = mix(a[1], b[1], t);
  out[2] = mix(a[2], b[2], t);
}

/** Every sea cell takes the biome of the land nearest it, so no shore blends toward the sea's own entry. */
function shoreFilled(values: ArrayLike<number>, w: number, h: number, sea: number, passes = 8): Int16Array {
  let cur = Int16Array.from(values);
  for (let p = 0; p < passes; p++) {
    const next = Int16Array.from(cur);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (cur[x + y * w] !== sea) continue;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const b = cur[nx + ny * w]!;
          if (b !== sea) { next[x + y * w] = b; break; }
        }
      }
    }
    cur = next;
  }
  return cur;
}

type Tones = { readonly base: Float64Array[]; readonly deep: Float64Array[]; readonly lit: Float64Array[] };

function groundTones(biomes: Int16Array, w: number, h: number, ground: ReadonlyArray<Ground>, passes: number): Tones {
  const channel = (pick: (g: Ground) => number): Float64Array => blurGrid(Float64Array.from(biomes, (b) => pick(ground[b]!)), w, h, passes);
  const three = (of: (g: Ground) => Rgb): Float64Array[] => [0, 1, 2].map((k) => channel((g) => of(g)[k]!));
  return { base: three((g) => g.base), deep: three((g) => g.deep), lit: three((g) => g.lit) };
}

type WPt = readonly [number, number, number];
function smoothed(pts: ReadonlyArray<WPt>, times: number): ReadonlyArray<WPt> {
  let cur = pts;
  for (let i = 0; i < times && cur.length >= 3; i++) {
    const next: WPt[] = [cur[0]!];
    for (let j = 0; j < cur.length - 1; j++) {
      const p = cur[j]!, q = cur[j + 1]!;
      next.push([0.75 * p[0] + 0.25 * q[0], 0.75 * p[1] + 0.25 * q[1], 0.75 * p[2] + 0.25 * q[2]], [0.25 * p[0] + 0.75 * q[0], 0.25 * p[1] + 0.75 * q[1], 0.25 * p[2] + 0.75 * q[2]]);
    }
    next.push(cur[cur.length - 1]!);
    cur = next;
  }
  return cur;
}

/** Signed distance from each pixel to the nearest river's bank in chart px, negative in the water, far where none is near. */
function riverPlane(input: PaintInput, w: number, h: number, reach: number): Float32Array {
  const { world, proj, scale: s } = input;
  const out = new Float32Array(w * h).fill(999);
  const widthScale = (proj.scale / 4.3) * (1 + ((input.zoom ?? 1) - 1) * 0.3);
  for (const river of world.rivers) {
    const pts = smoothed(river.points.map((p) => [quantize(proj.px(p.x), 1000), quantize(proj.py(p.y), 1000), Math.min(7.2, Math.max(1.5, 0.9 + Math.sqrt(p.acc) * 0.085)) * widthScale] as const), 2);
    const taper = (i: number): number => 0.35 + 0.65 * smooth(0, Math.min(26, pts.length * 0.5) * (input.zoom ?? 1), i);
    for (let i = 0; i + 1 < pts.length; i++) {
      const [ax, ay] = pts[i]!;
      const [bx, by] = pts[i + 1]!;
      const aw = pts[i]![2] * taper(i), bw = pts[i + 1]![2] * taper(i + 1);
      const dx = bx - ax, dy = by - ay;
      const l2 = dx * dx + dy * dy;
      const pad = reach + Math.max(aw, bw);
      const x0 = Math.max(0, Math.floor((Math.min(ax, bx) - pad) * s)), x1 = Math.min(w - 1, Math.ceil((Math.max(ax, bx) + pad) * s));
      const y0 = Math.max(0, Math.floor((Math.min(ay, by) - pad) * s)), y1 = Math.min(h - 1, Math.ceil((Math.max(ay, by) + pad) * s));
      for (let py = y0; py <= y1; py++) {
        for (let px = x0; px <= x1; px++) {
          const qx = (px + 0.5) / s - ax, qy = (py + 0.5) / s - ay;
          const t = l2 === 0 ? 0 : clamp01((qx * dx + qy * dy) / l2);
          const d = len(qx - t * dx, qy - t * dy) - mix(aw, bw, t) / 2;
          const k = px + py * w;
          if (d < out[k]!) out[k] = d;
        }
      }
    }
  }
  return out;
}

type Band = { readonly plane: Float32Array; readonly colour: Rgb };
function realmBands(realms: NonNullable<PaintInput["realms"]>, w: number, h: number, up: (v: ArrayLike<number>) => Float32Array): Band[] {
  const filled = shoreFilled(Int16Array.from(realms.labels), w, h, -1, 14);
  return realms.colours.map((colour, r) => ({ colour, plane: up(blurGrid(Float64Array.from(filled, (v) => (v === r || v < 0 ? 1 : 0)), w, h, 7)) }));
}

/** The limner's coloured edge: strongest at the border, gone a few cells in, and brushed rather than ruled. */
function washBand(c: Canvas, band: Band, sdf: Float32Array, n: ReturnType<typeof makeNoise>): void {
  for (let py = 0; py < c.h; py++) {
    for (let px = 0; px < c.w; px++) {
      const i = px + py * c.w;
      const v = band.plane[i]!;
      if (v < 0.5 || v > 0.985 || sdf[i]! > -0.6) continue;
      const k = smooth(0.985, 0.55, v) * clamp01(0.46 + 0.24 * fbm(n, px / c.scale / 12, py / c.scale / 12, 3));
      const light = (c.r[i]! * 0.3 + c.g[i]! * 0.59 + c.b[i]! * 0.11) / 150 + 0.18;
      c.r[i] = mix(c.r[i]!, Math.min(255, band.colour[0] * light), k);
      c.g[i] = mix(c.g[i]!, Math.min(255, band.colour[1] * light), k);
      c.b[i] = mix(c.b[i]!, Math.min(255, band.colour[2] * light), k);
    }
  }
}

function inBoxes(boxes: ReadonlyArray<Box>, x: number, y: number, pad: number): boolean {
  for (const b of boxes) if (x > b.x - pad && x < b.x + b.w + pad && y > b.y - pad && y < b.y + b.h + pad) return true;
  return false;
}

const HALF_DIRS: ReadonlyArray<readonly [number, number]> = (() => {
  const a = 0.9238795325112867, b = 0.3826834323650898, d = 0.7071067811865476;
  const base: Array<readonly [number, number]> = [[1, 0], [a, b], [d, d], [b, a], [0, 1], [-b, a], [-d, d], [-a, b], [-1, 0], [-a, -b], [-d, -d], [-b, -a], [0, -1], [b, -a], [d, -d], [a, -b]];
  return base;
})();

export function paint(input: PaintInput): Raster {
  const { world, proj, look, scale: s } = input;
  const zoom = input.zoom ?? 1;
  const mark = (name: string, from: number): number => {
    const now = performance.now();
    if (input.timings) input.timings[name] = (input.timings[name] ?? 0) + now - from;
    return now;
  };
  let at = performance.now();
  const w = Math.round(proj.widthPx * s);
  const h = Math.round(proj.heightPx * s);
  const { w: gw, h: gh } = world.elev;
  const seed = world.recipe.seed;
  const noise = {
    a: makeNoise((seed ^ 0x51ed270b) >>> 0),
    b: makeNoise((seed ^ 0x2f6e2b1d) >>> 0),
    c: makeNoise((seed ^ 0x9d2c5681) >>> 0),
  };
  const land = coverage(input.coast.map((r) => r.map(([x, y]) => [quantize(x, 100), quantize(y, 100)] as const)), w, h, s);
  const sdf = signedCoast(land, s);
  at = mark("coast", at);

  const cellX = (px: number): number => ((px + 0.5) / s - proj.margin) / proj.scale;
  const cellY = (py: number): number => ((py + 0.5) / s - proj.margin) / proj.scale;
  const up = upsampler(world.elev, w, h, cellX, cellY);
  const { min, max } = minMax(world.elev);
  const span = max - world.seaLevel;
  const relGrid = Float64Array.from(world.elev.data, (e) => quantize(e > world.seaLevel ? (e - world.seaLevel) / span : (e - world.seaLevel) / (world.seaLevel - min), Q));
  const rel = up(relGrid);
  const temp = up(Float64Array.from(world.climate.temperature.data, (v) => quantize(v, Q)));
  const biomes = shoreFilled(world.biomes, gw, gh, BIOMES.ocean);
  const wood = up(blurGrid(Float64Array.from(biomes, (b) => (TREE_BIOMES.has(b) ? 1 : 0)), gw, gh, 1));
  const dune = up(blurGrid(Float64Array.from(biomes, (b) => (b === BIOMES.desert ? 1 : 0)), gw, gh, 1));
  const tones = groundTones(biomes, gw, gh, look.ground, 2);
  const river = riverPlane(input, w, h, 12 * zoom);
  const realm = input.realms ? realmBands(input.realms, gw, gh, up) : [];
  at = mark("fields", at);

  const r = new Float32Array(w * h), g = new Float32Array(w * h), b = new Float32Array(w * h);
  const canvas: Canvas = { w, h, scale: s, r, g, b };
  const reach = new Float32Array(w * h);
  const z = 1 / zoom;
  for (let py = 0; py < h; py++) {
    const y = (py + 0.5) / s;
    for (let px = 0; px < w; px++) {
      const x = (px + 0.5) / s;
      const i = px + py * w;
      if (land.data[i]! <= 0.001) continue;
      const e = Math.max(0, rel[i]!);
      const rough = smooth(0.2, 0.6, e);
      reach[i] = e * 120 + rough * (ridged(noise.a, (x * z) / 38, (y * z) / 38, 3) * 17 + ridged(noise.b, (x * z) / 13, (y * z) / 13, 2) * (zoom > 1 ? 2.4 : 5)) * zoom + fbm(noise.c, (x * z) / 30, (y * z) / 30, 3) * 3.4 * zoom;
    }
  }
  at = mark("relief", at);

  const sea = new Float64Array(3);
  const root = Math.sqrt(zoom);
  for (let py = 0; py < h; py++) {
    const y = (py + 0.5) / s;
    for (let px = 0; px < w; px++) {
      const x = (px + 0.5) / s;
      const i = px + py * w;
      const d = sdf[i]!;
      const cov = land.data[i]!;
      let cr = 0, cg = 0, cb = 0;
      if (cov < 1) {
        const off = Math.max(0, d);
        const cloud = fbm(noise.a, x / 105, y / 105, 4);
        const swell = fbm(noise.b, x / 26, y / 26, 3);
        const deep = Math.max(0, -rel[i]!);
        const wd = Math.max(0, off * (1 + look.seaWarp * cloud) + 8 * swell * smooth(1, 22, off)) * z * (0.82 + 0.5 * deep);
        ramp(look.sea, wd, sea);
        const brush = noise.c((x + y * 0.35) / 34, (y - x * 0.35) / 5.5) * 0.35 + noise.b((x - y * 0.2) / 17, (y + x * 0.2) / 3.1) * 0.22;
        const m = 1 + look.seaMottle * (0.75 * cloud + 0.5 * swell + 0.42 * brush * smooth(3, 40, off));
        cr = sea[0]! * m; cg = sea[1]! * m; cb = sea[2]! * m;
        const surf = (centre: number, wide: number, k: number): number => k * smooth(wide, 0, Math.abs(off - centre - 2.2 * swell)) * smooth(-0.25, 0.35, fbm(noise.c, x / 13, y / 13, 2) + 0.05);
        const foam = look.foamAlpha * Math.min(1, smooth(2.6, 0.4, off) * 0.9 + surf(6.4, 1.1, 0.55) + surf(12.5, 1.1, 0.32));
        cr = mix(cr, look.foam[0], foam); cg = mix(cg, look.foam[1], foam); cb = mix(cb, look.foam[2], foam);
      }
      if (cov > 0) {
        const wx = 5.5 * fbm(noise.b, x / 34, y / 34, 3) + 2.4 * noise.a(x / 7.5, y / 7.5);
        const wy = 5.5 * fbm(noise.b, x / 34 + 41, y / 34 + 17, 3) + 2.4 * noise.a(x / 7.5 + 23, y / 7.5 + 61);
        const gx = Math.min(gw - 1.001, Math.max(0, (x + wx * 1.7 * zoom - proj.margin) / proj.scale));
        const gy = Math.min(gh - 1.001, Math.max(0, (y + wy * 1.7 * zoom - proj.margin) / proj.scale));
        const ix = Math.floor(gx), iy = Math.floor(gy);
        const fx = gx - ix, fy = gy - iy;
        const c00 = ix + iy * gw, c10 = c00 + 1, c01 = c00 + gw, c11 = c01 + 1;
        const w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
        const sample = (grid: Float64Array): number => grid[c00]! * w00 + grid[c10]! * w10 + grid[c01]! * w01 + grid[c11]! * w11;
        const broad = fbm(noise.a, x / 58 + 11, y / 58 + 5, 3);
        const mid = fbm(noise.c, x / 17, y / 17, 3);
        const small = noise.b(x / 4.6, y / 4.6) * 0.6 + noise.c(x / 2.1, y / 2.1) * 0.4;
        const m = look.mottle * (0.62 * broad + 0.55 * mid + 0.34 * small);
        const kd = clamp01(-m * 1.45 + 0.1), kl = clamp01(m * 1.45 - 0.05);
        const pick = (k: number): number => {
          const base = sample(tones.base[k]!);
          return base + (sample(tones.deep[k]!) - base) * kd + (sample(tones.lit[k]!) - base) * kl;
        };
        let lr = pick(0), lg = pick(1), lb = pick(2);

        const sandy = dune[i]!;
        if (sandy > 0.05) {
          const wave = noise.a((x + y * 0.5) / 21 + mid, (y - x * 0.25) / 4.4 + mid * 2);
          const k = 0.16 * wave * smooth(0.1, 0.8, sandy);
          lr *= 1 + k; lg *= 1 + k; lb *= 1 + k * 1.1;
        }
        const bankside = smooth(11 * zoom, 0.5, river[i]!) * 0.42;
        if (bankside > 0) {
          const under = look.wood.round.mid;
          lr = mix(lr, under[0], bankside); lg = mix(lg, under[1], bankside); lb = mix(lb, under[2], bankside);
        }
        const shade = smooth(0.32, 0.78, wood[i]! + 0.22 * mid) * 0.62;
        lr = mix(lr, look.wood.under[0], shade); lg = mix(lg, look.wood.under[1], shade); lb = mix(lb, look.wood.under[2], shade);

        const right = px + 1 < w && land.data[i + 1]! > 0.001 ? reach[i + 1]! : reach[i]!;
        const left = px > 0 && land.data[i - 1]! > 0.001 ? reach[i - 1]! : reach[i]!;
        const down = py + 1 < h && land.data[i + w]! > 0.001 ? reach[i + w]! : reach[i]!;
        const above = py > 0 && land.data[i - w]! > 0.001 ? reach[i - w]! : reach[i]!;
        const hx = ((right - left) * s) / 2, hy = ((down - above) * s) / 2;
        const lean = (0.6 * hx + 0.62 * hy + 0.5) / Math.sqrt(hx * hx + hy * hy + 1) / 0.5 - 1;
        if (lean > 0) {
          const k = Math.min(0.9, lean) * look.sunK;
          const pale = smooth(0.24, 0.1, temp[i]!);
          lr = mix(lr, mix(look.sun[0], look.snow.lit[0], pale), k); lg = mix(lg, mix(look.sun[1], look.snow.lit[1], pale), k); lb = mix(lb, mix(look.sun[2], look.snow.lit[2], pale), k);
        } else {
          const k = Math.min(1, -lean) * look.duskK;
          lr = mix(lr, look.dusk[0], k); lg = mix(lg, look.dusk[1], k); lb = mix(lb, look.dusk[2], k);
        }

        const inland = Math.max(0, -d);
        const cold = smooth(0.34, 0.18, temp[i]!);
        const rim = smooth(4.6 + 2.6 * mid, 0.3, inland) * 0.85;
        lr = mix(lr, mix(look.sand[0], look.sandCold[0], cold), rim);
        lg = mix(lg, mix(look.sand[1], look.sandCold[1], cold), rim);
        lb = mix(lb, mix(look.sand[2], look.sandCold[2], cold), rim);

        const edge = river[i]!;
        if (edge < 1.7) {
          const bank = smooth(1.6, 0.3, edge) * 0.62;
          lr = mix(lr, look.bank[0], bank); lg = mix(lg, look.bank[1], bank); lb = mix(lb, look.bank[2], bank);
          const water = clamp01(0.5 - edge * s);
          const glint = clamp01(clamp01(-edge * (0.62 / root)) * 0.62 + 0.3 * smooth(0.1, 0.6, noise.a((x + y) / (9 * root), (y - x) / (2.6 * root))) + 0.14 * mid);
          lr = mix(lr, mix(look.river[0], look.riverLit[0], glint), water);
          lg = mix(lg, mix(look.river[1], look.riverLit[1], glint), water);
          lb = mix(lb, mix(look.river[2], look.riverLit[2], glint), water);
        }
        cr = mix(cr, lr, cov); cg = mix(cg, lg, cov); cb = mix(cb, lb, cov);
      }
      r[i] = cr; g[i] = cg; b[i] = cb;
    }
  }
  at = mark("ground", at);

  if (input.rose) wearRose(canvas, look, input.rose, sdf, noise.c, proj);
  at = mark("rose", at);
  const stamps = seatStamps(input, { rel, temp, wood, sdf, river, w, h, biomes, canvas });
  at = mark("seats", at);
  input.onStamps?.(stamps);
  for (const p of stamps) drawStamp(canvas, look, noise.a, p);
  at = mark("stamps", at);

  for (const band of realm) washBand(canvas, band, sdf, noise.c);
  const rgb = finish(canvas, input, sdf, noise);
  mark("finish", at);
  return { w, h, rgb };
}

function wearRose(c: Canvas, look: Look, rose: { x: number; y: number; r: number }, sdf: Float32Array, n: ReturnType<typeof makeNoise>, proj: Projection): void {
  const s = c.scale;
  const { x: cx, y: cy, r: R } = rose;
  const m = proj.margin;
  for (let py = 0; py < c.h; py++) {
    const y = (py + 0.5) / s;
    if (y < m || y > proj.heightPx - m) continue;
    for (let px = 0; px < c.w; px++) {
      const x = (px + 0.5) / s;
      if (x < m || x > proj.widthPx - m) continue;
      const i = px + py * c.w;
      const d = sdf[i]!;
      if (d <= 0) continue;
      const dx = x - cx, dy = y - cy;
      const q = len(dx, dy);
      let k = 0;
      let bright = 0;
      if (q <= R * 1.06) {
        for (let j = 0; j < 16; j++) {
          const [ux, uy] = HALF_DIRS[j]!;
          const along = dx * ux + dy * uy;
          if (along <= 0) continue;
          const reach = j % 4 === 0 ? R : j % 2 === 0 ? R * 0.74 : R * 0.5;
          const wide = j % 4 === 0 ? R * 0.105 : j % 2 === 0 ? R * 0.085 : R * 0.05;
          const across = dx * -uy + dy * ux;
          const half = along < wide * 1.2 ? along * 0.83 : wide * (1 - (along - wide * 1.2) / (reach - wide * 1.2));
          const inside = clamp01((half - Math.abs(across)) * s + 0.5) * (along <= reach ? 1 : 0);
          if (inside <= 0) continue;
          if (across > 0) k = Math.max(k, inside);
          else { k = Math.max(k, inside * 0.42); bright = Math.max(bright, inside * 0.3); }
          const edge = clamp01(1.2 - Math.abs(half - Math.abs(across)) * s);
          k = Math.max(k, edge * inside);
        }
        const ring = (at: number, wide: number, a: number): void => { k = Math.max(k, a * clamp01((wide - Math.abs(q - at)) * s + 0.5)); };
        ring(R * 0.63, 0.7, 0.8);
        ring(R * 0.59, 0.4, 0.6);
        ring(R * 0.3, 0.5, 0.6);
        ring(R * 0.86, 0.45, 0.5);
      }
      for (let j = 0; j < 8; j++) {
        const [ux, uy] = HALF_DIRS[j]!;
        const across = Math.abs(dx * -uy + dy * ux);
        if (q > R * 0.3 && across < 1.1) k = Math.max(k, (j % 4 === 0 ? 0.42 : 0.26) * clamp01((0.55 - across) * s + 0.5) * smooth(900, 60, q));
      }
      if (k <= 0) continue;
      const worn = 0.5 + 0.5 * smooth(-0.55, 0.35, fbm(n, x / 19, y / 19, 3));
      const a = k * worn * look.roseK * smooth(0, 9, d);
      c.r[i] = mix(c.r[i]!, look.rose[0], a);
      c.g[i] = mix(c.g[i]!, look.rose[1], a);
      c.b[i] = mix(c.b[i]!, look.rose[2], a);
      if (bright > 0) {
        const f = bright * worn * look.roseK * 0.22;
        c.r[i] = mix(c.r[i]!, look.foam[0], f); c.g[i] = mix(c.g[i]!, look.foam[1], f); c.b[i] = mix(c.b[i]!, look.foam[2], f);
      }
    }
  }
}

type Planes = {
  readonly rel: Float32Array; readonly temp: Float32Array; readonly wood: Float32Array; readonly sdf: Float32Array; readonly river: Float32Array;
  readonly w: number; readonly h: number; readonly biomes: Int16Array; readonly canvas: Canvas;
};

export const MTN_REL = GLYPH_MTN_REL;
export const HILL_REL = GLYPH_HILL_REL;

function seatStamps(input: PaintInput, p: Planes): Stamp[] {
  const { world, proj, look, scale: s } = input;
  const zoom = input.zoom ?? 1;
  const keep = input.keep ?? [];
  const towns = input.towns ?? [];
  const { w: gw, h: gh } = world.elev;
  const rng = createRng(world.recipe.seed).fork("paint-stamps");
  const at = (x: number, y: number): number => Math.min(p.w - 1, Math.max(0, Math.floor(x * s))) + Math.min(p.h - 1, Math.max(0, Math.floor(y * s))) * p.w;
  const onPlot = (x: number, y: number): boolean => x > proj.margin + 2 && y > proj.margin + 2 && x < proj.widthPx - proj.margin - 2 && y < proj.heightPx - proj.margin - 2;
  const out: Stamp[] = [];

  let lowT = 0, lowN = 0;
  for (let i = 0; i < p.temp.length; i += 97) if (p.sdf[i]! < 0 && p.rel[i]! < 0.2) { lowT += p.temp[i]!; lowN++; }
  const polar = smooth(0.36, 0.16, quantize(lowN ? lowT / lowN : 0.5, 1e4));

  const cands: Array<{ x: number; y: number; e: number; k: number }> = [];
  const prng = rng.fork("peaks");
  const stride = Math.max(1, Math.floor(zoom));
  const mass = zoom > 1 ? 1.45 : 1;
  for (let gy = 1; gy < gh - 1; gy += stride) {
    for (let gx = 1; gx < gw - 1; gx += stride) {
      const x = proj.px(gx + prng.range(-0.5, 0.5) * stride), y = proj.py(gy + prng.range(-0.5, 0.5) * stride);
      const roll = prng.next();
      if (!onPlot(x, y)) continue;
      const e = p.rel[at(x, y)]!;
      if (e < HILL_REL) continue;
      cands.push({ x, y, e, k: quantize(e + roll * 0.12, 1e4) });
    }
  }
  cands.sort((a, b) => b.k - a.k || a.y - b.y || a.x - b.x);
  const peaks: Array<{ x: number; y: number; hw: number; hh: number }> = [];
  const srng = rng.fork("peak-size");
  for (const c of cands) {
    if (c.e < MTN_REL) continue;
    const lift = clamp01((c.e - MTN_REL) / (1 - MTN_REL));
    const big = srng.next();
    const hh = (15 + 38 * lift + 20 * big * big * big) * mass * zoom * (proj.widthPx / 1500);
    const hw = hh * (zoom > 1 ? 0.76 + 0.34 * srng.next() : 0.6 + 0.24 * srng.next());
    const snowRoll = srng.range(-0.08, 0.08), leanRoll = srng.range(-0.2, 0.16), seedRoll = srng.next() * 200;
    if (peaks.some((q) => Math.abs(q.x - c.x) < (q.hw + hw) * 0.56 && Math.abs(q.y - c.y) < (q.hh + hh) * 0.2)) continue;
    if (towns.some(([tx, ty]) => tx > c.x - hw * 0.8 && tx < c.x + hw * 0.8 && ty > c.y - hh * 0.75 && ty < c.y + 4 * zoom)) continue;
    if (p.sdf[at(c.x - hw * 0.7, c.y)]! > -1 || p.sdf[at(c.x + hw * 0.7, c.y)]! > -1) continue;
    if (p.river[at(c.x, c.y - hh * 0.25)]! < 1.5 * zoom && lift < 0.5) continue;
    peaks.push({ x: c.x, y: c.y, hw, hh });
    const t = p.temp[at(c.x, c.y)]!;
    out.push({ kind: "peak", x: c.x, y: c.y, hw, hh, seed: seedRoll, snow: Math.max(0.12, 0.5 - 0.62 * clamp01(lift * 1.15) + (t - 0.05) * 1.5 + snowRoll * 1.4 - 0.3 * polar + (zoom > 1 ? 0.1 + 0.24 * (1 - polar) : 0) - (look.snowDown ?? 0)), lean: leanRoll });
  }

  const hills: Array<{ x: number; y: number }> = [];
  const hrng = rng.fork("hills");
  for (const c of cands) {
    if (c.e >= MTN_REL) continue;
    const hw = hrng.range(6, 11) * zoom, hh = hw * hrng.range(0.5, 0.68), hs = hrng.next() * 200;
    if (hills.some((q) => Math.abs(q.x - c.x) < 13 * zoom && Math.abs(q.y - c.y) < 6 * zoom)) continue;
    if (peaks.some((q) => Math.abs(q.x - c.x) < q.hw * 0.9 && c.y > q.y - q.hh * 0.6 && c.y < q.y + 3 * zoom)) continue;
    if (towns.some(([tx, ty]) => Math.abs(tx - c.x) < hw && Math.abs(ty - c.y) < 7 * zoom)) continue;
    if (p.sdf[at(c.x, c.y)]! > -hw * 0.6 || p.river[at(c.x, c.y - hh * 0.4)]! < 2 * zoom) continue;
    hills.push({ x: c.x, y: c.y });
    const i = at(c.x, c.y);
    out.push({ kind: "hill", x: c.x, y: c.y, hw, hh, seed: hs, tint: [p.canvas.r[i]!, p.canvas.g[i]!, p.canvas.b[i]!] });
  }

  const trng = rng.fork("trees");
  const tn = makeNoise((world.recipe.seed ^ 0x3c6ef372) >>> 0);
  const root = Math.sqrt(zoom), grown = root * Math.sqrt(root);
  const stepX = 4.7 * grown, stepY = 3.6 * grown;
  let row = 0;
  for (let y0 = proj.margin; y0 < proj.heightPx - proj.margin; y0 += stepY, row++) {
    for (let x0 = proj.margin + (row % 2) * stepX * 0.5; x0 < proj.widthPx - proj.margin; x0 += stepX) {
      const x = x0 + trng.range(-0.5, 0.5) * stepX, y = y0 + trng.range(-0.5, 0.5) * stepY;
      const roll = trng.next(), size = trng.next(), tone = trng.range(-0.13, 0.13), ts = trng.next() * 200;
      if (!onPlot(x, y)) continue;
      const i = at(x, y);
      if (p.sdf[i]! > -2.6 || p.river[i]! < 1.4 * root) continue;
      const e = p.rel[i]!;
      if (e > MTN_REL) continue;
      const clump = fbm(tn, x / (30 * zoom), y / (30 * zoom), 3);
      const wd = p.wood[i]!;
      const wooded = wd + 0.55 * clump > 0.52 + (roll - 0.5) * 0.3;
      const b = p.biomes[Math.min(gw - 1, Math.max(0, Math.round((x - proj.margin) / proj.scale))) + Math.min(gh - 1, Math.max(0, Math.round((y - proj.margin) / proj.scale))) * gw]!;
      if (!wooded) {
        const copse = b === BIOMES.desert || b === BIOMES.snow || b === BIOMES.alpine ? 0.004 : b === BIOMES.tundra ? 0.012 : 0.05 + 0.3 * smooth(0.1, 0.5, clump);
        if (roll > copse) continue;
      }
      if (inBoxes(keep, x, y - 2 * zoom, 1) && roll > 0.16) continue;
      if (towns.some(([tx, ty]) => Math.abs(tx - x) < 8 * root && Math.abs(ty - y) < 7 * root)) continue;
      const t = p.temp[i]!;
      const form = t < 0.43 ? "pine" : t > 0.72 ? "palm" : roll * 7 - Math.floor(roll * 7) < smooth(0.5, 0.4, t) * 0.5 ? "pine" : "round";
      out.push({ kind: "tree", x, y, r: (2.15 + 1.35 * size) * grown * (form === "pine" ? 0.82 : 1), form, tone: tone + 0.16 * clump, seed: ts });
    }
  }
  return out.sort((a, b) => a.y - b.y || a.x - b.x);
}

function finish(c: Canvas, input: PaintInput, sdf: Float32Array, noise: { a: ReturnType<typeof makeNoise>; b: ReturnType<typeof makeNoise>; c: ReturnType<typeof makeNoise> }): Uint8Array {
  const { look, proj } = input;
  const s = c.scale;
  const m = proj.margin;
  const rgb = new Uint8Array(c.w * c.h * 3);
  for (let py = 0; py < c.h; py++) {
    const y = (py + 0.5) / s;
    for (let px = 0; px < c.w; px++) {
      const x = (px + 0.5) / s;
      const i = px + py * c.w;
      const inX = Math.min(x - m, proj.widthPx - m - x), inY = Math.min(y - m, proj.heightPx - m - y);
      const inset = Math.min(inX, inY);
      let r = c.r[i]!, g = c.g[i]!, b = c.b[i]!;
      if (inset > 0) {
        const cloud = fbm(noise.b, x / 80, y / 80, 3);
        const ex = smooth(260, 0, inX), ey = smooth(230, 0, inY);
        const dark = clamp01((ex * ex * 0.75 + ey * ey * 0.75 + ex * ey * 0.9) * (1 + 0.55 * cloud)) * look.vignetteK * (sdf[i]! > 0 ? 1 : 0.45);
        r = mix(r, look.vignette[0], dark); g = mix(g, look.vignette[1], dark); b = mix(b, look.vignette[2], dark);
        for (const p of input.panels ?? []) {
          const qx = Math.min(x - p.x, p.x + p.w - x), qy = Math.min(y - p.y, p.y + p.h - y);
          const q = Math.min(qx, qy);
          if (q < 0) {
            const sx = Math.max(0, p.x + 5 - x, x - p.x - p.w - 6), sy = Math.max(0, p.y + 6 - y, y - p.y - p.h - 7);
            const fall = smooth(13, 0, len(sx, sy)) * 0.5;
            r *= 1 - fall; g *= 1 - fall; b *= 1 - fall;
            continue;
          }
          const age = clamp01(smooth(26, 0, q + 9 * fbm(noise.a, x / 15, y / 15, 3)) * 0.8 + 0.3 * smooth(0.05, 0.55, fbm(noise.b, x / 34, y / 34, 4)));
          const t = 1 + 0.05 * fbm(noise.c, x / 5, y / 5, 3);
          r = mix(look.panel.fair[0], look.panel.aged[0], age) * t; g = mix(look.panel.fair[1], look.panel.aged[1], age) * t; b = mix(look.panel.fair[2], look.panel.aged[2], age) * t;
        }
      } else {
        const weave = fbm(noise.a, x / 23, y / 23, 3) * 0.16 + noise.c(x / 2.6, y / 2.6) * 0.05;
        r = look.mat[0] * (1 + weave) + weave * 14; g = look.mat[1] * (1 + weave) + weave * 14; b = look.mat[2] * (1 + weave) + weave * 14;
      }
      const grain = (noise.c(x / 1.15, y / 1.15) * 0.7 + noise.a(x / 3.4, y / 1.7) * 0.5) * look.grain;
      const k = i * 3;
      rgb[k] = Math.max(0, Math.min(255, Math.round(r + grain)));
      rgb[k + 1] = Math.max(0, Math.min(255, Math.round(g + grain)));
      rgb[k + 2] = Math.max(0, Math.min(255, Math.round(b + grain)));
    }
  }
  return rgb;
}
