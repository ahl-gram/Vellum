import { smoothstep } from "../../core/math.ts";
import { fbm, ridged, type Noises } from "./noise.ts";
import type { Planes } from "./planes.ts";

export const risePlane = ({ raster, cover, relief }: Planes, noises: Noises): Float32Array => {
  const { w, h, scale: s, zoom } = raster;
  const rise = new Float32Array(w * h);
  const z = 1 / zoom;
  for (let py = 0; py < h; py++) {
    const y = (py + 0.5) / s;
    for (let px = 0; px < w; px++) {
      const x = (px + 0.5) / s;
      const i = px + py * w;
      if (cover[i]! <= 0.001) continue;
      const e = Math.max(0, relief[i]!);
      const rough = smoothstep(0.2, 0.6, e);
      rise[i] =
        e * 120 +
        rough *
          (ridged(noises.a, (x * z) / 38, (y * z) / 38, 3) * 17 +
            ridged(noises.b, (x * z) / 13, (y * z) / 13, 2) * (zoom > 1 ? 2.4 : 5)) *
          zoom +
        fbm(noises.c, (x * z) / 30, (y * z) / 30, 3) * 3.4 * zoom;
    }
  }
  return rise;
};

export const leanAt = (rise: Float32Array, { raster, cover }: Planes, px: number, py: number): number => {
  const { w, h, scale: s } = raster;
  const i = px + py * w;
  const right = px + 1 < w && cover[i + 1]! > 0.001 ? rise[i + 1]! : rise[i]!;
  const left = px > 0 && cover[i - 1]! > 0.001 ? rise[i - 1]! : rise[i]!;
  const down = py + 1 < h && cover[i + w]! > 0.001 ? rise[i + w]! : rise[i]!;
  const above = py > 0 && cover[i - w]! > 0.001 ? rise[i - w]! : rise[i]!;
  const hx = ((right - left) * s) / 2,
    hy = ((down - above) * s) / 2;
  return (0.6 * hx + 0.62 * hy + 0.5) / Math.sqrt(hx * hx + hy * hy + 1) / 0.5 - 1;
};
