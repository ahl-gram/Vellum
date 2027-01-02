import { minMax } from "../src/core/grid.ts";
import { createRng } from "../src/core/rng.ts";
import { createLabelArena, type LabelArena, type RenderCtx } from "../src/render/context.ts";
import { renderMap } from "../src/render/map-renderer.ts";
import { STYLES } from "../src/render/style.ts";
import { createProjection, marginFor, type Projection } from "../src/render/transform.ts";
import type { World } from "../src/world/types.ts";

export const SHEET_WIDTH = 1500;

export const sheetOf = (world: World): string =>
  renderMap(world, { style: "antique", widthPx: SHEET_WIDTH, legend: true });

export const projOf = (world: World): Projection =>
  createProjection(world.elev.w, world.elev.h, SHEET_WIDTH, marginFor(SHEET_WIDTH));

/** What an antique sheet of `world` hands one layer drawn on its own, over nothing but what `labels` already holds. */
export function antiqueCtxOf(world: World, labels: LabelArena = createLabelArena()): RenderCtx {
  const { max } = minMax(world.elev);
  return {
    world,
    style: STYLES.antique,
    proj: projOf(world),
    coastRings: [],
    elevSpan: Math.max(1e-9, max - world.seaLevel),
    rng: createRng(world.recipe.seed).fork("render"),
    realmTint: [],
    labels,
  };
}
