import type { Box } from "./geometry.ts";

export type SeatMark = {
  readonly glyph: "castle" | "star";
  readonly box: Box;
  readonly halo: { readonly r: number; readonly lift: number };
  readonly featureNamesKeepOff: boolean;
};

/** The marks a capital or a realm seat may wear: `box` and `halo` are in units of the mark's drawing scale, measured from the settlement's point. */
export const SEAT_MARKS: Readonly<Record<SeatMark["glyph"], SeatMark>> = {
  castle: {
    glyph: "castle",
    box: { x: -5.5, y: -8, w: 11, h: 8 },
    halo: { r: 9.5, lift: 3.5 },
    featureNamesKeepOff: false,
  },
  star: {
    glyph: "star",
    box: { x: -6.5, y: -6.5, w: 13, h: 13 },
    halo: { r: 9, lift: 0 },
    featureNamesKeepOff: false,
  },
};
