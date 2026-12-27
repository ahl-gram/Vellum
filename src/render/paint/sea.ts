import { lerp, smoothstep } from "../../core/math.ts";
import { clamp01, mixRgb, type Rgb } from "./arithmetic.ts";
import type { PaintLook, Stops } from "./look.ts";
import { fbm, type Noises } from "./noise.ts";
import type { Planes } from "./planes.ts";

const ramp = (stops: Stops, d: number): Rgb => {
  let i = 0;
  while (i < stops.length - 2 && d > stops[i + 1]![0]) i++;
  const [d0, a] = stops[i]!;
  const [d1, b] = stops[i + 1]!;
  const t = smoothstep(0, 1, (d - d0) / (d1 - d0)) * 0.5 + clamp01((d - d0) / (d1 - d0)) * 0.5;
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
};

export const seaColour = (planes: Planes, look: PaintLook, noises: Noises): ((px: number, py: number) => Rgb) => {
  const { w, scale: s, zoom } = planes.raster;
  const z = 1 / zoom;
  return (px, py) => {
    const x = (px + 0.5) / s,
      y = (py + 0.5) / s;
    const i = px + py * w;
    const off = Math.max(0, planes.shore[i]!);
    const cloud = fbm(noises.a, x / 105, y / 105, 4);
    const swell = fbm(noises.b, x / 26, y / 26, 3);
    const deep = Math.max(0, -planes.relief[i]!);
    const wd =
      Math.max(0, off * (1 + look.seaWarp * cloud) + 8 * swell * smoothstep(1, 22, off)) * z * (0.82 + 0.5 * deep);
    const [r, g, b] = ramp(look.sea, wd);
    const brush =
      noises.c((x + y * 0.35) / 34, (y - x * 0.35) / 5.5) * 0.35 +
      noises.b((x - y * 0.2) / 17, (y + x * 0.2) / 3.1) * 0.22;
    const m = 1 + look.seaMottle * (0.75 * cloud + 0.5 * swell + 0.42 * brush * smoothstep(3, 40, off));
    const surf = (centre: number, wide: number, k: number): number =>
      k *
      smoothstep(wide, 0, Math.abs(off - centre - 2.2 * swell)) *
      smoothstep(-0.25, 0.35, fbm(noises.c, x / 13, y / 13, 2) + 0.05);
    const foam =
      look.foamAlpha * Math.min(1, smoothstep(2.6, 0.4, off) * 0.9 + surf(6.4, 1.1, 0.55) + surf(12.5, 1.1, 0.32));
    return mixRgb([r * m, g * m, b * m], look.foam, foam);
  };
};
