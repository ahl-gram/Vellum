// Issue #1611: ways to tell a capital's name from its realm's. An arm is the lettering of three names, a capital's, another realm's seat's and a realm's; everything else on a sheet is left alone. `now.arm` is the one being drawn.
import { STYLES, type StyleName } from "../../../src/render/style.ts";
import type { LookId } from "./looks.ts";

/** One kind of place's name: its size in sheet units on a whole map and on a close-up, whether it is all capitals, its weight and the space between its letters. */
export type PlaceType = { readonly whole: number; readonly close: number; readonly caps: boolean; readonly bold: boolean; readonly ls: number; /** The lettering whose room on the sheet it takes, where that is not its own: a narrower name can keep the ground it had, and then no other name moves. */ readonly room?: PlaceType };
export type RealmType = {
  /** Named as the engine writes it. The chart's own faces have a regular and a bold and nothing between, so 600 is drawn bold. */
  readonly weight: 400 | 600 | 700 | "as drawn";
  /** "own" is the face the chart writes every name in; "other" the other of the two faces the four styles name, a plain sans on a serif chart and the serif on the topographic; "plate" the prospect plate's capitals, drawn as outlines. */
  readonly face: "own" | "other" | "plate";
  readonly slant: boolean;
  /** Its own ink, or the ink every name has. */
  readonly ink: "name" | "own";
  /** How much larger, or how much smaller, its realm's name must be than its capital's; null where the two may be alike. */
  readonly step: number | null;
};
export type Arm = { readonly id: string; readonly capital: PlaceType; readonly seat: PlaceType; readonly realm: RealmType };

export const CONTROL: Arm = {
  id: "as-ruled",
  capital: { whole: 19, close: 24, caps: true, bold: true, ls: 0.8 },
  seat: { whole: 14, close: 20, caps: true, bold: false, ls: 0.5 },
  realm: { weight: "as drawn", face: "own", slant: false, ink: "name", step: null },
};
const with_ = (id: string, over: { capital?: Partial<PlaceType>; seat?: Partial<PlaceType>; realm?: Partial<RealmType> }): Arm => ({ id, capital: { ...CONTROL.capital, ...over.capital }, seat: { ...CONTROL.seat, ...over.seat }, realm: { ...CONTROL.realm, ...over.realm } });
const SMALL = { capital: { whole: 22, close: 28, caps: false, ls: 0.3, room: CONTROL.capital }, seat: { whole: 16, close: 23, caps: false, ls: 0.2, room: CONTROL.seat } };
export const ARMS = {
  "as-ruled": CONTROL,
  small: with_("small", { ...SMALL }),
  sans: with_("sans", { realm: { face: "other" } }),
  ink: with_("ink", { realm: { ink: "own" } }),
  size: with_("size", { capital: { whole: 21, close: 26.5 }, realm: { step: 1.25 } }),
  plate: with_("plate", { realm: { face: "plate" } }),
  light: with_("light", { realm: { weight: 400 } }),
  slant: with_("slant", { realm: { slant: true } }),
  "small-ink": with_("small-ink", { ...SMALL, realm: { ink: "own" } }),
} as const satisfies Record<string, Arm>;
export type ArmId = keyof typeof ARMS;
export const now: { arm: Arm } = { arm: CONTROL };
export function under<T>(id: ArmId, draw: () => T): T { const was = now.arm; now.arm = ARMS[id]; try { return draw(); } finally { now.arm = was; } }

export const typeOf = (tier: "capital" | "seat"): PlaceType => now.arm[tier];
export const roomOf = (tier: "capital" | "seat"): PlaceType => now.arm[tier].room ?? now.arm[tier];
/** Whether a realm's name may be set at this size beside a capital of that size. */
export const apart = (fs: number, capital: number): boolean => { const s = now.arm.realm.step; return s === null || fs >= capital * s || fs * s <= capital; };

/** The realm's own ink, one to a dress. Every one of them is a value picked for this picture. */
export const REALM_INK: Readonly<Record<LookId | StyleName, string>> = { deep: "#f0c35a", bright: "#ffd66b", limned: "#8a1f10", antique: "#74170d", topographic: "#861230", ink: "#5a5246", nautical: "#7d1538" };
/** The face a realm's name is set in, given the one the chart writes in. */
export const realmFace = (own: string): string => (now.arm.realm.face !== "other" ? own : own === STYLES.topographic.fontFamily ? STYLES.antique.fontFamily : STYLES.topographic.fontFamily);
