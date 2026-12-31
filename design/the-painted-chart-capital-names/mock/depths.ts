// Issue #1616, second sitting, F: one place down the Glass's five depths, and how fast the painted things in it grow on the way.
import { DEPTH_GROWTH } from "./growth.ts";
import { quantizeCenter, LOD_BANDS } from "../../../src/world/lod.ts";
import { worldOf, type Place } from "./worlds.ts";

/** How much larger a mountain, a hill or a tree is painted at a depth than on the whole map. "step" keeps pace with the towns' own growth; "round-one" carries on from the 2.6 of paint zoom round one drew at the second depth; "none" leaves them at the whole map's size. */
export const PACES = {
  step: (depth: number): number => DEPTH_GROWTH ** depth,
  "round-one": (depth: number): number => 2.6 ** ((depth * 0.75) / 2),
  none: (): number => 1,
} as const;
export type Pace = keyof typeof PACES;
/** The painter takes a zoom and draws a thing at its three-quarter power (seat-trees.ts, seat-heights.ts). */
export const zoomFor = (pace: Pace, depth: number): number => PACES[pace](depth) ** (4 / 3);

/** The close-up a reader lands on by going to one place at one depth. */
export function landing(seed: number, name: string, depth: number, pace: Pace = "step"): Place {
  const w = worldOf(seed), s = w.settlements.find((q) => q.name === name);
  if (!s) throw new Error(`no ${name} on chart ${seed}`);
  const q = quantizeCenter(s.x / (w.elev.w - 1), s.y / (w.elev.h - 1), LOD_BANDS[depth]!.sizeUV);
  return { seed, cx: q.cx, cy: q.cy, band: depth, zoom: zoomFor(pace, depth) };
}
