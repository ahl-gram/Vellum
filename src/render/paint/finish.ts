import { smoothstep } from "../../core/math.ts";
import { clamp01, mixRgb, type Rgb } from "./arithmetic.ts";
import type { Canvas } from "./canvas.ts";
import type { PaintLook } from "./look.ts";
import { fbm, type Noises } from "./noise.ts";
import type { PaintReading } from "./reading.ts";

const matted = (look: PaintLook, noises: Noises, x: number, y: number): Rgb => {
  const weave = fbm(noises.a, x / 23, y / 23, 3) * 0.16 + noises.c(x / 2.6, y / 2.6) * 0.05;
  return [
    look.mat[0] * (1 + weave) + weave * 14,
    look.mat[1] * (1 + weave) + weave * 14,
    look.mat[2] * (1 + weave) + weave * 14,
  ];
};

export const finish = (
  canvas: Canvas,
  { margin: m, widthPx, heightPx }: PaintReading["sheet"],
  shore: Float32Array,
  look: PaintLook,
  noises: Noises,
): Uint8Array => {
  const { w, h, scale: s } = canvas.raster;
  const rgb = new Uint8Array(w * h * 3);
  for (let py = 0; py < h; py++) {
    const y = (py + 0.5) / s;
    for (let px = 0; px < w; px++) {
      const x = (px + 0.5) / s;
      const i = px + py * w;
      const inX = Math.min(x - m, widthPx - m - x),
        inY = Math.min(y - m, heightPx - m - y);
      let colour: Rgb;
      if (Math.min(inX, inY) > 0) {
        const cloud = fbm(noises.b, x / 80, y / 80, 3);
        const ex = smoothstep(260, 0, inX),
          ey = smoothstep(230, 0, inY);
        const dark =
          clamp01((ex * ex * 0.75 + ey * ey * 0.75 + ex * ey * 0.9) * (1 + 0.55 * cloud)) *
          look.vignetteK *
          (shore[i]! > 0 ? 1 : 0.45);
        colour = mixRgb(canvas.at(i), look.vignette, dark);
      } else {
        colour = matted(look, noises, x, y);
      }
      const grain = (noises.c(x / 1.15, y / 1.15) * 0.7 + noises.a(x / 3.4, y / 1.7) * 0.5) * look.grain;
      const k = i * 3;
      rgb[k] = Math.max(0, Math.min(255, Math.round(colour[0] + grain)));
      rgb[k + 1] = Math.max(0, Math.min(255, Math.round(colour[1] + grain)));
      rgb[k + 2] = Math.max(0, Math.min(255, Math.round(colour[2] + grain)));
    }
  }
  return rgb;
};
