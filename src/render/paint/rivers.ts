import { lerp, smoothstep } from "../../core/math.ts";
import { chaikinSmooth } from "../../terrain/polyline.ts";
import { clamp01, len } from "./arithmetic.ts";
import type { PaintReading } from "./reading.ts";
import type { Raster } from "./view.ts";

type Reach = {
  readonly a: readonly [number, number];
  readonly b: readonly [number, number];
  readonly aw: number;
  readonly bw: number;
};

export const riverPlane = (reading: PaintReading, raster: Raster): Float32Array => {
  const { w, h, scale: s, zoom } = raster;
  const reach = 12 * zoom;
  const out = new Float32Array(w * h).fill(999);
  const widthScale = (reading.sheet.cell / 4.3) * (1 + (zoom - 1) * 0.3);
  const carve = ({ a: [ax, ay], b: [bx, by], aw, bw }: Reach): void => {
    const dx = bx - ax,
      dy = by - ay;
    const l2 = dx * dx + dy * dy;
    const pad = reach + Math.max(aw, bw);
    const x0 = Math.max(0, Math.floor((Math.min(ax, bx) - pad) * s)),
      x1 = Math.min(w - 1, Math.ceil((Math.max(ax, bx) + pad) * s));
    const y0 = Math.max(0, Math.floor((Math.min(ay, by) - pad) * s)),
      y1 = Math.min(h - 1, Math.ceil((Math.max(ay, by) + pad) * s));
    for (let py = y0; py <= y1; py++) {
      for (let px = x0; px <= x1; px++) {
        const qx = (px + 0.5) / s - ax,
          qy = (py + 0.5) / s - ay;
        const t = l2 === 0 ? 0 : clamp01((qx * dx + qy * dy) / l2);
        const d = len(qx - t * dx, qy - t * dy) - lerp(aw, bw, t) / 2;
        const k = px + py * w;
        if (d < out[k]!) out[k] = d;
      }
    }
  };
  for (const river of reading.rivers) {
    const places = chaikinSmooth(
      river.map(([x, y]) => [x, y] as const),
      false,
      2,
    );
    const widths = chaikinSmooth(
      river.map(([, , root]) => [Math.min(7.2, Math.max(1.5, 0.9 + root * 0.085)) * widthScale, 0] as const),
      false,
      2,
    );
    const taper = (i: number): number => 0.35 + 0.65 * smoothstep(0, Math.min(26, places.length * 0.5) * zoom, i);
    for (let i = 0; i + 1 < places.length; i++)
      carve({
        a: places[i]!,
        b: places[i + 1]!,
        aw: widths[i]![0] * taper(i),
        bw: widths[i + 1]![0] * taper(i + 1),
      });
  }
  return out;
};
