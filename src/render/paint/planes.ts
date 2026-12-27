import { BIOMES } from "../../climate/biomes.ts";
import { TREE_BIOMES } from "../layers/glyphs.ts";
import { coverage, signedCoast } from "./coverage.ts";
import type { PaintReading } from "./reading.ts";
import { riverPlane } from "./rivers.ts";
import { blurGrid, upsampler } from "./upsample.ts";
import { rasterOf, type PaintView, type Raster } from "./view.ts";

export type Planes = {
  readonly raster: Raster;
  readonly cover: Float32Array;
  readonly shore: Float32Array;
  readonly relief: Float32Array;
  readonly warmth: Float32Array;
  readonly growth: Int16Array;
  readonly woods: Float32Array;
  readonly sand: Float32Array;
  readonly rivers: Float32Array;
};

const SHORE_PASSES = 8;
const NEIGHBOURS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;

const nearestLand = (cur: Int16Array, w: number, h: number, x: number, y: number): number => {
  for (const [dx, dy] of NEIGHBOURS) {
    const nx = x + dx,
      ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
    const b = cur[nx + ny * w]!;
    if (b !== BIOMES.ocean) return b;
  }
  return BIOMES.ocean;
};

const shoreFilled = (values: Int16Array, w: number, h: number): Int16Array => {
  let cur = Int16Array.from(values);
  for (let p = 0; p < SHORE_PASSES; p++) {
    const next = Int16Array.from(cur);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) if (cur[x + y * w] === BIOMES.ocean) next[x + y * w] = nearestLand(cur, w, h, x, y);
    cur = next;
  }
  return cur;
};

export const layPlanes = (reading: PaintReading, view: PaintView): Planes => {
  const raster = rasterOf(reading.sheet, view);
  const { gridW, gridH } = reading.sheet;
  const cover = coverage(reading.coast, raster);
  const up = upsampler(reading.sheet, raster);
  const growth = shoreFilled(reading.growth, gridW, gridH);
  const spread = (is: (biome: number) => boolean): Float32Array =>
    up(
      blurGrid(
        Float64Array.from(growth, (b) => (is(b) ? 1 : 0)),
        gridW,
        gridH,
        1,
      ),
    );
  return {
    raster,
    cover,
    shore: signedCoast(cover, raster),
    relief: up(reading.land),
    warmth: up(reading.temperature),
    growth,
    woods: spread((b) => TREE_BIOMES.has(b)),
    sand: spread((b) => b === BIOMES.desert),
    rivers: riverPlane(reading, raster),
  };
};
