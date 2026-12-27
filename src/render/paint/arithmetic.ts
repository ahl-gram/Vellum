import { clamp, lerp } from "../../core/math.ts";

export type Rgb = readonly [number, number, number];

export const clamp01 = (v: number): number => clamp(v, 0, 1);
export const len = (x: number, y: number): number => Math.sqrt(x * x + y * y);
export const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

export const roundTo = (value: number, step: number): number => Math.round(value * step) / step + 0;
