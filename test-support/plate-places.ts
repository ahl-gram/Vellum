import { buildProspectInput } from "../src/prospect/input.ts";
import type { Box } from "../src/prospect/birdseye/types.ts";
import { worldFor } from "./seed-worlds.ts";

export const places = (seed: number) => {
  const w = worldFor(seed);
  return w.settlements.flatMap((_, index) => {
    const input = buildProspectInput(w, index);
    return input.kind === "hamlet" ? [] : [{ w, index, input, year: w.title.year }];
  });
};

export const meets = (a: Box, b: Box): boolean =>
  Math.min(a.x1, b.x1) > Math.max(a.x0, b.x0) && Math.min(a.y1, b.y1) > Math.max(a.y0, b.y0);
