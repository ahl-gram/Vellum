import { loneTree, type Part } from "./mark-faces.ts";
import type { MarkKind } from "./mark-kinds.ts";
import { pennant } from "./mark-pieces.ts";
import { curtain, house, keep, tower } from "./mark-solids.ts";

const fine = false;

/** What stands where a place is a few dots across: the near view's outline, held by fewer and larger houses. The three kinds that are missing look the same from afar. */
export const FAR_VIEW: Readonly<Partial<Record<MarkKind, ReadonlyArray<Part>>>> = {
  capital: [
    keep({ x: -1.6, y: 6.2, wide: 6, deep: 5.4, high: 13.2, turn: 1 }, fine),
    tower({ x: 3.4, y: 6, r: 1.8, high: 16.6, roof: 5.6 }, fine),
    tower({ x: -6.2, y: 6.6, r: 1.6, high: 10.4, roof: 4.2 }, fine),
    house({ x: -5.4, y: 2, long: 4.6, deep: 3, high: 3.4, roof: 2.4, turn: 1, tone: 0.06 }, fine),
    house({ x: 0.4, y: 1.6, long: 3.4, deep: 3, high: 3.4, roof: 2.5, turn: 4 }, fine),
    house({ x: 6, y: 2.4, long: 4.8, deep: 3, high: 3.2, roof: 2.4, turn: 15, tone: -0.04 }, fine),
    curtain({ from: [-12, 2.8], to: [-6.9, -2.8], high: 3.6, near: -1.5 }, fine),
    curtain({ from: [5.9, -3.5], to: [12, 2.2], high: 3.6, near: -1.5 }, fine),
    curtain({ from: [-6.9, -2.8], to: [5.9, -3.5], high: 3.6, gate: 0.44, near: -3.4 }, fine),
    tower({ x: -11.7, y: 2.7, r: 1.6, high: 5.6 }, fine),
    tower({ x: 11.6, y: 2.2, r: 1.6, high: 5.4 }, fine),
    tower({ x: -6.8, y: -2.7, r: 1.8, high: 6, roof: 3.4, tone: 0.02 }, fine),
    tower({ x: 5.9, y: -3.4, r: 1.8, high: 5.8 }, fine),
    pennant(3.4, -25.6, 6, 1.7),
  ],
  seat: [
    keep({ x: -1.6, y: 3.8, wide: 5.2, deep: 4.8, high: 9, turn: 1 }, fine),
    tower({ x: 3.1, y: 3.4, r: 1.65, high: 11.4, roof: 4.6 }, fine),
    house({ x: 5.6, y: 1.8, long: 3.2, deep: 2.6, high: 2.4, roof: 2, turn: 4 }, fine),
    curtain({ from: [-8.8, 2.2], to: [-4.9, -2.2], high: 3, near: -1 }, fine),
    curtain({ from: [4.2, -2.9], to: [8.8, 1.7], high: 3, near: -1 }, fine),
    curtain({ from: [-4.9, -2.2], to: [4.2, -2.9], high: 3, gate: 0.46, near: -2.9 }, fine),
    tower({ x: -8.4, y: 2.1, r: 1.4, high: 4.8 }, fine),
    tower({ x: 8.4, y: 1.7, r: 1.4, high: 4.6 }, fine),
    tower({ x: -4.8, y: -2.1, r: 1.6, high: 5, roof: 3 }, fine),
    tower({ x: 4.2, y: -2.8, r: 1.6, high: 4.8 }, fine),
    pennant(3.1, -18.7, 5.4, 1.7),
  ],
  town: [
    house(
      { x: 1.6, y: 4.6, long: 4.4, deep: 2.6, high: 3, roof: 2.2, turn: 0, material: "slate", walls: "stone" },
      fine,
    ),
    tower({ x: -1.4, y: 4.4, r: 1.1, high: 6.2, roof: 5.2 }, fine),
    house({ x: -5.4, y: 3.6, long: 4.2, deep: 2.8, high: 2.1, roof: 2.2, turn: 1, material: "brown" }, fine),
    house({ x: 6, y: 3.2, long: 3.2, deep: 2.8, high: 2.1, roof: 2.2, turn: 4 }, fine),
    house({ x: -5.7, y: -0.7, long: 3.2, deep: 2.8, high: 2.1, roof: 2.2, turn: 4, tone: 0.03 }, fine),
    house({ x: -0.6, y: -1.6, long: 4.3, deep: 2.8, high: 2.2, roof: 2.3, turn: 0, tone: 0.06 }, fine),
    house({ x: 5, y: -1.1, long: 4, deep: 2.8, high: 2, roof: 2.2, turn: 15, tone: -0.02 }, fine),
  ],
  village: [
    loneTree(-0.6, 3.6, 1.3),
    house({ x: -4.1, y: 2.9, long: 4.2, deep: 2.7, high: 1.8, roof: 2.1, turn: 1, material: "brown" }, fine),
    house({ x: 4.2, y: 2.7, long: 3.2, deep: 2.7, high: 1.8, roof: 2.1, turn: 4 }, fine),
    house({ x: -0.5, y: -1, long: 4.3, deep: 2.7, high: 1.9, roof: 2.2, turn: 0, tone: 0.05 }, fine),
    loneTree(6, -0.2, 1.15),
  ],
  hamlet: [
    house({ x: 2, y: 1.8, long: 3, deep: 2.1, high: 1.3, roof: 1.7, turn: 15, material: "brown" }, fine),
    loneTree(-0.5, 2.4, 1.1),
    house({ x: -2.1, y: -0.1, long: 2.6, deep: 2.2, high: 1.3, roof: 1.7, turn: 4 }, fine),
  ],
};
