import type { Pt } from "../geometry.ts";
import { clamp01, len, mixRgb, type Rgb } from "./arithmetic.ts";
import type { Canvas } from "./canvas.ts";
import type { PaintLook } from "./look.ts";
import type { Noise } from "./noise.ts";

/** A clump of reeds by its foot; a `size` of 1 is fourteen units across. */
export type Reeds = Pt & { readonly size: number };

/** Where a blade stands, how far its tip leans, how tall it is, how wide at the foot, and how pale. */
type Blade = readonly [x: number, y: number, lean: number, tall: number, wide: number, pale: number];
const BLADES: ReadonlyArray<Blade> = [
  [-5.2, -0.5, -1.5, 3.1, 0.4, 0.45],
  [-4.3, 0.3, 0.6, 4.6, 0.42, 0.7],
  [-3.4, -0.7, -1.1, 5.4, 0.44, 0.35],
  [-2.7, 0.2, -0.3, 6.6, 0.46, 0.8],
  [-1.9, -0.6, 1.2, 5.6, 0.42, 0.5],
  [-1.1, 0.4, -0.6, 7.3, 0.46, 0.6],
  [-0.4, -0.5, 0.8, 6.2, 0.44, 0.9],
  [0.5, 0.2, 0.5, 7.8, 0.46, 0.4],
  [1.2, -0.6, 1.7, 6.1, 0.42, 0.75],
  [2, 0.4, -0.4, 5.2, 0.42, 0.55],
  [2.8, -0.4, 1.4, 6.4, 0.44, 0.65],
  [3.6, 0.2, 0.9, 4.4, 0.4, 0.4],
  [4.4, -0.5, 1.9, 4.9, 0.4, 0.8],
  [5.2, 0.1, 1.2, 3, 0.36, 0.5],
];
const HEADED: ReadonlyArray<number> = [3, 7, 10];
const GLINTS: ReadonlyArray<readonly [x: number, y: number, long: number]> = [
  [-6.4, 0.9, 4.2],
  [-1.4, 1.35, 5.2],
  [3, 0.8, 3.6],
  [-4, 1.8, 3],
  [1.6, 1.95, 2.6],
];
const WET_DABS = 26;
const LEAST_RADIUS = 0.62;

const alongBlade = ([x, y, lean, tall]: Blade, t: number): Pt => ({
  x: x + lean * (0.25 * t + 0.75 * t * t),
  y: y - tall * t * (1.12 - 0.12 * t),
});

const inksOf = ({ river, riverLit, wood, rock }: PaintLook) => ({
  wet: mixRgb(river, wood.under, 0.35),
  glint: mixRgb(riverLit, river, 0.3),
  dark: mixRgb(wood.under, [38, 52, 26], 0.5),
  green: mixRgb(wood.round.mid, [112, 122, 62], 0.6),
  straw: mixRgb(wood.round.lit, [196, 182, 112], 0.7),
  head: mixRgb([92, 60, 36], rock.shade, 0.15),
});

type Dab = (cx: number, cy: number, rx: number, ry: number, colour: Rgb, share: number) => void;

const dabber =
  ({ raster, lay }: Pick<Canvas, "raster" | "lay">, { x, y, size }: Reeds): Dab =>
  (cx, cy, rx, ry, colour, share) => {
    const { w, h, scale: s } = raster;
    const mx = (x + cx * size) * s;
    const my = (y + cy * size) * s;
    const wide = Math.max(LEAST_RADIUS, rx * size * s);
    const tall = Math.max(LEAST_RADIUS, ry * size * s);
    const x1 = Math.min(w - 1, Math.ceil(mx + wide + 1));
    const y1 = Math.min(h - 1, Math.ceil(my + tall + 1));
    for (let py = Math.max(0, Math.floor(my - tall - 1)); py <= y1; py++) {
      const v = (py + 0.5 - my) / tall;
      for (let px = Math.max(0, Math.floor(mx - wide - 1)); px <= x1; px++) {
        const d = len((px + 0.5 - mx) / wide, v);
        const cover = clamp01((1 - d) * Math.min(wide, tall) + 0.5);
        if (cover > 0) lay(px + py * w, colour, cover * share);
      }
    }
  };

/** Wet ground, then each blade as a run of soft dabs, its shade before it and its head after, from the back ones to the front. */
export const drawReeds = (canvas: Canvas, look: PaintLook, n: Noise, reeds: Reeds): void => {
  const dab = dabber(canvas, reeds);
  const { wet, glint, dark, green, straw, head } = inksOf(look);
  const seed = reeds.x % 97;
  for (let i = 0; i < WET_DABS; i++) {
    const a = n(i * 1.7 + seed, 3.3) * 1.5;
    const b = n(i * 2.3, seed + 9.1) * 1.5;
    dab(a * 5.4, 0.7 + b * 1.1, 1.9, 0.62, wet, 0.3);
  }
  for (const [x, y, long] of GLINTS) dab(x + long / 2, y - 0.2, long / 2, 0.16, glint, 0.45);
  BLADES.forEach((blade, id) => {
    const [, , lean, tall, wide, pale] = blade;
    const steps = Math.max(5, Math.ceil(tall * reeds.size * canvas.raster.scale * 1.3));
    const run = Array.from({ length: steps + 1 }, (_, j) => {
      const t = j / steps;
      return { t, at: alongBlade(blade, t), r: wide * (1 - 0.82 * t) };
    });
    for (const { at, r } of run) dab(at.x + 0.2, at.y + 0.12, r * 0.7, r * 0.7, dark, 0.24);
    for (const { t, at, r } of run) {
      const stem = mixRgb(dark, green, clamp01(0.45 + t * 1.6));
      dab(at.x, at.y, r * 0.52, r * 0.52, mixRgb(stem, straw, clamp01((t - 0.18) * 1.5) * (0.35 + 0.65 * pale)), 0.86);
    }
    if (!HEADED.includes(id)) return;
    const tip = alongBlade(blade, 0.98);
    for (let j = 0; j < 4; j++) {
      const colour = j > 2 ? mixRgb(head, straw, 0.35) : head;
      dab(tip.x + lean * 0.03 * j, tip.y - 0.1 - j * 0.34, 0.3, 0.34, colour, 0.85);
    }
  });
};
