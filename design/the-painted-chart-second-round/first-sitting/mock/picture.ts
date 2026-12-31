// Issue #1616. The picture under a sheet: the shipped painter and the shipped encoder, at round one's fineness, one and a half times the sheet at quality 80.
import { makeCanvas } from "../../../src/render/paint/canvas.ts";
import { finish } from "../../../src/render/paint/finish.ts";
import { drawHill } from "../../../src/render/paint/hill.ts";
import { encodeJpeg } from "../../../src/render/paint/jpeg.ts";
import { landColour } from "../../../src/render/paint/land.ts";
import { mixRgb, type Rgb } from "../../../src/render/paint/arithmetic.ts";
import { noisesFor } from "../../../src/render/paint/noise.ts";
import { paint, type Painting } from "../../../src/render/paint/paint.ts";
import { drawPeak } from "../../../src/render/paint/peak.ts";
import { layPlanes } from "../../../src/render/paint/planes.ts";
import type { PaintReading } from "../../../src/render/paint/reading.ts";
import { risePlane } from "../../../src/render/paint/rise.ts";
import { seaColour } from "../../../src/render/paint/sea.ts";
import { seatStamps } from "../../../src/render/paint/seats.ts";
import { drawTree } from "../../../src/render/paint/tree.ts";
import { pixelAt, type PaintView } from "../../../src/render/paint/view.ts";
import type { Look } from "./looks.ts";

export const FINENESS = 1.5;
export const QUALITY = 80;

/** Stand-in: the shipped `paint` written out again with one number changed, how far down a mountain its snow comes, because the shipped look has none for a season. With `down` at 0 it gives the shipped picture byte for byte (checks.ts). */
export function paintSnowedDown(reading: PaintReading, look: Look, view: PaintView, down: number): Painting {
  const planes = layPlanes(reading, view);
  const { raster, cover, shore } = planes;
  const { w, h } = raster;
  const noises = noisesFor(reading.sheet.seed);
  const canvas = makeCanvas(raster);
  const sea = seaColour(planes, look.paint, noises);
  const land = landColour(reading, planes, risePlane(planes, noises), look.paint, noises);
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
    const i = px + py * w;
    const water: Rgb = cover[i]! < 1 ? sea(px, py) : [0, 0, 0];
    canvas.set(i, cover[i]! > 0 ? mixRgb(water, land(px, py), cover[i]!) : water);
  }
  const seats = seatStamps(reading, planes);
  const grounds = seats.map((seat) => canvas.at(pixelAt(raster, seat.x, seat.y)));
  seats.forEach((seat, i) => {
    if (seat.kind === "peak") drawPeak(canvas, look.paint, noises.a, { ...seat, snow: down === 0 ? seat.snow : Math.max(0.12, seat.snow - down) });
    else if (seat.kind === "hill") drawHill(canvas, look.paint, noises.a, seat, grounds[i]!);
    else drawTree(canvas, look.paint, noises.a, seat);
  });
  return { w, h, rgb: finish(canvas, reading.sheet, shore, look.paint, noises) };
}

export const pictureOf = (reading: PaintReading, look: Look, zoom: number, scale = FINENESS): Painting =>
  look.snowDown === 0 ? paint(reading, look.paint, { scale, zoom }) : paintSnowedDown(reading, look, { scale, zoom }, look.snowDown);

export const asJpeg = (p: Painting, quality = QUALITY): string => `data:image/jpeg;base64,${Buffer.from(encodeJpeg(p, quality)).toString("base64")}`;
