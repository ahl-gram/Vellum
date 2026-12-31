// The two helpers round one's palettes and seasons were written with.
import type { Rgb } from "../../../src/render/paint/arithmetic.ts";
export type { Rgb };
export { mixRgb } from "../../../src/render/paint/arithmetic.ts";
export const hex = (h: string): Rgb => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
