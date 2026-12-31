// Issue #1616, second sitting, A. The eight kinds of settlement, each a small group of solids standing on its settlement's own point. A close-up shows more of the same place (windows, wheels, courses of tile), never the same picture blown up.
import type { Box } from "../../../src/render/geometry.ts";
import { crown, curtain, drawn, house, keep, tower, type Mat, type Part } from "./solids.ts";

export type Kind = "capital" | "seat" | "town" | "village" | "hamlet" | "farmstead" | "mill" | "ruin";
export const KINDS: ReadonlyArray<Kind> = ["capital", "seat", "town", "village", "hamlet", "farmstead", "mill", "ruin"];

/** From this growth down the Glass a place is drawn house by house, with its doors and windows. Above it the same outline is held by fewer, larger houses, as a map-maker thins a town for a smaller map. A value picked by eye: it falls between the second depth and the third. */
export const FINE_FROM = 1.8;

const pennant = (x: number, top: number, long: number, deep = 1): Part => drawn(-90, [
  { pts: [[x - 0.11, top + 3], [x + 0.11, top + 3], [x + 0.11, top - 0.3], [x - 0.11, top - 0.3]], mat: "dark", light: 0.2, line: false },
  { pts: [[x + 0.11, top], [x + long * 0.3, top - 0.18 * deep], [x + long * 0.62, top + 0.22 * deep], [x + long, top + 0.5 * deep], [x + long * 0.6, top + 0.98 * deep], [x + long * 0.3, top + 1.12 * deep], [x + 0.11, top + 1.5 * deep]], mat: "realm", light: 0.86 },
]);

const wheel = (cx: number, cy: number, r: number, fine: boolean): Part => {
  const ring = (rr: number): Array<readonly [number, number]> => [[1, 0], [0.866, 0.5], [0.5, 0.866], [0, 1], [-0.5, 0.866], [-0.866, 0.5], [-1, 0], [-0.866, -0.5], [-0.5, -0.866], [0, -1], [0.5, -0.866], [0.866, -0.5]].map(([a, b]) => [cx + a! * rr, cy + b! * rr] as const);
  const spoke = (i: number): ReadonlyArray<readonly [number, number]> => { const [[ax, ay], [bx, by]] = [ring(r * 0.9)[i]!, ring(r * 0.9)[(i + 6) % 12]!], dx = (by - ay) / (2 * r), dy = (ax - bx) / (2 * r), t = 0.11 * r * 0.5; return [[ax + dx * t, ay + dy * t], [bx + dx * t, by + dy * t], [bx - dx * t, by - dy * t], [ax - dx * t, ay - dy * t]]; };
  const outer = ring(r), inner = [...ring(r * 0.7)].reverse();
  return drawn(-80, [
    { pts: ring(r * 0.86), mat: "dark", light: 0.3, line: false, flat: true },
    { pts: [...outer, outer[0]!, inner[inner.length - 1]!, ...inner], mat: "timber", light: 0.78 },
    ...(fine ? [0, 1, 2, 3, 4, 5] : [0, 3]).map((i) => ({ pts: spoke(i), mat: "timber" as const, light: 0.66, line: false })),
  ], { round: true });
};

/** Ploughed land beside the barn, low and pale, in a few long furrows: a barn is told from a pair of cottages by standing alone. */
const furrows: Part = (() => { const n = 3, at = (u: number, v: number): readonly [number, number] => [-0.4 + u * 4.2 + v * 0.9, 1.1 - v * 1.5 - u * 0.25]; return drawn(9, Array.from({ length: 2 * n - 1 }, (_, i) => { const a = i / (2 * n - 1), b = (i + 1) / (2 * n - 1); return { pts: [at(0.16 * (1 - a), a), at(1, a), at(1, b), at(0.16 * (1 - b), b)], mat: i % 2 ? ("leaf" as const) : ("earth" as const), light: i % 2 ? 0.86 : 0.7, line: false, flat: true }; }), { lines: Array.from({ length: n }, (_, i) => { const v = (i + 0.4) / n; return [at(0.2 * (1 - v), v), at(0.5, v - 0.015), at(0.98, v)].map(([x, y]) => ({ x, y })); }) }); })();

