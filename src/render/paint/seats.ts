import type { Planes } from "./planes.ts";
import type { PaintReading } from "./reading.ts";
import type { Seat } from "./seat.ts";

export const seatStamps: (reading: PaintReading, planes: Planes) => ReadonlyArray<Seat> = () => [];
