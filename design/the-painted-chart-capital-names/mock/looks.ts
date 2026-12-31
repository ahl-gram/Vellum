// Issue #1616. Round one's three palettes over the shipped painter (src/render/paint/): `paint` is exactly what that painter reads, and everything beside it is this round's, for the lines, the letters and the panels laid over the picture.
import type { PaintLook } from "../../../src/render/paint/look.ts";
import type { Rgb } from "../../../src/render/paint/arithmetic.ts";
import { LOOKS as ONE, type Look as OneLook } from "./looks-round-one.ts";

/** `body` thickens the letter in its own colour, in sheet units across the stroke: a dark letter on a pale edge is mostly half-tone at a name's size, and no edge can mend that. */
export type Letter = { readonly fill: string; readonly edge: string; readonly body?: number };
export type Look = {
  readonly id: string;
  readonly key: "bright" | "deep" | "limned";
  readonly title: string;
  readonly paint: PaintLook;
  /** How much further down its slopes a season lets a mountain's snow come. The shipped painter has no number for it. */
  readonly snowDown: number;
  readonly rose: string; readonly roseO: number;
  readonly panel: { readonly fair: string; readonly aged: string; readonly ink: string; readonly soft: string };
  /** A name on the land, a name for water that lies on or beside land, and the sea's own names. */
  readonly land: Letter; readonly water: Letter; readonly sea: Letter;
  readonly line: { readonly coast: string; readonly coastO: number; readonly road: string; readonly roadCase: string; readonly border: string; readonly borderCase: string; readonly beast: string; readonly beastPaper: string };
  readonly frame: { readonly line: string; readonly words: string };
  readonly wash: number;
};

const css = ([r, g, b]: Rgb): string => `rgb(${r} ${g} ${b})`;
const paintOf = (l: OneLook): PaintLook => ({
  sea: l.sea, seaMottle: l.seaMottle, seaWarp: l.seaWarp, foam: l.foam, foamAlpha: l.foamAlpha, sand: l.sand, sandCold: l.sandCold, ground: l.ground, mottle: l.mottle,
  rock: l.rock, snow: l.snow, wood: l.wood, sun: l.sun, sunK: l.sunK, dusk: l.dusk, duskK: l.duskK, river: l.river, riverLit: l.riverLit, bank: l.bank, mat: l.mat, vignette: l.vignette, vignetteK: l.vignetteK, grain: l.grain,
});
type Own = Pick<Look, "panel" | "land" | "water" | "sea" | "wash"> & { readonly frameWords: string; readonly beast?: string };
const lookFrom = (l: OneLook, own: Own): Look => ({
  id: l.id, key: l.id.startsWith("bright") ? "bright" : l.id.startsWith("deep") ? "deep" : "limned", title: l.title, paint: paintOf(l), snowDown: l.snowDown ?? 0, rose: css(l.rose), roseO: l.roseK, panel: own.panel, land: own.land, water: own.water, sea: own.sea, wash: own.wash,
  line: { coast: l.vector.coast, coastO: l.vector.coastOpacity, road: l.vector.road, roadCase: l.vector.roadCase, border: l.vector.border, borderCase: l.vector.borderCase, beast: own.beast ?? l.vector.beastInk, beastPaper: l.vector.beastPaper },
  frame: { line: l.vector.frame, words: own.frameWords },
});

const BRIGHT: Own = {
  panel: { fair: "#f8ebc9", aged: "#dcbb84", ink: "#22140a", soft: "#35210f" },
  land: { fill: "#fffbee", edge: "#0f1a13" }, water: { fill: "#e6fdff", edge: "#07222e" }, sea: { fill: "#f6fffc", edge: "#062838" }, wash: 1, frameWords: "#efd796",
};
const DEEP: Own = {
  panel: { fair: "#ead8ae", aged: "#b8935c", ink: "#1b120a", soft: "#2a1c0c" },
  land: { fill: "#fbf2d8", edge: "#060a08" }, water: { fill: "#d4f2ee", edge: "#041318" }, sea: { fill: "#dcefe8", edge: "#03141b" }, wash: 0.9, frameWords: "#dcc286",
};
const LIMNED: Own = {
  panel: { fair: "#fdf4db", aged: "#e6cc99", ink: "#2c1a0c", soft: "#3d2611" },
  land: { fill: "#1c0e05", edge: "#fffcf0", body: 0.35 }, water: { fill: "#f2fbf8", edge: "#123d4c" }, sea: { fill: "#fbfaf0", edge: "#1d4a55" }, wash: 1, frameWords: "#33200e", beast: "#1d4a55",
};

export const lookOf = (l: OneLook): Look => lookFrom(l, l.id.startsWith("bright") ? BRIGHT : l.id.startsWith("deep") ? DEEP : LIMNED);
export const LOOKS = { bright: lookOf(ONE.bright), deep: lookOf(ONE.deep), limned: lookOf(ONE.limned) } as const;
export type LookId = keyof typeof LOOKS;
export { ONE };
