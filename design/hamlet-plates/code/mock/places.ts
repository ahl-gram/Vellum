// Issue #1200 design round: the places the sitting looks at, each a hamlet on a named close-up, chosen from the round's sweep (`out/1200-round/measure/sweep-hamlets.log` and `hamlets.jsonl` in the main checkout, by `node out/1200-round/measure/sweep-hamlets.ts`) and the planner's census and shore list (`out/1200-dry-run/1200-shore.log`, `1200-inland.log`).
import type { UvWindow } from "../../../src/terrain/heightfield.ts";

export type Place = {
  readonly slug: string;
  readonly seed: number;
  readonly name: string;
  readonly closeUp: string;
  readonly window: UvWindow;
  readonly why: string;
  /** The inland hamlets whose foreground band reads the main chart's coast, drawn in the round's ground arms: both where the two arms give different ground, the fields arm alone where they agree (measured in the sweep). */
  readonly strand?: "both" | "agree";
};

const w = (u0: number, v0: number, size: number): UvWindow => ({ u0, v0, u1: u0 + size, v1: v0 + size });

export const PLACES: ReadonlyArray<Place> = [
  { slug: "42-kaki", seed: 42, name: "Kaki", closeUp: "Lamahai, band 5 (the deepest)", window: w(0.54296875, 0.703125, 1 / 32), why: "inland, the hamlet the browser check reads (Z21d)" },
  { slug: "42-taumotai", seed: 42, name: "Taumotai", closeUp: "Paukilua, band 3", window: w(0.34375, 0.65625, 0.125), why: "inland on its close-up though the main chart sets the sea beside it: the ruling's case" },
  { slug: "42-poakoa-loatunui", seed: 42, name: "Poakoa", closeUp: "Loatunui, band 3", window: w(0.515625, 0.375, 0.125), why: "by the sea on this close-up" },
  { slug: "42-poakoa-laukuwelua", seed: 42, name: "Poakoa", closeUp: "Laukuwelua, band 3", window: w(0.453125, 0.328125, 0.125), why: "the same Poakoa, inland on this neighbouring close-up: the tie, broken by the close-up you came from" },
  { slug: "7-woapua", seed: 7, name: "Woapua", closeUp: "Tau, band 3", window: w(0.328125, 0.53125, 0.125), why: "by the sea" },
  { slug: "15-valgu", seed: 15, name: "Valgu", closeUp: "Stanbyl, band 3", window: w(0.34375, 0.265625, 0.125), why: "by the sea, a northern culture (zoryan)" },
  { slug: "42-raukona", seed: 42, name: "Raukona", closeUp: "Paukilua, band 3", window: w(0.34375, 0.65625, 0.125), why: "by a river" },
  { slug: "2-bren", seed: 2, name: "Bren", closeUp: "Soskin, band 3", window: w(0.46875, 0.453125, 0.125), why: "by a river, a northern culture (zoryan)" },
  { slug: "26-talethi", seed: 26, name: "Talethi", closeUp: "Nonraihaven, band 3", window: w(0.125, 0.5625, 0.125), why: "inland on a continent (chart 26, thalassic), where the census's five island charts have none" },
  { slug: "15-vlarvladov", seed: 15, name: "Vlarvladov", closeUp: "Stal, band 3", window: w(0.640625, 0.640625, 0.125), why: "inland, its whole foreground band the main chart's open sea: the three ground arms all differ (strand, fields, fens)", strand: "both" },
  { slug: "7-mamupau", seed: 7, name: "Mamupau", closeUp: "Numowopua, band 3", window: w(0.484375, 0.140625, 0.125), why: "inland, 24 of its 33 foreground samples open sea: strand today, fields under either arm", strand: "agree" },
];

/** For scale: a real village of chart 42, as the room draws it today. */
export const LOKAI = { seed: 42, index: 10, name: "Lokai" } as const;
