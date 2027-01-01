import type { Box } from "../geometry.ts";
import type { MarkKind } from "./mark-kinds.ts";

const NOTHING: Box = { x: 0, y: 0, w: 0, h: 0 };

export const markParts: (kind: MarkKind, growth: number) => ReadonlyArray<never> = () => [];
export const MARK_BOX: Readonly<Record<MarkKind, Box>> = {
  capital: NOTHING,
  seat: NOTHING,
  town: NOTHING,
  village: NOTHING,
  hamlet: NOTHING,
  farmstead: NOTHING,
  mill: NOTHING,
  ruin: NOTHING,
};
