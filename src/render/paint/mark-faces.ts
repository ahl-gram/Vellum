import { convexHull, type Pt } from "../geometry.ts";

/** East, north and up, in sheet units from the settlement's own point. */
export type Spot = readonly [number, number, number];
export type Material =
  "wall" | "tile" | "brown" | "slate" | "thatch" | "stone" | "timber" | "dark" | "earth" | "leaf" | "water" | "realm";
/** `run` is the way a stroke follows the face: down a roof, down a wall. An `even` face takes no stroke and no shading of its own. */
export type Face = {
  readonly outline: ReadonlyArray<Pt>;
  readonly material: Material;
  readonly light: number;
  readonly run: Pt;
  readonly even: boolean;
};
export type LoneTree = Pt & { readonly r: number };
export type Part = {
  readonly near: number;
  readonly tone: number;
  readonly faces: ReadonlyArray<Face>;
  readonly hull: ReadonlyArray<Pt>;
  readonly tree: LoneTree | null;
};

const NORTH = 0.46;
const UP = 0.92;
const SUN: Spot = [-0.735, -0.33, 0.592];
export const DOWN: Spot = [0, 0, -1];
export const DOWN_THE_SHEET: Pt = { x: 0, y: 1 };

const EIGHTH = 0.707107;
const NEAR_AXIS = 0.92388;
const OFF_AXIS = 0.382683;
const TURNS: ReadonlyArray<readonly [number, number]> = [
  [1, 0],
  [NEAR_AXIS, OFF_AXIS],
  [EIGHTH, EIGHTH],
  [OFF_AXIS, NEAR_AXIS],
  [0, 1],
  [-OFF_AXIS, NEAR_AXIS],
  [-EIGHTH, EIGHTH],
  [-NEAR_AXIS, OFF_AXIS],
  [-1, 0],
  [-NEAR_AXIS, -OFF_AXIS],
  [-EIGHTH, -EIGHTH],
  [-OFF_AXIS, -NEAR_AXIS],
  [0, -1],
  [OFF_AXIS, -NEAR_AXIS],
  [EIGHTH, -EIGHTH],
  [NEAR_AXIS, -OFF_AXIS],
];

/** The cosine and the sine of a turn counted in sixteenths of a circle from due east. */
export const turned = (sixteenths: number): readonly [number, number] => TURNS[((sixteenths % 16) + 16) % 16]!;

export const onSheet = ([x, y, z]: Spot): Pt => ({ x, y: -y * NORTH - z * UP });
export const between = (from: Spot, to: Spot): Spot => [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
const cross = (a: Spot, b: Spot): Spot => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a: Spot, b: Spot): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (v: Spot): Spot => {
  const l = Math.sqrt(dot(v, v)) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const SIGHT = unit([0, -UP, NORTH]);
const EDGE_ON = 0.02;

const lightOf = (n: Spot): number => Math.min(1, 0.2 + 0.78 * Math.max(0, dot(n, SUN)) + 0.1 * Math.max(0, n[2]));

/** A flat face, its corners in order as seen from outside; none where it looks away. */
export const face = (corners: ReadonlyArray<Spot>, material: Material, fall: Spot = DOWN, even = false): Face[] => {
  const n = unit(cross(between(corners[0]!, corners[1]!), between(corners[1]!, corners[2]!)));
  if (dot(n, SIGHT) <= EDGE_ON) return [];
  const { x, y } = onSheet(fall);
  const l = Math.sqrt(x * x + y * y) || 1;
  return [{ outline: corners.map(onSheet), material, light: lightOf(n), run: { x: x / l, y: y / l }, even }];
};

export const partOf = (near: number, faces: ReadonlyArray<Face>, tone = 0): Part => ({
  near,
  tone,
  faces,
  hull: convexHull(faces.flatMap((f) => f.outline)),
  tree: null,
});

export type Shape = {
  readonly at: ReadonlyArray<readonly [number, number]>;
  readonly material: Material;
  readonly light: number;
  readonly even?: boolean;
};

/** A thing drawn straight on the sheet and not stood on the ground: broken stone, a wheel, a flag. */
export const drawnFlat = (near: number, shapes: ReadonlyArray<Shape>): Part =>
  partOf(
    near,
    shapes.map(({ at, material, light, even = false }) => ({
      outline: at.map(([x, y]) => ({ x, y })),
      material,
      light,
      run: DOWN_THE_SHEET,
      even,
    })),
  );

export const loneTree = (x: number, north: number, r: number): Part => {
  const foot = onSheet([x, north, 0]);
  const hull = convexHull([
    { x: foot.x - r, y: foot.y - r },
    { x: foot.x + r, y: foot.y - r },
    { x: foot.x + r * 0.7, y: foot.y },
    { x: foot.x - r * 0.7, y: foot.y },
    { x: foot.x, y: foot.y - r * 1.7 },
  ]);
  return { near: north, tone: 0, faces: [], hull, tree: { ...foot, r } };
};
