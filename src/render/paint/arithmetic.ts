export type Rgb = readonly [number, number, number];

export const roundTo = (value: number, step: number): number => Math.round(value * step) / step + 0;
