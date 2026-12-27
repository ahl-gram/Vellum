import { BIOMES } from "../../climate/biomes.ts";
import { smoothstep } from "../../core/math.ts";
import type { Rng } from "../../core/rng.ts";
import type { Box } from "../geometry.ts";
import { GLYPH_MTN_REL } from "../layers/glyphs.ts";
import { fbm, makeNoise, type Noise } from "./noise.ts";
import type { Planes } from "./planes.ts";
import type { PaintReading } from "./reading.ts";
import type { Tree } from "./seat.ts";
import { pixelAt } from "./view.ts";

type Rolls = { readonly roll: number; readonly size: number; readonly tone: number; readonly seed: number };

const inBoxes = (boxes: ReadonlyArray<Box>, x: number, y: number, pad: number): boolean => {
  for (const b of boxes) if (x > b.x - pad && x < b.x + b.w + pad && y > b.y - pad && y < b.y + b.h + pad) return true;
  return false;
};

const formOf = (t: number, roll: number): Tree["form"] =>
  t < 0.43
    ? "pine"
    : t > 0.72
      ? "palm"
      : roll * 7 - Math.floor(roll * 7) < smoothstep(0.5, 0.4, t) * 0.5
        ? "pine"
        : "round";

const planter = ({ sheet, towns, names }: PaintReading, planes: Planes, clumps: Noise) => {
  const { gridW, gridH, margin, cell } = sheet;
  const { shore, relief, warmth, growth, woods, rivers, raster } = planes;
  const { zoom } = raster;
  const root = Math.sqrt(zoom),
    grown = root * Math.sqrt(root);
  return (x: number, y: number, { roll, size, tone, seed }: Rolls): Tree | null => {
    const i = pixelAt(raster, x, y);
    if (shore[i]! > -2.6 || rivers[i]! < 1.4 * root) return null;
    if (relief[i]! > GLYPH_MTN_REL) return null;
    const clump = fbm(clumps, x / (30 * zoom), y / (30 * zoom), 3);
    const wooded = woods[i]! + 0.55 * clump > 0.52 + (roll - 0.5) * 0.3;
    const b =
      growth[
        Math.min(gridW - 1, Math.max(0, Math.round((x - margin) / cell))) +
          Math.min(gridH - 1, Math.max(0, Math.round((y - margin) / cell))) * gridW
      ]!;
    if (!wooded) {
      const copse =
        b === BIOMES.desert || b === BIOMES.snow || b === BIOMES.alpine
          ? 0.004
          : b === BIOMES.tundra
            ? 0.012
            : 0.05 + 0.3 * smoothstep(0.1, 0.5, clump);
      if (roll > copse) return null;
    }
    if (inBoxes(names, x, y - 2 * zoom, 1) && roll > 0.16) return null;
    if (towns.some(([tx, ty]) => Math.abs(tx - x) < 8 * root && Math.abs(ty - y) < 7 * root)) return null;
    const form = formOf(warmth[i]!, roll);
    const r = (2.15 + 1.35 * size) * grown * (form === "pine" ? 0.82 : 1);
    return { kind: "tree", x, y, r, form, tone: tone + 0.16 * clump, seed };
  };
};

export const seatTrees = (reading: PaintReading, planes: Planes, rng: Rng): ReadonlyArray<Tree> => {
  const { seed, margin, widthPx, heightPx } = reading.sheet;
  const { zoom } = planes.raster;
  const trng = rng.fork("trees");
  const plant = planter(reading, planes, makeNoise((seed ^ 0x3c6ef372) >>> 0));
  const root = Math.sqrt(zoom),
    grown = root * Math.sqrt(root);
  const stepX = 4.7 * grown,
    stepY = 3.6 * grown;
  const trees: Tree[] = [];
  let row = 0;
  for (let y0 = margin; y0 < heightPx - margin; y0 += stepY, row++) {
    for (let x0 = margin + (row % 2) * stepX * 0.5; x0 < widthPx - margin; x0 += stepX) {
      const x = x0 + trng.range(-0.5, 0.5) * stepX,
        y = y0 + trng.range(-0.5, 0.5) * stepY;
      const rolls = { roll: trng.next(), size: trng.next(), tone: trng.range(-0.13, 0.13), seed: trng.next() * 200 };
      if (!(x > margin + 2 && y > margin + 2 && x < widthPx - margin - 2 && y < heightPx - margin - 2)) continue;
      const tree = plant(x, y, rolls);
      if (tree !== null) trees.push(tree);
    }
  }
  return trees;
};
