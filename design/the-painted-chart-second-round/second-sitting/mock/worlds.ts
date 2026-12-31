// Issue #1616. The worlds this round draws, each the engine's own.
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionDetailLevel, regionTitle, type RegionSpec } from "../../../src/world/region.ts";
import type { World } from "../../../src/world/types.ts";

const kept = new Map<number, World>();
export function worldOf(seed: number): World {
  if (!kept.has(seed)) kept.set(seed, generateWorld(defaultRecipe(seed)));
  return kept.get(seed)!;
}
export type Place = { readonly seed: number; readonly cx: number; readonly cy: number; readonly band: number; readonly zoom: number };
export function closeUp(p: Place): { world: World; recipe: { window: RegionSpec["window"]; worldGridW: number; detail: number } } {
  const whole = worldOf(p.seed), window = lodWindowFor(p.cx, p.cy, LOD_BANDS[p.band]!.sizeUV);
  const spec: RegionSpec = { window, gridW: 320, gridH: 240, title: regionTitle(whole, window), detail: true };
  return { world: generateRegionWorld(whole, spec), recipe: { window, worldGridW: whole.recipe.gridW, detail: regionDetailLevel(spec) } };
}
/** What is painted grows in step with the towns' own marks, 1.26 times a depth (depths.ts, zoomFor), so this is the second depth's paint zoom. Round one drew these two at 2.6. */
const SECOND = Math.cbrt(2) ** (8 / 3);
/** Round one's two close-ups (design/the-painted-chart/mock/closeups.ts). */
export const ENVIRONS = { "34-close": { seed: 34, cx: 0.4375, cy: 0.75, band: 2, zoom: SECOND }, "61-close": { seed: 61, cx: 0.3125, cy: 0.34375, band: 2, zoom: SECOND } } as const satisfies Record<string, Place>;
