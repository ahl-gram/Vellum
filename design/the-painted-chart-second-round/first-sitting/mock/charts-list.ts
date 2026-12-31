// Issue #1616: which charts, looks, themes and places the round draws.
import type { ThemeName } from "../../../src/render/layers/field.ts";
import type { LookId } from "./looks.ts";
import type { Place } from "./worlds.ts";

export const SEEDS = [42, 61, 47, 34] as const;
export const LOOK_IDS: ReadonlyArray<LookId> = ["bright", "deep", "limned"];
export const THEMES: ReadonlyArray<ThemeName> = ["vegetation", "climate", "moisture", "population"];
/** How much of the paint the "underneath" arm of a theme lets through. A value picked for the picture. */
export const BENEATH = 0.7;
/** The deepest close-up of chart 42 with the most kinds and the most marks standing clear of its panels (sweeps/deep-places.ts), and a paint zoom picked by eye for it. */
export const DEEPEST: Place = { seed: 42, cx: 0.53515625, cy: 0.6875, band: 5, zoom: 3.6 };
