// Issue #1492 round: the places the sitting looks at, Issue #793's seven (chosen there by design/town-plans/measure/sweep.ts), a ruin and a year before a founding; a null year is the world's own year.
export type Place = { readonly seed: number; readonly index: number; readonly slug: string; readonly title: string; readonly year: number | null };
export const PLACES: ReadonlyArray<Place> = [
  { seed: 42, index: 0, slug: "capital-laukuwelua", title: "Laukuwelua, the capital of seed 42 (index 0), a river-mouth port", year: null },
  { seed: 30, index: 0, slug: "capital-grurgthohold", title: "Grurgthohold, the capital of seed 30 (index 0), the hill capital", year: null },
  { seed: 1, index: 1, slug: "seat-mectlan", title: "Mectlan, a realm seat of seed 1 (index 1), inland", year: null },
  { seed: 7, index: 4, slug: "town-tau", title: "Tau, a town of seed 7 (index 4), five roads", year: null },
  { seed: 42, index: 10, slug: "village-lokai", title: "Lokai, a village of seed 42 (index 10), a harbour on a river", year: null },
  { seed: 42, index: 25, slug: "village-haireno", title: "Haireno, a village of seed 42 (index 25), a harbour with no river", year: null },
  { seed: 26, index: 22, slug: "village-voorea", title: "Voorea, a village of seed 26 (index 22), inland on a river", year: null },
  { seed: 42, index: 22, slug: "ruin-homaitani", title: "Homaitani, seed 42 (index 22), a ruin", year: null },
  { seed: 42, index: 0, slug: "capital-laukuwelua-an400", title: "Laukuwelua at An. 400, before its founding (seed 42, index 0)", year: 400 },
];
