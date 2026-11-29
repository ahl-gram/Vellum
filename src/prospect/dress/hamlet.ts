// A hamlet drawn as a hamlet, Issue #1200's direction B as its design round drew it (its sitting, comment 7261188158): where its households stand, the layer drawn over the vignette, the geometry and the key.
import type { Mass } from "../geometry.ts";
import type { ProspectGeometry } from "../geometry.ts";
import type { ProspectInput } from "../input.ts";

type WaterKind = "sea" | "river" | "none";

type Item =
  | { readonly kind: "cottage"; readonly m: Mass; readonly x: number; readonly w: number }
  | { readonly kind: "byre"; readonly x: number; readonly w: number }
  | { readonly kind: "rick"; readonly x: number; readonly w: number }
  | { readonly kind: "well"; readonly x: number; readonly w: number };

export type HamletLayout = {
  readonly water: WaterKind;
  readonly horizon: number;
  readonly y: number;
  readonly front: ReadonlyArray<Item>;
  readonly back: ReadonlyArray<{ readonly m: Mass; readonly x: number }>;
  readonly ford: number;
  readonly washing: readonly [number, number];
  readonly punt: number;
  readonly boats: ReadonlyArray<number>;
  readonly nets: number;
  readonly jetty: number;
};

export function layoutHamlet(_input: ProspectInput, _g0: ProspectGeometry): HamletLayout {
  return {
    water: "none",
    horizon: 0,
    y: 0,
    front: [],
    back: [],
    ford: 0,
    washing: [0, 0],
    punt: 0,
    boats: [],
    nets: 0,
    jetty: 0,
  };
}
