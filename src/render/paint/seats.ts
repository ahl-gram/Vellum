import { createRng } from "../../core/rng.ts";
import type { Planes } from "./planes.ts";
import type { PaintReading } from "./reading.ts";
import type { Seat } from "./seat.ts";
import { seatHeights } from "./seat-heights.ts";
import { seatTrees } from "./seat-trees.ts";

export const seatStamps = (reading: PaintReading, planes: Planes): ReadonlyArray<Seat> => {
  const rng = createRng(reading.sheet.seed).fork("paint-stamps");
  return [...seatHeights(reading, planes, rng), ...seatTrees(reading, planes, rng)].toSorted(
    (a, b) => a.y - b.y || a.x - b.x,
  );
};
