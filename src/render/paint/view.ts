import { clamp } from "../../core/math.ts";
import type { PaintReading } from "./reading.ts";

export type PaintView = { readonly scale: number; readonly zoom: number };
export type Raster = PaintView & { readonly w: number; readonly h: number };

export const rasterOf = (sheet: PaintReading["sheet"], view: PaintView): Raster => ({
  ...view,
  w: Math.round(sheet.widthPx * view.scale),
  h: Math.round(sheet.heightPx * view.scale),
});

export const pixelAt = (raster: Raster, x: number, y: number): number =>
  clamp(Math.floor(x * raster.scale), 0, raster.w - 1) +
  clamp(Math.floor(y * raster.scale), 0, raster.h - 1) * raster.w;
