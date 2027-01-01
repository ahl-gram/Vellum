import { minMax } from "../../core/grid.ts";
import type { World } from "../../world/types.ts";
import type { Box } from "../geometry.ts";
import type { Projection } from "../transform.ts";
import { roundTo } from "./arithmetic.ts";
import type { Reeds } from "./reeds.ts";

export const READING_STEPS = {
  land: 1e6,
  temperature: 1e6,
  rivers: 1000,
  coast: 100,
  towns: 64,
  names: 64,
  reeds: 10,
  reedSizes: 100,
} as const;
export type RoundedPart = keyof typeof READING_STEPS;
export type Rounding = (part: RoundedPart, value: number) => number;
export type PaintSource = {
  readonly world: World;
  readonly proj: Projection;
  readonly coast: ReadonlyArray<ReadonlyArray<readonly [number, number]>>;
  readonly names: ReadonlyArray<Box>;
  readonly reeds: ReadonlyArray<Reeds>;
};
export const toStep: Rounding = (part, value) => roundTo(value, READING_STEPS[part]);

export function readSheet({ world, proj, coast, names, reeds }: PaintSource, round: Rounding = toStep) {
  const { elev, seaLevel: sea } = world;
  const { min, max } = minMax(elev);
  return {
    sheet: {
      seed: world.recipe.seed,
      gridW: elev.w,
      gridH: elev.h,
      widthPx: proj.widthPx,
      heightPx: proj.heightPx,
      margin: proj.margin,
      cell: proj.scale,
    },
    land: Float64Array.from(elev.data, (e) =>
      round("land", e > sea ? (e - sea) / (max - sea) : (e - sea) / (sea - min)),
    ),
    temperature: Float64Array.from(world.climate.temperature.data, (t) => round("temperature", t)),
    growth: Int16Array.from(world.biomes),
    rivers: world.rivers.map((r) =>
      r.points.map(
        (p) =>
          [round("rivers", proj.px(p.x)), round("rivers", proj.py(p.y)), round("rivers", Math.sqrt(p.acc))] as const,
      ),
    ),
    coast: coast.map((ring) => ring.map(([x, y]) => [round("coast", x), round("coast", y)] as const)),
    towns: world.settlements.map((s) => [round("towns", proj.px(s.x)), round("towns", proj.py(s.y))] as const),
    names: names.map((b) => ({
      x: round("names", b.x),
      y: round("names", b.y),
      w: round("names", b.w),
      h: round("names", b.h),
    })),
    reeds: reeds.map(({ x, y, size }) => ({
      x: round("reeds", x),
      y: round("reeds", y),
      size: round("reedSizes", size),
    })),
  };
}
export type PaintReading = ReturnType<typeof readSheet>;
