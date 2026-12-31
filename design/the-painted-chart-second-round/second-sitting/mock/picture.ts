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
import { paintReeds } from "./reeds.ts";

export const FINENESS = 1.5;
export const QUALITY = 80;

export type Reed = { readonly x: number; readonly y: number; readonly k: number; readonly seed: number };
/** What this round lays into a picture beyond the shipped painter: reeds from the brush, less snow for a season, and more or fewer of the trees that stand alone. */
export type Extra = { readonly reeds?: ReadonlyArray<Reed>; readonly down?: number; /** Mountains, hills and trees seated already, so that a rough painting stands them where the fine one will. */ readonly seats?: ReturnType<typeof seatStamps>; readonly keep?: (tree: { readonly x: number; readonly y: number; readonly seed: number }) => boolean };
/** The shipped `paint` written out again with those laid in between its last tree and its finish. With nothing extra it gives the shipped picture byte for byte (probe/checks.ts). */
export function paintWith(reading: PaintReading, look: Look, view: PaintView, { reeds = [], down = 0, keep, seats: given }: Extra): Painting {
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
  const seats = given ?? seatStamps(reading, planes);
  const grounds = seats.map((seat) => canvas.at(pixelAt(raster, seat.x, seat.y)));
  seats.forEach((seat, i) => {
    if (seat.kind === "peak") drawPeak(canvas, look.paint, noises.a, { ...seat, snow: down === 0 ? seat.snow : Math.max(0.12, seat.snow - down) });
    else if (seat.kind === "hill") drawHill(canvas, look.paint, noises.a, seat, grounds[i]!);
    else if (keep === undefined || keep(seat)) drawTree(canvas, look.paint, noises.a, seat);
  });
  for (const r of reeds) paintReeds(canvas, look.paint, noises.a, r);
  return { w, h, rgb: finish(canvas, reading.sheet, shore, look.paint, noises) };
}

export const pictureOf = (reading: PaintReading, look: Look, zoom: number, scale = FINENESS, extra: Extra = {}): Painting =>
  look.snowDown === 0 && Object.keys(extra).length === 0 ? paint(reading, look.paint, { scale, zoom }) : paintWith(reading, look, { scale, zoom }, { down: look.snowDown, ...extra });

export const asJpeg = (p: Painting, quality = QUALITY): string => `data:image/jpeg;base64,${Buffer.from(encodeJpeg(p, quality)).toString("base64")}`;
