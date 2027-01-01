import {
  between,
  DOWN,
  face,
  onSheet,
  partOf,
  turned,
  type Face,
  type Material,
  type Part,
  type Spot,
} from "./mark-faces.ts";

const STRAIGHT_DOWN = { x: 0, y: 1 };
const FACING = [1, -1] as const;
type Facing = (typeof FACING)[number];

type House = {
  readonly x: number;
  readonly y: number;
  readonly long: number;
  readonly deep: number;
  readonly high: number;
  readonly roof: number;
  readonly turn: number;
  readonly material?: Material;
  readonly walls?: Material;
  readonly tone?: number;
  readonly windows?: number;
};

/** A house with its ridge along its length. Doors and windows are cut in the near view alone. */
export const house = (h: House, fine: boolean): Part => {
  const { material = "tile", walls = "wall", tone = 0, windows = Math.max(1, Math.round(h.long / 1.5)) } = h;
  const [c, s] = turned(h.turn);
  const hl = h.long / 2;
  const hd = h.deep / 2;
  const eave = 0.1 * h.deep;
  const at = (a: number, b: number, z: number): Spot => [h.x + a * c - b * s, h.y + a * s + b * c, z];
  const ridge = h.high + h.roof;
  const lip = h.high - (eave * h.roof) / hd;
  const over = hl + eave;
  const upright = (a: number, b: number, z0: number, z1: number, d: Facing): Spot[] => [
    at(-a * d, b, z0),
    at(a * d, b, z0),
    at(a * d, b, z1),
    at(-a * d, b, z1),
  ];
  const gable = (a: number, d: Facing): Spot[] => [
    at(a, -hd * d, 0),
    at(a, hd * d, 0),
    at(a, hd * d, h.high),
    at(a, 0, ridge),
    at(a, -hd * d, h.high),
  ];
  const slope = (d: Facing): Spot[] => [
    at(-over * d, -hd * d - eave * d, lip),
    at(over * d, -hd * d - eave * d, lip),
    at(over * d, 0, ridge),
    at(-over * d, 0, ridge),
  ];
  const fall = (d: Facing): Spot => between(at(0, 0, ridge), at(0, -d * hd, h.high));
  const windowAt = (i: number, d: Facing): Spot[] => {
    const a = -hl + (h.long * (i + 0.5)) / windows;
    const half = 0.17 * d;
    const [low, high] = [h.high * 0.42, h.high * 0.76];
    return [
      at(a - half, -hd * d, low),
      at(a + half, -hd * d, low),
      at(a + half, -hd * d, high),
      at(a - half, -hd * d, high),
    ];
  };
  const doorAt = (d: Facing): Spot[] => {
    const half = 0.22 * d;
    const high = h.high * 0.66;
    return [at(hl * d, -half, 0), at(hl * d, half, 0), at(hl * d, half, high), at(hl * d, -half, high)];
  };
  const openings = [
    ...Array.from({ length: windows }, (_, i) => FACING.map((d) => windowAt(i, d))).flat(),
    ...FACING.map(doorAt),
  ];
  return partOf(
    h.y - 0.3 * hd,
    [
      ...FACING.flatMap((d) => face(upright(hl, -hd * d, 0, h.high, d), walls)),
      ...FACING.flatMap((d) => face(gable(hl * d, d), walls)),
      ...(fine ? openings.flatMap((o) => face(o, "dark", DOWN, true)) : []),
      ...FACING.flatMap((d) => face(slope(d), material, fall(d))),
    ],
    tone,
  );
};

type Tower = {
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly high: number;
  readonly roof?: number;
  readonly tone?: number;
};

const SIDES = 16;
const FIRST_SEEN = 8;
const SLITS = [
  { side: 11, up: 0.38, shift: -0.175 },
  { side: 12, up: 0.68, shift: 0.075 },
];

const roundWall = (
  ring: (i: number, z: number) => Spot,
  from: number,
  count: number,
  foot: number,
  top: (i: number) => number,
) =>
  Array.from({ length: count }, (_, n) => from + n).flatMap((i) =>
    face([ring(i, foot), ring(i + 1, foot), ring(i + 1, top(i)), ring(i, top(i))], "stone"),
  );

/** A round tower under a cone, or open and toothed where it has no roof. */
export const tower = (t: Tower, fine: boolean): Part => {
  const { roof = 0, tone = 0 } = t;
  const ringOf =
    (r: number) =>
    (i: number, z: number): Spot => {
      const [c, s] = turned(i);
      return [t.x + c * r, t.y + s * r, z];
    };
  const slit = ({ side, up, shift }: (typeof SLITS)[number]): Face[] => {
    const ring = ringOf(t.r * 1.01);
    const [low, high] = [t.high * up, t.high * up + 0.62];
    const narrowed = ([x, y, z]: Spot): Spot => [t.x + (x - t.x) * 0.42 + shift * t.r, y, z];
    return face(
      [ring(side, low), ring(side + 1, low), ring(side + 1, high), ring(side, high)].map(narrowed),
      "dark",
      DOWN,
      true,
    );
  };
  const shaft = roundWall(ringOf(t.r), FIRST_SEEN, SIDES - FIRST_SEEN, 0, () => t.high);
  const slits = fine ? SLITS.flatMap(slit) : [];
  const near = t.y - 0.5 * t.r;
  if (roof > 0) {
    const eaves = ringOf(t.r * 1.22);
    const tip: Spot = [t.x, t.y, t.high + roof];
    const cone = Array.from({ length: 10 }, (_, n) => FIRST_SEEN - 1 + n).flatMap((i) =>
      face([eaves(i, t.high - 0.1), eaves(i + 1, t.high - 0.1), tip], "slate", between(tip, eaves(i, t.high))),
    );
    return partOf(near, [...shaft, ...slits, ...cone], tone);
  }
  const floor: Face = {
    outline: Array.from({ length: SIDES }, (_, i) => onSheet(ringOf(t.r * 1.14 * 0.94)(i, t.high + 0.1))),
    material: "stone",
    light: 0.34,
    run: STRAIGHT_DOWN,
    even: true,
  };
  const teeth = roundWall(ringOf(t.r * 1.14), 0, SIDES, t.high, (i) => t.high + (i % 2 === 0 ? 0.75 : 0.2));
  return partOf(near, [...shaft, floor, ...slits, ...teeth], tone);
};

