import type { PaintLook } from "./look.ts";
import type { PaintReading } from "./reading.ts";
import { rasterOf, type PaintView } from "./view.ts";

export type Painting = { readonly w: number; readonly h: number; readonly rgb: Uint8Array };

export const paint = (reading: PaintReading, _look: PaintLook, view: PaintView): Painting => {
  const { w, h } = rasterOf(reading.sheet, view);
  return { w, h, rgb: new Uint8Array(w * h * 3) };
};