type Group = (fine: boolean) => ReadonlyArray<Part>;
/** The far view: what stands where a place is a few dots across. */
const FAR: Readonly<Partial<Record<Kind, ReadonlyArray<Part>>>> = {
  capital: [
    keep({ x: -1.6, y: 6.2, wide: 6, deep: 5.4, high: 13.2, turned: 1 }, false),
    tower({ x: 3.4, y: 6, r: 1.8, high: 16.6, roof: 5.6 }, false), tower({ x: -6.2, y: 6.6, r: 1.6, high: 10.4, roof: 4.2 }, false),
    house({ x: -5.4, y: 2, long: 4.6, deep: 3, high: 3.4, roof: 2.4, turned: 1, tone: 0.06 }, false), house({ x: 0.4, y: 1.6, long: 3.4, deep: 3, high: 3.4, roof: 2.5, turned: 4 }, false), house({ x: 6, y: 2.4, long: 4.8, deep: 3, high: 3.2, roof: 2.4, turned: 15, tone: -0.04 }, false),
    curtain({ from: [-12, 2.8], to: [-6.9, -2.8], high: 3.6, near: -1.5 }, false), curtain({ from: [5.9, -3.5], to: [12, 2.2], high: 3.6, near: -1.5 }, false), curtain({ from: [-6.9, -2.8], to: [5.9, -3.5], high: 3.6, gate: 0.44, near: -3.4 }, false),
    tower({ x: -11.7, y: 2.7, r: 1.6, high: 5.6 }, false), tower({ x: 11.6, y: 2.2, r: 1.6, high: 5.4 }, false), tower({ x: -6.8, y: -2.7, r: 1.8, high: 6, roof: 3.4, tone: 0.02 }, false), tower({ x: 5.9, y: -3.4, r: 1.8, high: 5.8 }, false),
    pennant(3.4, -25.6, 6, 1.7),
  ],
  seat: [
    keep({ x: -1.6, y: 3.8, wide: 5.2, deep: 4.8, high: 9, turned: 1 }, false), tower({ x: 3.1, y: 3.4, r: 1.65, high: 11.4, roof: 4.6 }, false),
    house({ x: 5.6, y: 1.8, long: 3.2, deep: 2.6, high: 2.4, roof: 2, turned: 4 }, false),
    curtain({ from: [-8.8, 2.2], to: [-4.9, -2.2], high: 3, near: -1 }, false), curtain({ from: [4.2, -2.9], to: [8.8, 1.7], high: 3, near: -1 }, false), curtain({ from: [-4.9, -2.2], to: [4.2, -2.9], high: 3, gate: 0.46, near: -2.9 }, false),
    tower({ x: -8.4, y: 2.1, r: 1.4, high: 4.8 }, false), tower({ x: 8.4, y: 1.7, r: 1.4, high: 4.6 }, false), tower({ x: -4.8, y: -2.1, r: 1.6, high: 5, roof: 3 }, false), tower({ x: 4.2, y: -2.8, r: 1.6, high: 4.8 }, false),
    pennant(3.1, -18.7, 5.4, 1.7),
  ],
  town: [
    house({ x: 1.6, y: 4.6, long: 4.4, deep: 2.6, high: 3, roof: 2.2, turned: 0, mat: "slate", walls: "stone" }, false), tower({ x: -1.4, y: 4.4, r: 1.1, high: 6.2, roof: 5.2 }, false),
    house({ x: -5.4, y: 3.6, long: 4.2, deep: 2.8, high: 2.1, roof: 2.2, turned: 1, mat: "brown" }, false), house({ x: 6, y: 3.2, long: 3.2, deep: 2.8, high: 2.1, roof: 2.2, turned: 4 }, false),
    house({ x: -5.7, y: -0.7, long: 3.2, deep: 2.8, high: 2.1, roof: 2.2, turned: 4, tone: 0.03 }, false), house({ x: -0.6, y: -1.6, long: 4.3, deep: 2.8, high: 2.2, roof: 2.3, turned: 0, tone: 0.06 }, false), house({ x: 5, y: -1.1, long: 4, deep: 2.8, high: 2, roof: 2.2, turned: 15, tone: -0.02 }, false),
  ],
  village: [
    crown(-0.6, 3.6, 1.3), house({ x: -4.1, y: 2.9, long: 4.2, deep: 2.7, high: 1.8, roof: 2.1, turned: 1, mat: "brown" }, false), house({ x: 4.2, y: 2.7, long: 3.2, deep: 2.7, high: 1.8, roof: 2.1, turned: 4 }, false),
    house({ x: -0.5, y: -1, long: 4.3, deep: 2.7, high: 1.9, roof: 2.2, turned: 0, tone: 0.05 }, false), crown(6, -0.2, 1.15),
  ],
  hamlet: [
    house({ x: 2, y: 1.8, long: 3, deep: 2.1, high: 1.3, roof: 1.7, turned: 15, mat: "brown" }, false), crown(-0.5, 2.4, 1.1), house({ x: -2.1, y: -0.1, long: 2.6, deep: 2.2, high: 1.3, roof: 1.7, turned: 4 }, false),
  ],
};
const GROUPS: Readonly<Record<Kind, Group>> = {
  capital: (f) => [
    keep({ x: -1.6, y: 6.2, wide: 5.6, deep: 5.2, high: 13.4, turned: 1 }, f),
    tower({ x: 3, y: 6, r: 1.5, high: 17.4, roof: 4.8 }, f), tower({ x: -5.6, y: 6.6, r: 1.3, high: 10.6, roof: 3.6 }, f), tower({ x: 6, y: 7, r: 1.2, high: 9.4 }, f),
    house({ x: 8.6, y: 5.6, long: 3.6, deep: 2.4, high: 3, roof: 1.8, turned: 15, tone: -0.05 }, f), house({ x: -9, y: 5, long: 3.2, deep: 2.4, high: 3, roof: 1.7, turned: 1, mat: "brown" }, f),
    house({ x: -6.4, y: 2.6, long: 3.2, deep: 2.2, high: 3.4, roof: 1.7, turned: 15, tone: 0.06 }, f), house({ x: -3.2, y: 1.6, long: 2.6, deep: 2.2, high: 3.5, roof: 1.8, turned: 4, mat: "brown", tone: 0.04 }, f), house({ x: 0.2, y: 2, long: 3.2, deep: 2.2, high: 3.5, roof: 1.7, turned: 1, tone: 0.02 }, f),
    house({ x: 3.7, y: 1.4, long: 2.7, deep: 2.2, high: 3.4, roof: 1.8, turned: 4, tone: -0.05 }, f), house({ x: 7.2, y: 2.2, long: 3.3, deep: 2.2, high: 3.2, roof: 1.7, turned: 1, mat: "brown", tone: -0.03 }, f),
    curtain({ from: [-12, 2.8], to: [-6.9, -2.8], high: 3.7, near: -1.5 }, f), curtain({ from: [5.9, -3.5], to: [12, 2.2], high: 3.7, near: -1.5 }, f), curtain({ from: [-6.9, -2.8], to: [5.9, -3.5], high: 3.7, gate: 0.44, near: -3.4 }, f),
    tower({ x: -11.8, y: 2.7, r: 1.3, high: 5.4 }, f), tower({ x: 11.8, y: 2.2, r: 1.35, high: 5.2 }, f), tower({ x: -6.8, y: -2.7, r: 1.45, high: 6.2, roof: 2.7, tone: 0.02 }, f), tower({ x: 5.9, y: -3.4, r: 1.5, high: 5.6 }, f),
    pennant(3, -25.4, 4.4),
  ],
  seat: (f) => [
    keep({ x: -1.3, y: 3.8, wide: 5, deep: 4.6, high: 9.2, turned: 2 }, f),
    tower({ x: 3, y: 3.4, r: 1.3, high: 12, roof: 3.8 }, f),
    house({ x: -5.6, y: 2.4, long: 2.9, deep: 2.1, high: 2.5, roof: 1.6, turned: 1, mat: "brown" }, f), house({ x: 6, y: 1.8, long: 2.6, deep: 2, high: 2.4, roof: 1.6, turned: 4 }, f),
    curtain({ from: [-8.8, 2.2], to: [-4.9, -2.2], high: 3, near: -1 }, f), curtain({ from: [4.2, -2.9], to: [8.8, 1.7], high: 3, near: -1 }, f), curtain({ from: [-4.9, -2.2], to: [4.2, -2.9], high: 3, gate: 0.46, near: -2.9 }, f),
    tower({ x: -8.6, y: 2.1, r: 1.15, high: 4.5 }, f), tower({ x: 8.6, y: 1.7, r: 1.15, high: 4.3 }, f), tower({ x: -4.8, y: -2.1, r: 1.25, high: 5, roof: 2.3 }, f), tower({ x: 4.2, y: -2.8, r: 1.3, high: 4.6 }, f),
    pennant(3, -18.4, 3.9),
  ],
  town: (f) => [
    house({ x: 1, y: 4.8, long: 3.9, deep: 2.1, high: 2.8, roof: 1.9, turned: 0, mat: "slate", walls: "stone" }, f), tower({ x: -1.4, y: 4.6, r: 0.86, high: 6.4, roof: 5 }, f),
    house({ x: -5.3, y: 5, long: 3, deep: 2, high: 1.8, roof: 1.5, turned: 1, tone: -0.04 }, f), house({ x: 5.6, y: 5.3, long: 2.8, deep: 2, high: 1.8, roof: 1.5, turned: 15, mat: "brown" }, f),
    house({ x: -7, y: 1.6, long: 2.5, deep: 1.9, high: 1.7, roof: 1.5, turned: 3, mat: "brown" }, f), house({ x: -3.6, y: 1.9, long: 2.9, deep: 1.9, high: 1.9, roof: 1.5, turned: 0, tone: 0.07 }, f), house({ x: 0.2, y: 1.3, long: 2.4, deep: 1.9, high: 2, roof: 1.6, turned: 4, tone: -0.02 }, f), house({ x: 3.3, y: 2.1, long: 2.7, deep: 1.9, high: 1.9, roof: 1.5, turned: 1, mat: "brown", tone: 0.03 }, f), house({ x: 6.8, y: 1.9, long: 2.5, deep: 1.9, high: 1.6, roof: 1.4, turned: 14, tone: 0.02 }, f),
    house({ x: -5, y: -1.7, long: 2.8, deep: 1.9, high: 1.6, roof: 1.4, turned: 15, tone: 0.03 }, f), house({ x: -1.7, y: -2.4, long: 2.4, deep: 1.9, high: 1.7, roof: 1.5, turned: 2, mat: "brown", tone: 0.05 }, f), house({ x: 1.6, y: -2, long: 2.3, deep: 1.9, high: 1.7, roof: 1.5, turned: 4 }, f), house({ x: 4.7, y: -1.5, long: 2.8, deep: 1.9, high: 1.6, roof: 1.4, turned: 0, tone: -0.04 }, f),
    crown(7.8, -0.9, 0.75), crown(-7.6, -0.6, 0.7),
  ],
  village: (f) => [
    crown(-5.9, 4.2, 0.85), crown(2.2, 4.6, 0.9),
    house({ x: -3.6, y: 3.9, long: 2.8, deep: 1.9, high: 1.2, roof: 1.3, turned: 1 }, f), house({ x: 0.3, y: 2.7, long: 2.3, deep: 1.8, high: 1.2, roof: 1.3, turned: 4, mat: "brown" }, f), house({ x: 4.6, y: 3.7, long: 2.6, deep: 1.8, high: 1.2, roof: 1.3, turned: 15, tone: -0.04 }, f),
    house({ x: -5.7, y: 0.4, long: 2.3, deep: 1.8, high: 1.2, roof: 1.3, turned: 3, mat: "brown", tone: 0.05 }, f), house({ x: -1.6, y: -0.9, long: 2.9, deep: 1.9, high: 1.3, roof: 1.4, turned: 0, tone: 0.05 }, f), house({ x: 2.9, y: -0.4, long: 2.3, deep: 1.8, high: 1.2, roof: 1.3, turned: 14 }, f),
    crown(5.6, 0.1, 0.85), crown(6.8, 0.7, 0.65),
  ],
  hamlet: (f) => [
    house({ x: 2.5, y: 2.3, long: 2.5, deep: 1.8, high: 1.1, roof: 1.3, turned: 15, mat: "brown" }, f), crown(3.7, 0.2, 0.6),
    house({ x: -2.3, y: -0.1, long: 2.3, deep: 1.8, high: 1.1, roof: 1.3, turned: 3, mat: "tile" }, f),
  ],
  farmstead: (f) => [
    furrows, crown(-3.4, 2.1, 0.7),
    house({ x: -1.7, y: 0.6, long: 3.2, deep: 2.2, high: 1.1, roof: 1.6, turned: 1, mat: "thatch", windows: 2 }, f),
  ],
  mill: (f) => [
    drawn(-1, [{ pts: [[-3.6, 0.75], [-0.6, 0.6], [0.5, 0.92], [-2.6, 1.25]], mat: "water", light: 0.7, line: false, flat: true }]),
    house({ x: 1.3, y: 1, long: 2.5, deep: 2.3, high: 2, roof: 1.6, turned: 4, mat: "tile" }, f), wheel(-1.45, -1.45, 2.15, f),
  ],
  ruin: (f) => [
    drawn(3, [
      { pts: [[0.7, 0.3], [0.7, -4.3], [1.4, -5.2], [2.2, -4.5], [3.1, -5.4], [3.7, -4.2], [4.5, -3.8], [4.6, 0.3], [3.7, 0.3], [3.7, -1.7], [2.75, -3.1], [1.8, -1.7], [1.8, 0.3]], mat: "stone", light: 0.5 },
    ], { lines: [[[0.9, -3.4], [1.9, -3.5]], [[3.2, -3.6], [4.4, -3.3]], [[3.9, -2.2], [4.5, -2.2]], [[3.8, -1], [4.5, -1]]].map((l) => l.map(([x, y]) => ({ x: x!, y: y! }))) }),
    drawn(2, [
      { pts: [[-3.5, 0.5], [-3.5, -8.7], [-3, -10.5], [-2.3, -9.1], [-1.5, -9.8], [-1.1, -7.6], [-0.5, -7], [-0.5, 0.6]], mat: "stone", light: 0.8 },
      { pts: [[-0.5, 0.6], [-0.5, -7], [0.1, -5.6], [0.9, -4.9], [0.9, 0.3]], mat: "stone", light: 0.2 },
      { pts: [[-2.5, -6.2], [-1.7, -6.2], [-1.7, -4.6], [-2.1, -5.1], [-2.5, -4.6]], mat: "dark", light: 0, line: false, flat: true },
      ...(f ? [{ pts: [[-2.6, 0.5], [-2.6, -1.5], [-2.05, -2.3], [-1.5, -1.5], [-1.5, 0.5]] as const, mat: "dark" as const, light: 0, line: false, flat: true }] : []),
    ], { lines: [[[-3.4, -7.4], [-2.4, -7.5]], [[-3.4, -4], [-2.7, -4]], [[-1.9, -3.5], [-0.7, -3.6]], [[-3.4, -2.4], [-2.9, -2.4]], [[-1.5, -8.2], [-1.1, -8.2]]].map((l) => l.map(([x, y]) => ({ x: x!, y: y! }))) }),
    drawn(-3, [{ pts: [[-4.3, 0.9], [-4, 0.1], [-3.3, 0.2], [-3.1, 0.9]], mat: "stone", light: 0.66 }, { pts: [[1.2, 1], [1.5, 0.3], [2.4, 0.4], [2.5, 1.05]], mat: "stone", light: 0.6 }]),
  ],
};

