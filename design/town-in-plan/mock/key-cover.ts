// Issue #1492 round, second pass: what a key panel covers on a plan plate, counted as a reader sees it: the houses with any corner under the panel, and the key numbers whose haloed box meets it. Shared by key-arms.ts and key-census.ts.
import type { Box } from "../../../src/prospect/birdseye/types.ts";
import type { EngravedPlan } from "./plan-plate.ts";

const inside = (p: { x: number; y: number }, b: Box): boolean => p.x > b.x0 && p.x < b.x1 && p.y > b.y0 && p.y < b.y1;
const meets = (a: Box, b: Box): boolean => !(a.x1 <= b.x0 || b.x1 <= a.x0 || a.y1 <= b.y0 || b.y1 <= a.y0);

export function covered(p: EngravedPlan): { houses: number; numerals: number } {
  const b = p.keyBox;
  if (b === null) return { houses: 0, numerals: 0 };
  return {
    houses: (p.geometry.town?.houses ?? []).filter((q) => q.some((c) => inside(c, b))).length,
    numerals: p.tags.filter((t) => meets(t.box, b)).length,
  };
}

// The Chart Table's label band over a cutting, as a plate unit from the top: the band stands from this line to the plate's foot.
export function underBand(p: EngravedPlan, top: number): number {
  return (p.geometry.town?.houses ?? []).filter((q) => q.reduce((y, c) => y + c.y, 0) / q.length > top).length;
}
