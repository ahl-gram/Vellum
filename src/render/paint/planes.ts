import type { PaintReading } from "./reading.ts";
import { rasterOf, type PaintView, type Raster } from "./view.ts";

export type Planes = {
  readonly raster: Raster;
  readonly cover: Float32Array;
  readonly shore: Float32Array;
  readonly relief: Float32Array;
  readonly warmth: Float32Array;
  readonly growth: Int16Array;
  readonly woods: Float32Array;
  readonly sand: Float32Array;
  readonly rivers: Float32Array;
};

export const layPlanes = (reading: PaintReading, view: PaintView): Planes => {
  const raster = rasterOf(reading.sheet, view);
  const plane = (): Float32Array => new Float32Array(raster.w * raster.h);
  return {
    raster,
    cover: plane(),
    shore: plane(),
    relief: plane(),
    warmth: plane(),
    growth: new Int16Array(reading.sheet.gridW * reading.sheet.gridH),
    woods: plane(),
    sand: plane(),
    rivers: plane(),
  };
};
