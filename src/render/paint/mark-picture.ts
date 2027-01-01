import type { Box } from "../geometry.ts";
import type { Rgb } from "./arithmetic.ts";
import { encodeClear } from "./clear-png.ts";
import type { PaintLook } from "./look.ts";
import type { FlaggedKind, MarkKind } from "./mark-kinds.ts";

/** One kind as a map wears it. `growth` is its size against the whole map's; `fineness` is dots to a unit of a sheet 1500 wide. A capital and a realm seat fly their realm's colour, and no other kind has one. */
export type Mark = { readonly growth: number; readonly fineness: number } & (
  { readonly kind: FlaggedKind; readonly tint: Rgb } | { readonly kind: Exclude<MarkKind, FlaggedKind> }
);
/** `box` is where the picture lies, from the settlement's point and in units of a sheet 1500 wide. */
export type MarkPicture = { readonly png: Uint8Array; readonly box: Box };

export const markPicture: (look: PaintLook, mark: Mark) => MarkPicture = () => ({
  png: encodeClear({ w: 1, h: 1, rgba: new Uint8Array(4) }),
  box: { x: 0, y: 0, w: 1, h: 1 },
});
