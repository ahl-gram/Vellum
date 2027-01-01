import type { PaintLook } from "./paint/look.ts";
import { SEAT_MARKS } from "./seat-marks.ts";
import type { MapStyle } from "./style.ts";

type Inks = Partial<Pick<MapStyle, "ink" | "inkSoft" | "paper" | "labelColor" | "labelHalo" | "river">>;
/** The drawn parts that lie on another ground than the painted land, so wear other inks than the style's own. */
export type InkedPart = "openWater" | "panel" | "compass" | "margin" | "themeRiver";
type Weight = { readonly width: number; readonly opacity: number };
export type Casing = { readonly color: string; readonly extra: number; readonly opacity: number };

/** What a name on a painted sheet names, which decides its ink. */
export type NameKind = "place" | "realm" | "range" | "wood" | "water" | "sea" | "beast" | "compass";
/** `weight` widens or narrows both of a name's edges. */
type NameInk = { readonly fill: string; readonly edge: string; readonly weight: number };
type PlaceLetter = { readonly size: number; readonly spacing: number };

export type Lettering = {
  /** Both lie round every letter, half of each outside it. */
  readonly edge: Readonly<Record<"narrow" | "wide", Weight>>;
  readonly names: Readonly<Record<NameKind, NameInk>>;
  /** Capitals and small letters, on the room that `FONT_SIZE` gives the name in capitals alone. */
  readonly places: Readonly<Record<"capital" | "seat", PlaceLetter>>;
  readonly smallPrint: number;
};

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
  readonly lettering: Lettering;
  readonly rose: { readonly color: string; readonly opacity: number };
};

const DEEP_SEA: PaintLook = {
  sea: [
    [0, [159, 214, 196]],
    [4, [111, 179, 170]],
    [11, [67, 127, 128]],
    [26, [51, 104, 110]],
    [55, [42, 85, 96]],
    [100, [35, 71, 83]],
    [170, [27, 58, 70]],
    [300, [20, 45, 57]],
    [460, [15, 34, 44]],
  ],
  seaMottle: 0.42,
  seaWarp: 0.7,
  foam: [191, 230, 211],
  foamAlpha: 0.55,
  sand: [205, 181, 124],
  sandCold: [195, 204, 196],
  ground: [
    { base: [143, 145, 72], deep: [107, 111, 54], lit: [179, 176, 104] },
    { base: [194, 168, 105], deep: [156, 132, 77], lit: [220, 198, 142] },
    { base: [111, 127, 69], deep: [79, 97, 56], lit: [143, 154, 90] },
    { base: [165, 167, 141], deep: [131, 135, 113], lit: [201, 202, 178] },
    { base: [116, 121, 74], deep: [85, 94, 60], lit: [149, 151, 96] },
    { base: [168, 149, 83], deep: [130, 115, 61], lit: [200, 181, 116] },
    { base: [140, 148, 65], deep: [104, 116, 51], lit: [176, 178, 92] },
    { base: [154, 142, 74], deep: [117, 108, 56], lit: [187, 173, 105] },
    { base: [109, 125, 56], deep: [77, 96, 45], lit: [143, 154, 79] },
    { base: [84, 112, 58], deep: [59, 86, 47], lit: [119, 143, 78] },
    { base: [177, 151, 79], deep: [139, 117, 58], lit: [208, 184, 115] },
    { base: [201, 170, 106], deep: [166, 133, 75], lit: [226, 200, 143] },
    { base: [95, 120, 54], deep: [67, 89, 43], lit: [130, 149, 76] },
    { base: [72, 106, 52], deep: [49, 80, 42], lit: [109, 137, 71] },
    { base: [141, 122, 88], deep: [106, 90, 66], lit: [174, 155, 118] },
    { base: [221, 224, 218], deep: [170, 184, 191], lit: [247, 247, 240] },
  ],
  mottle: 1,
  rock: { lit: [201, 171, 128], mid: [134, 103, 74], shade: [63, 47, 44], ink: [27, 20, 19] },
  snow: { lit: [248, 246, 236], shade: [126, 152, 171] },
  wood: {
    under: [42, 58, 34],
    round: { dark: [28, 44, 23], mid: [61, 83, 37], lit: [120, 134, 61] },
    pine: { dark: [18, 39, 33], mid: [38, 67, 47], lit: [86, 112, 74] },
    palm: { dark: [23, 51, 27], mid: [50, 86, 39], lit: [122, 143, 64] },
  },
  sun: [243, 223, 166],
  sunK: 0.5,
  dusk: [22, 22, 31],
  duskK: 0.8,
  river: [79, 152, 160],
  riverLit: [165, 214, 208],
  bank: [38, 50, 31],
  mat: [6, 13, 18],
  vignette: [1, 4, 6],
  vignetteK: 0.66,
  grain: 6,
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
  paint: {
    look: DEEP_SEA,
    sea: "deep sea",
    margin: "#060d12",
    coast: { width: 1.5, opacity: 0.9 },
    roadCasing: {
      paint: { color: "#e8cf9c", extra: 1.7, opacity: 0.6 },
      theme: { color: "#20160c", extra: 1.7, opacity: 0.6 },
    },
    borderCasing: { color: "#e8cf9c", extra: 1.9, opacity: 0.5 },
    realmBands: [
      { width: 17, opacity: 0.18 },
      { width: 10.5, opacity: 0.216 },
      { width: 5, opacity: 0.252 },
    ],
    inks: {
      openWater: { ink: "#9cc4bb", inkSoft: "#9cc4bb", paper: "#16323b" },
      panel: { labelColor: "#1b120a", labelHalo: "#ead8ae", river: "#4f98a0" },
      compass: { ink: "#fbf2d8", paper: "#060a08" },
      margin: { ink: "#a88a54", inkSoft: "#dcc286" },
      themeRiver: { river: "#4f98a0" },
    },
    lettering: {
      edge: { narrow: { width: 3.8, opacity: 0.9 }, wide: { width: 7.4, opacity: 0.3 } },
      names: {
        place: { fill: "#fbf2d8", edge: "#060a08", weight: 1 },
        realm: { fill: "#f0c35a", edge: "#060a08", weight: 1.2 },
        range: { fill: "#fbf2d8", edge: "#060a08", weight: 1.15 },
        wood: { fill: "#fbf2d8", edge: "#060a08", weight: 0.96 },
        water: { fill: "#d4f2ee", edge: "#041318", weight: 0.96 },
        sea: { fill: "#dcefe8", edge: "#03141b", weight: 1.2 },
        beast: { fill: "#dcefe8", edge: "#03141b", weight: 1 },
        compass: { fill: "#fbf2d8", edge: "#060a08", weight: 1 },
      },
      places: { capital: { size: 22, spacing: 0.3 }, seat: { size: 16, spacing: 0.2 } },
      smallPrint: 0.35,
    },
    rose: { color: "#02070b", opacity: 0.66 },
  },
};
