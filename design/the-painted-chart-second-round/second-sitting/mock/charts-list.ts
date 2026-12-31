// Issue #1616: which charts, looks, themes and places the round draws.
import type { LookId } from "./looks.ts";
import { zoomFor } from "./depths.ts";
import type { Place } from "./worlds.ts";

export const SEEDS = [42, 61, 47, 34] as const;
export const LOOK_IDS: ReadonlyArray<LookId> = ["bright", "deep", "limned"];
/** The deepest close-up of chart 42 the first sitting drew (its sweeps/deep-places.ts found it: the most kinds, the most marks clear of its panels). */
export const DEEPEST: Place = { seed: 42, cx: 0.53515625, cy: 0.6875, band: 5, zoom: zoomFor("step", 5) };
