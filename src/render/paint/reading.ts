import { minMax } from "../../core/grid.ts";
import type { World } from "../../world/types.ts";
import type { Box } from "../geometry.ts";
import type { Projection } from "../transform.ts";
import { roundTo } from "./arithmetic.ts";

export const READING_STEPS = { land: 1e6, temperature: 1e6, rivers: 1000, coast: 100, towns: 64, names: 64 } as const;
export type RoundedPart = keyof typeof READING_STEPS;
export type Rounding = (part: RoundedPart, value: number) => number;
export type PaintSource = {
  readonly world: World;
  readonly proj: Projection;
  readonly coast: ReadonlyArray<ReadonlyArray<readonly [number, number]>>;
  readonly names: ReadonlyArray<Box>;
};
export const toStep: Rounding = (part, value) => roundTo(value, READING_STEPS[part]);

export function readSheet({ world, proj, coast, names }: PaintSource, round: Rounding = toStep) {
  const { elev, seaLevel: sea } = world;
  const { min, max } = minMax(elev);
  const seen: Rounding = (part, value) => {
    round(part, value);
    return value;
  };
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
      seen("land", e > sea ? (e - sea) / (max - sea) : (e - sea) / (sea - min)),
    ),
    temperature: Float64Array.from(world.climate.temperature.data, (t) => seen("temperature", t)),
    growth: Int16Array.from(world.biomes),
    rivers: world.rivers.map((r) =>
      r.points.map(
        (p) => [seen("rivers", proj.px(p.x)), seen("rivers", proj.py(p.y)), seen("rivers", Math.sqrt(p.acc))] as const,
      ),
    ),
    coast: coast.map((ring) => ring.map(([x, y]) => [seen("coast", x), seen("coast", y)] as const)),
    towns: world.settlements.map((s) => [seen("towns", proj.px(s.x)), seen("towns", proj.py(s.y))] as const),
    names: names.map((b) => ({
      x: seen("names", b.x),
      y: seen("names", b.y),
      w: seen("names", b.w),
      h: seen("names", b.h),
    })),
  };
}
export type PaintReading = ReturnType<typeof readSheet>;
