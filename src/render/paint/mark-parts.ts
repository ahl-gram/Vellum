import type { Box, Pt } from "../geometry.ts";
import { roundTo } from "./arithmetic.ts";
import type { Part } from "./mark-faces.ts";
import { FAR_VIEW } from "./mark-far-view.ts";
import type { MarkKind } from "./mark-kinds.ts";
import { NEAR_VIEW } from "./mark-near-view.ts";

/** From this growth on a place is drawn house by house. It falls between the second depth and the third. */
const NEAR_FROM = 1.8;

const TENTHS = 10;

/** The parts of a place, from the furthest to the nearest. */
export const markParts = (kind: MarkKind, growth: number): ReadonlyArray<Part> => {
  const near = growth >= NEAR_FROM;
  const parts = near ? NEAR_VIEW[kind](true) : (FAR_VIEW[kind] ?? NEAR_VIEW[kind](false));
  return parts.toSorted((a, b) => b.near - a.near);
};

type Edges = { readonly left: number; readonly top: number; readonly right: number; readonly bottom: number };

const edgesOf = (points: ReadonlyArray<Pt>): Edges => ({
  left: Math.min(...points.map((p) => p.x)),
  top: Math.min(...points.map((p) => p.y)),
  right: Math.max(...points.map((p) => p.x)),
  bottom: Math.max(...points.map((p) => p.y)),
});

export const boxOf = (points: ReadonlyArray<Pt>): Box => {
  const { left, top, right, bottom } = edgesOf(points);
  return { x: left, y: top, w: right - left, h: bottom - top };
};

const markBox = (kind: MarkKind): Box => {
  const parts = [1, NEAR_FROM].flatMap((growth) => markParts(kind, growth));
  const { left, top, right, bottom } = edgesOf(parts.flatMap((part) => part.hull));
  const x = Math.floor(left * TENTHS) / TENTHS;
  const y = Math.floor(top * TENTHS) / TENTHS;
  return {
    x,
    y,
    w: roundTo(Math.ceil(right * TENTHS) / TENTHS - x, TENTHS),
    h: roundTo(Math.ceil(bottom * TENTHS) / TENTHS - y, TENTHS),
  };
};

/** What a name keeps out of, at a growth of 1 and from the settlement's point: the whole drawing with its flag, near view and far, out to the next tenth. */
export const MARK_BOX: Readonly<Record<MarkKind, Box>> = {
  capital: markBox("capital"),
  seat: markBox("seat"),
  town: markBox("town"),
  village: markBox("village"),
  hamlet: markBox("hamlet"),
  farmstead: markBox("farmstead"),
  mill: markBox("mill"),
  ruin: markBox("ruin"),
};
