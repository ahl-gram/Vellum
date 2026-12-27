import type { Rgb } from "./arithmetic.ts";

export type Stops = ReadonlyArray<readonly [number, Rgb]>;
export type Ground = { readonly base: Rgb; readonly deep: Rgb; readonly lit: Rgb };
export type Crown = { readonly dark: Rgb; readonly mid: Rgb; readonly lit: Rgb };

export type PaintLook = {
  readonly sea: Stops;
  readonly seaMottle: number;
  readonly seaWarp: number;
  readonly foam: Rgb;
  readonly foamAlpha: number;
  readonly sand: Rgb;
  readonly sandCold: Rgb;
  readonly ground: ReadonlyArray<Ground>;
  readonly mottle: number;
  readonly rock: { readonly lit: Rgb; readonly mid: Rgb; readonly shade: Rgb; readonly ink: Rgb };
  readonly snow: { readonly lit: Rgb; readonly shade: Rgb };
  readonly wood: { readonly under: Rgb; readonly round: Crown; readonly pine: Crown; readonly palm: Crown };
  readonly sun: Rgb;
  readonly sunK: number;
  readonly dusk: Rgb;
  readonly duskK: number;
  readonly river: Rgb;
  readonly riverLit: Rgb;
  readonly bank: Rgb;
  readonly mat: Rgb;
  readonly vignette: Rgb;
  readonly vignetteK: number;
  readonly grain: number;
};
