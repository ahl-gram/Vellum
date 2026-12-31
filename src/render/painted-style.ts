import type { PaintLook } from "./paint/look.ts";
import { SEAT_MARKS } from "./seat-marks.ts";
import type { MapStyle } from "./style.ts";

type Inks = Partial<Pick<MapStyle, "ink" | "inkSoft" | "paper" | "labelColor" | "labelHalo" | "river">>;
/** The drawn parts that lie on another ground than the painted land, so wear other inks than the style's own. */
export type InkedPart = "openWater" | "panel" | "compass" | "margin" | "themeRiver";
type Weight = { readonly width: number; readonly opacity: number };
export type Casing = { readonly color: string; readonly extra: number; readonly opacity: number };

/** A painted sheet's own dress: the look its paint wears, and what the drawn layers over it are inked with. Widths are in units of a 1500 sheet. */
export type PaintDress = {
  readonly look: PaintLook;
  readonly sea: string;
  readonly margin: string;
  readonly coast: Weight;
  readonly roadCasing: Readonly<Record<"paint" | "theme", Casing>>;
  readonly borderCasing: Casing;
  readonly realmBands: ReadonlyArray<Weight>;
  readonly inks: Readonly<Record<InkedPart, Inks>>;
};

export const PAINTED: MapStyle = {
  name: "painted",
  paper: "#ead8ae",
  ink: "#1b120a",
  inkSoft: "#2a1c0c",
  ocean: "#d9e2d2",
  oceanDeep: null,
  waterline: "#a3b8a3",
  coastStroke: "#0b1613",
  land: "#ead8ae",
  hypsometric: null,
  contourStroke: null,
  river: "#d4f2ee",
  road: "#e9cf97",
  casedRoads: false,
  borderStroke: "#160a07",
  borderWidth: 1.9,
  borderDash: [7, 4, 0.6, 4],
  borderOpacity: 0.95,
  labelColor: "#fbf2d8",
  labelHalo: "#060a08",
  fontFamily: "'Iowan Old Style', 'Palatino', 'Georgia', serif",
  fontFamilyTitle: "'Iowan Old Style', 'Palatino', 'Georgia', serif",
  glyphs: true,
  parchmentTexture: false,
  seaDecorations: true,
  rhumbLines: false,
  politicalTints: true,
  shoalTint: null,
  soundings: false,
  winds: false,
  currents: false,
  realmTints: ["#d4553f", "#3f8f5a", "#e0a52f", "#3f73b5", "#a05aa8", "#2f9c98", "#7a8a2c"],
  realmWash: 0.11,
  realmKeyStroke: "#8a6a4a",
  monochrome: false,
  seatMark: SEAT_MARKS.castle,
  limner: null,
  ribbonLimner: null,
  paint: null,
};
