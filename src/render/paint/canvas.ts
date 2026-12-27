import { lerp } from "../../core/math.ts";
import type { Rgb } from "./arithmetic.ts";
import type { Raster } from "./view.ts";

export type Canvas = {
  readonly raster: Raster;
  at(i: number): Rgb;
  set(i: number, colour: Rgb): void;
  lay(i: number, colour: Rgb, share: number): void;
};

export type Pool = { readonly x: number; readonly y: number; readonly rx: number; readonly ry: number };

export const makeCanvas = (raster: Raster): Canvas => {
  const red = new Float32Array(raster.w * raster.h);
  const green = new Float32Array(raster.w * raster.h);
  const blue = new Float32Array(raster.w * raster.h);
  return {
    raster,
    at: (i) => [red[i]!, green[i]!, blue[i]!],
    set(i, [r, g, b]) {
      red[i] = r;
      green[i] = g;
      blue[i] = b;
    },
    lay(i, [r, g, b], share) {
      red[i] = lerp(red[i]!, r, share);
      green[i] = lerp(green[i]!, g, share);
      blue[i] = lerp(blue[i]!, b, share);
    },
  };
};

export const castShadow = (canvas: Canvas, { x, y, rx, ry }: Pool, ink: Rgb, share: number): void => {
  const { w, h, scale: s } = canvas.raster;
  const x0 = Math.max(0, Math.floor((x - rx) * s)),
    x1 = Math.min(w - 1, Math.ceil((x + rx) * s));
  const y0 = Math.max(0, Math.floor((y - ry) * s)),
    y1 = Math.min(h - 1, Math.ceil((y + ry) * s));
  for (let py = y0; py <= y1; py++) {
    const v = (py / s - y) / ry;
    for (let px = x0; px <= x1; px++) {
      const u = (px / s - x) / rx;
      const d = u * u + v * v;
      if (d < 1) canvas.lay(px + py * w, ink, share * (1 - d) * (1 - d));
    }
  }
};
