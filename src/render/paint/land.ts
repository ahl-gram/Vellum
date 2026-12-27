import { smoothstep } from "../../core/math.ts";
import { clamp01, mixRgb, type Rgb } from "./arithmetic.ts";
import type { Ground, PaintLook } from "./look.ts";
import { fbm, type Noises } from "./noise.ts";
import type { Planes } from "./planes.ts";
import type { PaintReading } from "./reading.ts";
import { leanAt } from "./rise.ts";
import { blurGrid } from "./upsample.ts";

type Tone = { readonly base: Float64Array[]; readonly deep: Float64Array[]; readonly lit: Float64Array[] };
type Spot = { readonly x: number; readonly y: number; readonly i: number; readonly px: number; readonly py: number };

const groundTones = (growth: Int16Array, w: number, h: number, ground: ReadonlyArray<Ground>, passes: number): Tone => {
  const channel = (pick: (g: Ground) => number): Float64Array =>
    blurGrid(
      Float64Array.from(growth, (b) => pick(ground[b]!)),
      w,
      h,
      passes,
    );
  const three = (of: (g: Ground) => Rgb): Float64Array[] => [0, 1, 2].map((k) => channel((g) => of(g)[k]!));
  return { base: three((g) => g.base), deep: three((g) => g.deep), lit: three((g) => g.lit) };
};

const mottled = (reading: PaintReading, planes: Planes, look: PaintLook, noises: Noises) => {
  const { gridW: gw, gridH: gh, margin, cell } = reading.sheet;
  const { zoom } = planes.raster;
  const tones = groundTones(planes.growth, gw, gh, look.ground, 2);
  return ({ x, y }: Spot, mid: number): Rgb => {
    const wx = 5.5 * fbm(noises.b, x / 34, y / 34, 3) + 2.4 * noises.a(x / 7.5, y / 7.5);
    const wy = 5.5 * fbm(noises.b, x / 34 + 41, y / 34 + 17, 3) + 2.4 * noises.a(x / 7.5 + 23, y / 7.5 + 61);
    const gx = Math.min(gw - 1.001, Math.max(0, (x + wx * 1.7 * zoom - margin) / cell));
    const gy = Math.min(gh - 1.001, Math.max(0, (y + wy * 1.7 * zoom - margin) / cell));
    const ix = Math.floor(gx),
      iy = Math.floor(gy);
    const fx = gx - ix,
      fy = gy - iy;
    const c00 = ix + iy * gw,
      c10 = c00 + 1,
      c01 = c00 + gw,
      c11 = c01 + 1;
    const w00 = (1 - fx) * (1 - fy),
      w10 = fx * (1 - fy),
      w01 = (1 - fx) * fy,
      w11 = fx * fy;
    const sample = (grid: Float64Array): number =>
      grid[c00]! * w00 + grid[c10]! * w10 + grid[c01]! * w01 + grid[c11]! * w11;
    const broad = fbm(noises.a, x / 58 + 11, y / 58 + 5, 3);
    const small = noises.b(x / 4.6, y / 4.6) * 0.6 + noises.c(x / 2.1, y / 2.1) * 0.4;
    const m = look.mottle * (0.62 * broad + 0.55 * mid + 0.34 * small);
    const kd = clamp01(-m * 1.45 + 0.1),
      kl = clamp01(m * 1.45 - 0.05);
    const pick = (k: number): number => {
      const base = sample(tones.base[k]!);
      return base + (sample(tones.deep[k]!) - base) * kd + (sample(tones.lit[k]!) - base) * kl;
    };
    return [pick(0), pick(1), pick(2)];
  };
};

const grown = (planes: Planes, look: PaintLook, noises: Noises) => {
  const { zoom } = planes.raster;
  return (ground: Rgb, { x, y, i }: Spot, mid: number): Rgb => {
    let colour = ground;
    const sandy = planes.sand[i]!;
    if (sandy > 0.05) {
      const wave = noises.a((x + y * 0.5) / 21 + mid, (y - x * 0.25) / 4.4 + mid * 2);
      const k = 0.16 * wave * smoothstep(0.1, 0.8, sandy);
      colour = [colour[0] * (1 + k), colour[1] * (1 + k), colour[2] * (1 + k * 1.1)];
    }
    const bankside = smoothstep(11 * zoom, 0.5, planes.rivers[i]!) * 0.42;
    if (bankside > 0) colour = mixRgb(colour, look.wood.round.mid, bankside);
    const shade = smoothstep(0.32, 0.78, planes.woods[i]! + 0.22 * mid) * 0.62;
    return mixRgb(colour, look.wood.under, shade);
  };
};

const lighted = (planes: Planes, rise: Float32Array, look: PaintLook) => {
  return (ground: Rgb, { px, py, i }: Spot): Rgb => {
    const lean = leanAt(rise, planes, px, py);
    if (lean > 0) {
      const k = Math.min(0.9, lean) * look.sunK;
      const pale = smoothstep(0.24, 0.1, planes.warmth[i]!);
      return mixRgb(ground, mixRgb(look.sun, look.snow.lit, pale), k);
    }
    return mixRgb(ground, look.dusk, Math.min(1, -lean) * look.duskK);
  };
};

const watered = (planes: Planes, look: PaintLook, noises: Noises) => {
  const { scale: s, zoom } = planes.raster;
  const root = Math.sqrt(zoom);
  return (ground: Rgb, { x, y, i }: Spot, mid: number): Rgb => {
    const inland = Math.max(0, -planes.shore[i]!);
    const cold = smoothstep(0.34, 0.18, planes.warmth[i]!);
    const rim = smoothstep(4.6 + 2.6 * mid, 0.3, inland) * 0.85;
    let colour = mixRgb(ground, mixRgb(look.sand, look.sandCold, cold), rim);
    const edge = planes.rivers[i]!;
    if (edge >= 1.7) return colour;
    const bank = smoothstep(1.6, 0.3, edge) * 0.62;
    colour = mixRgb(colour, look.bank, bank);
    const water = clamp01(0.5 - edge * s);
    const glint = clamp01(
      clamp01(-edge * (0.62 / root)) * 0.62 +
        0.3 * smoothstep(0.1, 0.6, noises.a((x + y) / (9 * root), (y - x) / (2.6 * root))) +
        0.14 * mid,
    );
    return mixRgb(colour, mixRgb(look.river, look.riverLit, glint), water);
  };
};

export const landColour = (
  reading: PaintReading,
  planes: Planes,
  rise: Float32Array,
  look: PaintLook,
  noises: Noises,
): ((px: number, py: number) => Rgb) => {
  const { w, scale: s } = planes.raster;
  const soil = mottled(reading, planes, look, noises);
  const growth = grown(planes, look, noises);
  const light = lighted(planes, rise, look);
  const water = watered(planes, look, noises);
  return (px, py) => {
    const spot = { x: (px + 0.5) / s, y: (py + 0.5) / s, i: px + py * w, px, py };
    const mid = fbm(noises.c, spot.x / 17, spot.y / 17, 3);
    return water(light(growth(soil(spot, mid), spot, mid), spot), spot, mid);
  };
};
