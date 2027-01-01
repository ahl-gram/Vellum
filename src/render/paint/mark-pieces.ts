import { drawnFlat, type Part, type Shape } from "./mark-faces.ts";

type Corner = readonly [number, number];

const FLAG_NEAR = -90;
const WHEEL_NEAR = -80;
const FURROWS_NEAR = 9;

export const pennant = (x: number, top: number, long: number, deep = 1): Part =>
  drawnFlat(FLAG_NEAR, [
    {
      at: [
        [x - 0.11, top + 3],
        [x + 0.11, top + 3],
        [x + 0.11, top - 0.3],
        [x - 0.11, top - 0.3],
      ],
      material: "dark",
      light: 0.2,
    },
    {
      at: [
        [x + 0.11, top],
        [x + long * 0.3, top - 0.18 * deep],
        [x + long * 0.62, top + 0.22 * deep],
        [x + long, top + 0.5 * deep],
        [x + long * 0.6, top + 0.98 * deep],
        [x + long * 0.3, top + 1.12 * deep],
        [x + 0.11, top + 1.5 * deep],
      ],
      material: "realm",
      light: 0.86,
    },
  ]);

const HALF_ROOT_THREE = 0.866;
const TWELFTHS: ReadonlyArray<Corner> = [
  [1, 0],
  [HALF_ROOT_THREE, 0.5],
  [0.5, HALF_ROOT_THREE],
  [0, 1],
  [-0.5, HALF_ROOT_THREE],
  [-HALF_ROOT_THREE, 0.5],
  [-1, 0],
  [-HALF_ROOT_THREE, -0.5],
  [-0.5, -HALF_ROOT_THREE],
  [0, -1],
  [0.5, -HALF_ROOT_THREE],
  [HALF_ROOT_THREE, -0.5],
];

export const wheel = (cx: number, cy: number, r: number, fine: boolean): Part => {
  const ring = (radius: number): Corner[] => TWELFTHS.map(([a, b]) => [cx + a * radius, cy + b * radius]);
  const spoke = (i: number): Corner[] => {
    const ends = ring(r * 0.9);
    const [ax, ay] = ends[i]!;
    const [bx, by] = ends[i + 6]!;
    const half = 0.11 * r * 0.5;
    const dx = ((by - ay) / (2 * r)) * half;
    const dy = ((ax - bx) / (2 * r)) * half;
    return [
      [ax + dx, ay + dy],
      [bx + dx, by + dy],
      [bx - dx, by - dy],
      [ax - dx, ay - dy],
    ];
  };
  const outer = ring(r);
  const inner = ring(r * 0.7).reverse();
  return drawnFlat(WHEEL_NEAR, [
    { at: ring(r * 0.86), material: "dark", light: 0.3, even: true },
    { at: [...outer, outer[0]!, inner.at(-1)!, ...inner], material: "timber", light: 0.78 },
    ...(fine ? [0, 1, 2, 3, 4, 5] : [0, 3]).map((i): Shape => ({ at: spoke(i), material: "timber", light: 0.66 })),
  ]);
};

const STRIPS = 5;
const inField = (u: number, v: number): Corner => [-0.4 + u * 4.2 + v * 0.9, 1.1 - v * 1.5 - u * 0.25];

export const furrows: Part = drawnFlat(
  FURROWS_NEAR,
  Array.from({ length: STRIPS }, (_, i): Shape => {
    const a = i / STRIPS;
    const b = (i + 1) / STRIPS;
    const green = i % 2 === 1;
    return {
      at: [inField(0.16 * (1 - a), a), inField(1, a), inField(1, b), inField(0.16 * (1 - b), b)],
      material: green ? "leaf" : "earth",
      light: green ? 0.86 : 0.7,
      even: true,
    };
  }),
);