const kept = new Map<string, ReadonlyArray<Part>>();
/** The parts of a place from the furthest to the nearest. */
export function placeParts(kind: Kind, growth: number): ReadonlyArray<Part> {
  const fine = growth >= FINE_FROM, key = `${kind} ${fine}`;
  if (!kept.has(key)) kept.set(key, (fine ? GROUPS[kind](true) : (FAR[kind] ?? GROUPS[kind](false))).filter((p) => p.faces.length > 0 || p.crown).sort((a, b) => b.near - a.near));
  return kept.get(key)!;
}

/** What a name keeps out of, from the settlement's point: the whole drawing with its flag, out to the next tenth. Taken from the shapes, near view and far, so it cannot drift from them. */
export const MARK_BOX: Readonly<Record<Kind, Box>> = Object.fromEntries(KINDS.map((kind) => {
  const pts = [...placeParts(kind, 1), ...placeParts(kind, 9)].flatMap((p) => p.hull), down = (v: number): number => Math.floor(v * 10) / 10, up = (v: number): number => Math.ceil(v * 10) / 10;
  const x0 = down(Math.min(...pts.map((q) => q.x))), x1 = up(Math.max(...pts.map((q) => q.x))), y0 = down(Math.min(...pts.map((q) => q.y))), y1 = up(Math.max(...pts.map((q) => q.y)));
  return [kind, { x: x0, y: y0, w: +(x1 - x0).toFixed(1), h: +(y1 - y0).toFixed(1) }];
})) as Record<Kind, Box>;
export const boxAt = (kind: Kind, x: number, y: number, k: number): Box => { const b = MARK_BOX[kind]; return { x: x + b.x * k, y: y + b.y * k, w: b.w * k, h: b.h * k }; };
export type { Mat };