type Curtain = {
  readonly from: readonly [number, number];
  readonly to: readonly [number, number];
  readonly high: number;
  readonly near: number;
  readonly gate?: number;
};

/** A stretch of toothed wall between two points on the ground, seen from outside; `gate` is how far along it an archway stands. */
export const curtain = ({ from, to, high, near, gate = -1 }: Curtain, fine: boolean): Part => {
  const [x0, y0] = from;
  const dx = to[0] - x0;
  const dy = to[1] - y0;
  const l = Math.sqrt(dx * dx + dy * dy);
  const at = (v: number, z: number): Spot => [x0 + dx * v, y0 + dy * v, z];
  const teeth = Math.max(2, Math.round(l / (fine ? 1.5 : 2.3)));
  const tooth = high + (fine ? 0.62 : 0.8);
  const top = Array.from({ length: teeth }, (_, n) => teeth - 1 - n).flatMap((i) => [
    at((i + 1) / teeth, high),
    at((i + 0.56) / teeth, high),
    at((i + 0.56) / teeth, tooth),
    at(i / teeth, tooth),
  ]);
  const front = face([at(0, 0), at(1, 0), ...top, at(0, high)], "stone");
  const flatOn = (spots: ReadonlyArray<Spot>, material: Material, light: number): Face => ({
    outline: spots.map(onSheet),
    material,
    light,
    run: STRAIGHT_DOWN,
    even: true,
  });
  const walk = [at(0, high * 0.94), at(1, high * 0.94), at(1, high * 0.86), at(0, high * 0.86)];
  const arch = (g: number): Spot[] => {
    const w = 0.95 / l;
    const hh = high * 0.72;
    return [
      at(g - w, 0),
      at(g + w, 0),
      at(g + w, hh * 0.62),
      at(g + w * 0.7, hh * 0.9),
      at(g, hh),
      at(g - w * 0.7, hh * 0.9),
      at(g - w, hh * 0.62),
    ];
  };
  return partOf(near, [
    ...front,
    ...(fine ? [flatOn(walk, "stone", (front[0]?.light ?? 0.5) * 0.7)] : []),
    ...(gate < 0 ? [] : [flatOn(arch(gate), "dark", 0)]),
  ]);
};

type Keep = {
  readonly x: number;
  readonly y: number;
  readonly wide: number;
  readonly deep: number;
  readonly high: number;
  readonly turn: number;
};

const KEEP_TEETH = 3;
const KEEP_SLITS = [
  [0.3, 0.42],
  [0.7, 0.42],
  [0.5, 0.72],
] as const;

/** A square keep with a toothed top. */
export const keep = (k: Keep, fine: boolean): Part => {
  const [c, s] = turned(k.turn);
  const a = k.wide / 2;
  const b = k.deep / 2;
  const corners = [
    [-a, -b],
    [a, -b],
    [a, b],
    [-a, b],
  ] as const;
  const sideFaces = (i: number): Face[] => {
    const [u0, v0] = corners[i]!;
    const [u1, v1] = corners[(i + 1) % corners.length]!;
    const on = (t: number, z: number): Spot => {
      const u = u0 + (u1 - u0) * t;
      const v = v0 + (v1 - v0) * t;
      return [k.x + u * c - v * s, k.y + u * s + v * c, z];
    };
    const tooth = (j: number): Spot[] => {
      const q0 = j / (KEEP_TEETH - 0.45);
      const q1 = Math.min(1, (j + 0.55) / (KEEP_TEETH - 0.45));
      const crest = [on(q1, k.high), on(q1, k.high + 0.7), on(q0, k.high + 0.7)];
      return j > 0 ? [...crest, on(q0, k.high)] : crest;
    };
    const teeth = Array.from({ length: KEEP_TEETH }, (_, n) => tooth(KEEP_TEETH - 1 - n)).flat();
    const slits = KEEP_SLITS.flatMap(([t, up]) => {
      const [low, high] = [k.high * up, k.high * up + 0.8];
      return face(
        [on(t - 0.035, low), on(t + 0.035, low), on(t + 0.035, high), on(t - 0.035, high)],
        "dark",
        DOWN,
        true,
      );
    });
    return [...face([on(0, 0), on(1, 0), ...teeth], "stone"), ...(fine ? slits : [])];
  };
  return partOf(
    k.y - b,
    corners.flatMap((_, i) => sideFaces(i)),
  );
};
