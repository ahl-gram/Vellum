import { drawnFlat, loneTree, type Part } from "./mark-faces.ts";
import type { MarkKind } from "./mark-kinds.ts";
import { furrows, pennant, wheel } from "./mark-pieces.ts";
import { curtain, house, keep, tower } from "./mark-solids.ts";

/** Each place house by house. `fine` cuts its doors, windows and slits. */
export const NEAR_VIEW: Readonly<Record<MarkKind, (fine: boolean) => ReadonlyArray<Part>>> = {
  capital: (fine) => [
    keep({ x: -1.6, y: 6.2, wide: 5.6, deep: 5.2, high: 13.4, turn: 1 }, fine),
    tower({ x: 3, y: 6, r: 1.5, high: 17.4, roof: 4.8 }, fine),
    tower({ x: -5.6, y: 6.6, r: 1.3, high: 10.6, roof: 3.6 }, fine),
    tower({ x: 6, y: 7, r: 1.2, high: 9.4 }, fine),
    house({ x: 8.6, y: 5.6, long: 3.6, deep: 2.4, high: 3, roof: 1.8, turn: 15, tone: -0.05 }, fine),
    house({ x: -9, y: 5, long: 3.2, deep: 2.4, high: 3, roof: 1.7, turn: 1, material: "brown" }, fine),
    house({ x: -6.4, y: 2.6, long: 3.2, deep: 2.2, high: 3.4, roof: 1.7, turn: 15, tone: 0.06 }, fine),
    house(
      { x: -3.2, y: 1.6, long: 2.6, deep: 2.2, high: 3.5, roof: 1.8, turn: 4, material: "brown", tone: 0.04 },
      fine,
    ),
    house({ x: 0.2, y: 2, long: 3.2, deep: 2.2, high: 3.5, roof: 1.7, turn: 1, tone: 0.02 }, fine),
    house({ x: 3.7, y: 1.4, long: 2.7, deep: 2.2, high: 3.4, roof: 1.8, turn: 4, tone: -0.05 }, fine),
    house(
      { x: 7.2, y: 2.2, long: 3.3, deep: 2.2, high: 3.2, roof: 1.7, turn: 1, material: "brown", tone: -0.03 },
      fine,
    ),
    curtain({ from: [-12, 2.8], to: [-6.9, -2.8], high: 3.7, near: -1.5 }, fine),
    curtain({ from: [5.9, -3.5], to: [12, 2.2], high: 3.7, near: -1.5 }, fine),
    curtain({ from: [-6.9, -2.8], to: [5.9, -3.5], high: 3.7, gate: 0.44, near: -3.4 }, fine),
    tower({ x: -11.8, y: 2.7, r: 1.3, high: 5.4 }, fine),
    tower({ x: 11.8, y: 2.2, r: 1.35, high: 5.2 }, fine),
    tower({ x: -6.8, y: -2.7, r: 1.45, high: 6.2, roof: 2.7, tone: 0.02 }, fine),
    tower({ x: 5.9, y: -3.4, r: 1.5, high: 5.6 }, fine),
    pennant(3, -25.4, 4.4),
  ],
  seat: (fine) => [
    keep({ x: -1.3, y: 3.8, wide: 5, deep: 4.6, high: 9.2, turn: 2 }, fine),
    tower({ x: 3, y: 3.4, r: 1.3, high: 12, roof: 3.8 }, fine),
    house({ x: -5.6, y: 2.4, long: 2.9, deep: 2.1, high: 2.5, roof: 1.6, turn: 1, material: "brown" }, fine),
    house({ x: 6, y: 1.8, long: 2.6, deep: 2, high: 2.4, roof: 1.6, turn: 4 }, fine),
    curtain({ from: [-8.8, 2.2], to: [-4.9, -2.2], high: 3, near: -1 }, fine),
    curtain({ from: [4.2, -2.9], to: [8.8, 1.7], high: 3, near: -1 }, fine),
    curtain({ from: [-4.9, -2.2], to: [4.2, -2.9], high: 3, gate: 0.46, near: -2.9 }, fine),
    tower({ x: -8.6, y: 2.1, r: 1.15, high: 4.5 }, fine),
    tower({ x: 8.6, y: 1.7, r: 1.15, high: 4.3 }, fine),
    tower({ x: -4.8, y: -2.1, r: 1.25, high: 5, roof: 2.3 }, fine),
    tower({ x: 4.2, y: -2.8, r: 1.3, high: 4.6 }, fine),
    pennant(3, -18.4, 3.9),
  ],
  town: (fine) => [
    house(
      { x: 1, y: 4.8, long: 3.9, deep: 2.1, high: 2.8, roof: 1.9, turn: 0, material: "slate", walls: "stone" },
      fine,
    ),
    tower({ x: -1.4, y: 4.6, r: 0.86, high: 6.4, roof: 5 }, fine),
    house({ x: -5.3, y: 5, long: 3, deep: 2, high: 1.8, roof: 1.5, turn: 1, tone: -0.04 }, fine),
    house({ x: 5.6, y: 5.3, long: 2.8, deep: 2, high: 1.8, roof: 1.5, turn: 15, material: "brown" }, fine),
    house({ x: -7, y: 1.6, long: 2.5, deep: 1.9, high: 1.7, roof: 1.5, turn: 3, material: "brown" }, fine),
    house({ x: -3.6, y: 1.9, long: 2.9, deep: 1.9, high: 1.9, roof: 1.5, turn: 0, tone: 0.07 }, fine),
    house({ x: 0.2, y: 1.3, long: 2.4, deep: 1.9, high: 2, roof: 1.6, turn: 4, tone: -0.02 }, fine),
    house({ x: 3.3, y: 2.1, long: 2.7, deep: 1.9, high: 1.9, roof: 1.5, turn: 1, material: "brown", tone: 0.03 }, fine),
    house({ x: 6.8, y: 1.9, long: 2.5, deep: 1.9, high: 1.6, roof: 1.4, turn: 14, tone: 0.02 }, fine),
    house({ x: -5, y: -1.7, long: 2.8, deep: 1.9, high: 1.6, roof: 1.4, turn: 15, tone: 0.03 }, fine),
    house(
      { x: -1.7, y: -2.4, long: 2.4, deep: 1.9, high: 1.7, roof: 1.5, turn: 2, material: "brown", tone: 0.05 },
      fine,
    ),
    house({ x: 1.6, y: -2, long: 2.3, deep: 1.9, high: 1.7, roof: 1.5, turn: 4 }, fine),
    house({ x: 4.7, y: -1.5, long: 2.8, deep: 1.9, high: 1.6, roof: 1.4, turn: 0, tone: -0.04 }, fine),
    loneTree(7.8, -0.9, 0.75),
    loneTree(-7.6, -0.6, 0.7),
  ],
  village: (fine) => [
    loneTree(-5.9, 4.2, 0.85),
    loneTree(2.2, 4.6, 0.9),
    house({ x: -3.6, y: 3.9, long: 2.8, deep: 1.9, high: 1.2, roof: 1.3, turn: 1 }, fine),
    house({ x: 0.3, y: 2.7, long: 2.3, deep: 1.8, high: 1.2, roof: 1.3, turn: 4, material: "brown" }, fine),
    house({ x: 4.6, y: 3.7, long: 2.6, deep: 1.8, high: 1.2, roof: 1.3, turn: 15, tone: -0.04 }, fine),
    house(
      { x: -5.7, y: 0.4, long: 2.3, deep: 1.8, high: 1.2, roof: 1.3, turn: 3, material: "brown", tone: 0.05 },
      fine,
    ),
    house({ x: -1.6, y: -0.9, long: 2.9, deep: 1.9, high: 1.3, roof: 1.4, turn: 0, tone: 0.05 }, fine),
    house({ x: 2.9, y: -0.4, long: 2.3, deep: 1.8, high: 1.2, roof: 1.3, turn: 14 }, fine),
    loneTree(5.6, 0.1, 0.85),
    loneTree(6.8, 0.7, 0.65),
  ],
  hamlet: (fine) => [
    house({ x: 2.5, y: 2.3, long: 2.5, deep: 1.8, high: 1.1, roof: 1.3, turn: 15, material: "brown" }, fine),
    loneTree(3.7, 0.2, 0.6),
    house({ x: -2.3, y: -0.1, long: 2.3, deep: 1.8, high: 1.1, roof: 1.3, turn: 3, material: "tile" }, fine),
  ],
  farmstead: (fine) => [
    furrows,
    loneTree(-3.4, 2.1, 0.7),
    house(
      { x: -1.7, y: 0.6, long: 3.2, deep: 2.2, high: 1.1, roof: 1.6, turn: 1, material: "thatch", windows: 2 },
      fine,
    ),
  ],
  mill: (fine) => [
    drawnFlat(-1, [
      {
        at: [
          [-3.6, 0.75],
          [-0.6, 0.6],
          [0.5, 0.92],
          [-2.6, 1.25],
        ],
        material: "water",
        light: 0.7,
        even: true,
      },
    ]),
    house({ x: 1.3, y: 1, long: 2.5, deep: 2.3, high: 2, roof: 1.6, turn: 4, material: "tile" }, fine),
    wheel(-1.45, -1.45, 2.15, fine),
  ],
  ruin: (fine) => [
    drawnFlat(3, [
      {
        at: [
          [0.7, 0.3],
          [0.7, -4.3],
          [1.4, -5.2],
          [2.2, -4.5],
          [3.1, -5.4],
          [3.7, -4.2],
          [4.5, -3.8],
          [4.6, 0.3],
          [3.7, 0.3],
          [3.7, -1.7],
          [2.75, -3.1],
          [1.8, -1.7],
          [1.8, 0.3],
        ],
        material: "stone",
        light: 0.5,
      },
    ]),
    drawnFlat(2, [
      {
        at: [
          [-3.5, 0.5],
          [-3.5, -8.7],
          [-3, -10.5],
          [-2.3, -9.1],
          [-1.5, -9.8],
          [-1.1, -7.6],
          [-0.5, -7],
          [-0.5, 0.6],
        ],
        material: "stone",
        light: 0.8,
      },
      {
        at: [
          [-0.5, 0.6],
          [-0.5, -7],
          [0.1, -5.6],
          [0.9, -4.9],
          [0.9, 0.3],
        ],
        material: "stone",
        light: 0.2,
      },
      {
        at: [
          [-2.5, -6.2],
          [-1.7, -6.2],
          [-1.7, -4.6],
          [-2.1, -5.1],
          [-2.5, -4.6],
        ],
        material: "dark",
        light: 0,
        even: true,
      },
      ...(fine
        ? [
            {
              at: [
                [-2.6, 0.5],
                [-2.6, -1.5],
                [-2.05, -2.3],
                [-1.5, -1.5],
                [-1.5, 0.5],
              ] as const,
              material: "dark" as const,
              light: 0,
              even: true,
            },
          ]
        : []),
    ]),
    drawnFlat(-3, [
      {
        at: [
          [-4.3, 0.9],
          [-4, 0.1],
          [-3.3, 0.2],
          [-3.1, 0.9],
        ],
        material: "stone",
        light: 0.66,
      },
      {
        at: [
          [1.2, 1],
          [1.5, 0.3],
          [2.4, 0.4],
          [2.5, 1.05],
        ],
        material: "stone",
        light: 0.6,
      },
    ]),
  ],
};
