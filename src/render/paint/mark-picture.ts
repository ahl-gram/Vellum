import type { Box } from "../geometry.ts";
import type { Rgb } from "./arithmetic.ts";
import { makeClearCanvas } from "./clear-canvas.ts";
import { encodeClear } from "./clear-png.ts";
import type { PaintLook } from "./look.ts";
import { paintMark } from "./mark-brush.ts";
import type { FlaggedKind, MarkKind } from "./mark-kinds.ts";
import { MARK_BOX } from "./mark-parts.ts";
import { noisesFor } from "./noise.ts";

/** One kind as a map wears it. `growth` is its size against the whole map's; `fineness` is dots to a unit of a sheet 1500 wide. A capital and a realm seat fly their realm's colour, and no other kind has one. */
export type Mark = { readonly growth: number; readonly fineness: number } & (
  { readonly kind: FlaggedKind; readonly tint: Rgb } | { readonly kind: Exclude<MarkKind, FlaggedKind> }
);
/** `box` is where the picture lies, from the settlement's point and in units of a sheet 1500 wide. */
export type MarkPicture = { readonly png: Uint8Array; readonly box: Box };

/** The round's own room round a mark's box. The shade a capital, a realm seat or a town throws to the east runs past it and is cut there. */
const ROOM = 3.2;
const NOISE = 7;
const SEED = 3;

export const markPicture = (look: PaintLook, mark: Mark): MarkPicture => {
  const { kind, growth, fineness } = mark;
  const own = MARK_BOX[kind];
  const foot = { x: (ROOM - own.x) * growth, y: (ROOM - own.y) * growth };
  const w = Math.round((own.w + 2 * ROOM) * growth * fineness);
  const h = Math.round((own.h + 2 * ROOM) * growth * fineness);
  const canvas = makeClearCanvas({ w, h, scale: fineness, zoom: 1 });
  paintMark(canvas, look, noisesFor(NOISE).a, { kind, foot, growth, seed: SEED }, "tint" in mark ? mark.tint : null);
  return {
    png: encodeClear(canvas.picture()),
    box: { x: -foot.x, y: -foot.y, w: w / fineness, h: h / fineness },
  };
};
