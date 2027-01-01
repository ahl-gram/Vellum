import { mixRgb, type Rgb } from "./arithmetic.ts";
import { makeCanvas, type Canvas } from "./canvas.ts";
import { finish } from "./finish.ts";
import { drawHill } from "./hill.ts";
import { landColour } from "./land.ts";
import type { PaintLook } from "./look.ts";
import { noisesFor, type Noise } from "./noise.ts";
import { drawPeak } from "./peak.ts";
import { layPlanes } from "./planes.ts";
import type { PaintReading } from "./reading.ts";
import { drawReeds } from "./reeds.ts";
import { risePlane } from "./rise.ts";
import { seaColour } from "./sea.ts";
import type { Seat } from "./seat.ts";
import { seatStamps } from "./seats.ts";
import { drawTree } from "./tree.ts";
import { pixelAt, type PaintView } from "./view.ts";

export type Painting = { readonly w: number; readonly h: number; readonly rgb: Uint8Array };

const stamp = (canvas: Canvas, look: PaintLook, n: Noise, seat: Seat, ground: Rgb): void => {
  if (seat.kind === "peak") drawPeak(canvas, look, n, seat);
  else if (seat.kind === "hill") drawHill(canvas, look, n, seat, ground);
  else drawTree(canvas, look, n, seat);
};

export const paint = (reading: PaintReading, look: PaintLook, view: PaintView): Painting => {
  const planes = layPlanes(reading, view);
  const { raster, cover, shore } = planes;
  const { w, h } = raster;
  const noises = noisesFor(reading.sheet.seed);
  const canvas = makeCanvas(raster);
  const sea = seaColour(planes, look, noises);
  const land = landColour(reading, planes, risePlane(planes, noises), look, noises);
  for (let py = 0; py < h; py++) {
    for (let px = 0; px < w; px++) {
      const i = px + py * w;
      const water: Rgb = cover[i]! < 1 ? sea(px, py) : [0, 0, 0];
      canvas.set(i, cover[i]! > 0 ? mixRgb(water, land(px, py), cover[i]!) : water);
    }
  }
  const seats = seatStamps(reading, planes);
  const grounds = seats.map((seat) => canvas.at(pixelAt(raster, seat.x, seat.y)));
  seats.forEach((seat, i) => stamp(canvas, look, noises.a, seat, grounds[i]!));
  for (const reeds of reading.reeds) drawReeds(canvas, look, noises.a, reeds);
  return { w, h, rgb: finish(canvas, reading.sheet, shore, look, noises) };
};
