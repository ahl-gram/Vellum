// Issue #1616, second sitting. The small solids every settlement is built from: houses, towers, walls and the like, set out on the ground in sheet units, seen from the south and a little above, and lit from the west as the painted mountains are. One set of shapes: the brush (brush.ts) and the pen (pen.ts) both draw these faces and nothing of their own.
export type V3 = readonly [number, number, number];
export type P2 = { readonly x: number; readonly y: number };
export type Mat = "wall" | "tile" | "brown" | "slate" | "thatch" | "stone" | "timber" | "dark" | "earth" | "leaf" | "water" | "realm";
/** `run` is the way a stroke would follow the face: down a roof, down a wall. `line` false keeps the pen from drawing the edge between two faces of one round thing. */
export type Face = { readonly poly: ReadonlyArray<P2>; readonly mat: Mat; readonly light: number; readonly run: P2; readonly line: boolean; readonly flat?: boolean };
export type Crown = { readonly x: number; readonly y: number; readonly r: number };
export type Part = { readonly near: number; readonly faces: ReadonlyArray<Face>; readonly hull: ReadonlyArray<P2>; readonly lines: ReadonlyArray<ReadonlyArray<P2>>; readonly crown?: Crown; readonly tone: number; readonly round?: boolean };

/** How much of a step north, and of a step up, shows on the sheet. */
const NORTH = 0.46, UP = 0.92;
const SUN: V3 = [-0.735, -0.33, 0.592];
export const flat = ([x, y, z]: V3): P2 => ({ x, y: -y * NORTH - z * UP });
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (v: V3): V3 => { const l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const SIGHT = unit([0, -UP, NORTH]);
const lightOf = (n: V3): number => Math.min(1, 0.2 + 0.78 * Math.max(0, dot(n, SUN)) + 0.1 * Math.max(0, n[2]));

/** A flat face with its corners in order as seen from outside, or nothing where it faces away. */
export function face(points: ReadonlyArray<V3>, mat: Mat, down: V3, extra: { line?: boolean; flat?: boolean; light?: number } = {}): Face[] {
  const n = unit(cross(sub(points[1]!, points[0]!), sub(points[2]!, points[1]!)));
  if (dot(n, SIGHT) <= 0.02) return [];
  const a = flat([0, 0, 0]), b = flat(down), l = Math.sqrt((b.x - a.x) ** 2 + (b.y - a.y) ** 2) || 1;
  return [{ poly: points.map(flat), mat, light: extra.light ?? lightOf(n), run: { x: (b.x - a.x) / l, y: (b.y - a.y) / l }, line: extra.line ?? true, ...(extra.flat ? { flat: true } : {}) }];
}

export function hullOf(points: ReadonlyArray<P2>): P2[] {
  const s = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
  const turn = (o: P2, a: P2, b: P2): number => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const half = (list: ReadonlyArray<P2>): P2[] => { const out: P2[] = []; for (const q of list) { while (out.length > 1 && turn(out[out.length - 2]!, out[out.length - 1]!, q) <= 0) out.pop(); out.push(q); } return out.slice(0, -1); };
  return [...half(s), ...half([...s].reverse())];
}
const part = (near: number, faces: ReadonlyArray<Face>, more: Partial<Part> = {}): Part => ({ near, faces, hull: hullOf(faces.flatMap((f) => f.poly)), lines: [], tone: 0, ...more });

/** Two numbers per angle, written down rather than worked out, so no sine is taken: a turn in sixteenths of a circle from due east, counter-clockwise. */
const TURN: ReadonlyArray<readonly [number, number]> = [[1, 0], [0.92388, 0.382683], [0.707107, 0.707107], [0.382683, 0.92388], [0, 1], [-0.382683, 0.92388], [-0.707107, 0.707107], [-0.92388, 0.382683], [-1, 0], [-0.92388, -0.382683], [-0.707107, -0.707107], [-0.382683, -0.92388], [0, -1], [0.382683, -0.92388], [0.707107, -0.707107], [0.92388, -0.382683]];
export const turn = (sixteenths: number): readonly [number, number] => TURN[((sixteenths % 16) + 16) % 16]!;

export type House = { readonly x: number; readonly y: number; readonly long: number; readonly deep: number; readonly high: number; readonly roof: number; readonly turned?: number; readonly mat?: Mat; readonly walls?: Mat; readonly tone?: number; readonly doors?: number; readonly windows?: number };
/** A house with a ridge along its length, turned in sixteenths of a circle. Its doors and windows are cut only where the sheet is close enough to show them. */
export function house(h: House, fine: boolean): Part {
  const [c, s] = turn(h.turned ?? 0), hl = h.long / 2, hd = h.deep / 2, eave = 0.1 * h.deep;
  const at = (a: number, b: number, z: number): V3 => [h.x + a * c - b * s, h.y + a * s + b * c, z];
  const top = h.high + h.roof, lip = h.high - (eave * h.roof) / hd, over = hl + eave;
  const mat = h.mat ?? "tile", w = h.walls ?? "wall", down: V3 = [0, 0, -1];
  const side = (b: number, dir: 1 | -1): V3[] => (dir === 1 ? [at(-hl, b, 0), at(hl, b, 0), at(hl, b, h.high), at(-hl, b, h.high)] : [at(hl, b, 0), at(-hl, b, 0), at(-hl, b, h.high), at(hl, b, h.high)]);
  const gable = (a: number, dir: 1 | -1): V3[] => [at(a, -hd * dir, 0), at(a, hd * dir, 0), at(a, hd * dir, h.high), at(a, 0, top), at(a, -hd * dir, h.high)];
  const slope = (dir: 1 | -1): V3[] => [at(-over * dir, hd * -dir - eave * dir, lip), at(over * dir, hd * -dir - eave * dir, lip), at(over * dir, 0, top), at(-over * dir, 0, top)];
  const fall = (dir: 1 | -1): V3 => { const p = at(0, 0, top), q = at(0, -dir * hd, h.high); return sub(q, p); };
  const walls = [...face(side(-hd, 1), w, down), ...face(side(hd, -1), w, down), ...face(gable(hl, 1), w, down), ...face(gable(-hl, -1), w, down)];
  const cut = (a0: number, a1: number, z0: number, z1: number, b: number, dir: 1 | -1): Face[] => face(dir === 1 ? [at(a0, b, z0), at(a1, b, z0), at(a1, b, z1), at(a0, b, z1)] : [at(a1, b, z0), at(a0, b, z0), at(a0, b, z1), at(a1, b, z1)], "dark", down, { line: false, flat: true });
  const inGable = (b0: number, b1: number, z0: number, z1: number, a: number, dir: 1 | -1): Face[] => face(dir === 1 ? [at(a, b0, z0), at(a, b1, z0), at(a, b1, z1), at(a, b0, z1)] : [at(a, b1, z0), at(a, b0, z0), at(a, b0, z1), at(a, b1, z1)], "dark", down, { line: false, flat: true });
  const openings: Face[] = [];
  if (fine) {
    const n = h.windows ?? Math.max(1, Math.round(h.long / 1.5));
    for (let i = 0; i < n; i++) { const a = -hl + (h.long * (i + 0.5)) / n, ww = 0.17; openings.push(...cut(a - ww, a + ww, h.high * 0.42, h.high * 0.76, -hd, 1), ...cut(a - ww, a + ww, h.high * 0.42, h.high * 0.76, hd, -1)); }
    for (const dir of [1, -1] as const) openings.push(...inGable(-0.22, 0.22, 0, h.high * 0.66, hl * dir, dir));
  }
  return part(h.y - 0.3 * hd, [...walls, ...openings, ...face(slope(1), mat, fall(1)), ...face(slope(-1), mat, fall(-1))], { tone: h.tone ?? 0 });
}

export type Tower = { readonly x: number; readonly y: number; readonly r: number; readonly high: number; readonly roof?: number; readonly mat?: Mat; readonly walls?: Mat; readonly tone?: number };
/** A round tower, capped with a cone, or left open and toothed when it has no roof. */
export function tower(t: Tower, fine: boolean): Part {
  const w = t.walls ?? "stone", faces: Face[] = [], down: V3 = [0, 0, -1];
  const ring = (i: number, r: number, z: number): V3 => { const [c, s] = turn(i); return [t.x + c * r, t.y + s * r, z]; };
  for (let i = 8; i < 16; i++) faces.push(...face([ring(i, t.r, 0), ring(i + 1, t.r, 0), ring(i + 1, t.r, t.high), ring(i, t.r, t.high)], w, down, { line: false }));
  const slits: Face[] = fine ? [0.38, 0.68].flatMap((v, j) => { const i = 11 + j; return face([ring(i, t.r * 1.01, t.high * v), ring(i + 1, t.r * 1.01, t.high * v), ring(i + 1, t.r * 1.01, t.high * v + 0.62), ring(i, t.r * 1.01, t.high * v + 0.62)].map(([x, y, z]) => [t.x + (x - t.x) * 0.42 + (j ? 0.15 : -0.35) * t.r * 0.5, y, z] as const), "dark", down, { line: false, flat: true }); }) : [];
  if (t.roof !== undefined) {
    const R = t.r * 1.22, tip: V3 = [t.x, t.y, t.high + t.roof];
    const cone: Face[] = [];
    for (let i = 7; i < 17; i++) cone.push(...face([ring(i, R, t.high - 0.1), ring(i + 1, R, t.high - 0.1), tip], t.mat ?? "slate", sub(ring(i, R, t.high), tip), { line: false }));
    return part(t.y - 0.5 * t.r, [...faces, ...slits, ...cone], { round: true, tone: t.tone ?? 0, lines: [Array.from({ length: 9 }, (_, i) => flat(ring(8 + i, R, t.high - 0.1)))] });
  }
  const lip: Face[] = [], R = t.r * 1.14, z = t.high;
  for (let i = 0; i < 16; i++) { const tooth = i % 2 === 0 ? 0.75 : 0.2; lip.push(...face([ring(i, R, z), ring(i + 1, R, z), ring(i + 1, R, z + tooth), ring(i, R, z + tooth)], w, down, { line: false })); }
  const floor: Face = { poly: Array.from({ length: 16 }, (_, i) => flat(ring(i, R * 0.94, z + 0.1))), mat: w, light: 0.34, run: { x: 0, y: 1 }, line: false, flat: true };
  return part(t.y - 0.5 * t.r, [...faces, floor, ...slits, ...lip], { round: true, tone: t.tone ?? 0, lines: [Array.from({ length: 9 }, (_, i) => flat(ring(8 + i, R, z)))] });
}

export type Curtain = { readonly from: readonly [number, number]; readonly to: readonly [number, number]; readonly high: number; readonly mat?: Mat; readonly gate?: number; readonly near?: number };
/** A stretch of toothed wall between two points on the ground, seen on its outer side; `gate` cuts an archway that far along it. */
export function curtain(c: Curtain, fine: boolean): Part {
  const [x0, y0] = c.from, [x1, y1] = c.to, dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
  const at = (v: number, z: number): V3 => [x0 + dx * v, y0 + dy * v, z];
  const n = Math.max(2, Math.round(l / (fine ? 1.5 : 2.3))), tooth = fine ? 0.62 : 0.8;
  const top: V3[] = [];
  for (let i = n - 1; i >= 0; i--) { const a = i / n, b = (i + 0.56) / n; top.push(at((i + 1) / n, c.high), at(b, c.high), at(b, c.high + tooth), at(a, c.high + tooth)); }
  const mat = c.mat ?? "stone", down: V3 = [0, 0, -1];
  const front = face([at(0, 0), at(1, 0), ...top, at(0, c.high)], mat, down);
  const lit = front[0]?.light ?? 0.5;
  const arch: Face[] = c.gate === undefined ? [] : (() => { const g = c.gate, w = 0.95 / l, hh = c.high * 0.72; return [{ poly: [at(g - w, 0), at(g + w, 0), at(g + w, hh * 0.62), at(g + w * 0.7, hh * 0.9), at(g, hh), at(g - w * 0.7, hh * 0.9), at(g - w, hh * 0.62)].map(flat), mat: "dark" as const, light: 0, run: { x: 0, y: 1 }, line: false, flat: true }]; })();
  const walk: Face[] = fine ? [{ poly: [at(0, c.high * 0.94), at(1, c.high * 0.94), at(1, c.high * 0.86), at(0, c.high * 0.86)].map(flat), mat, light: lit * 0.7, run: { x: 0, y: 1 }, line: false, flat: true }] : [];
  return part(c.near ?? Math.min(y0, y1) - 0.2, [...front, ...walk, ...arch]);
}

/** A square keep with a toothed top. */
export function keep(k: { readonly x: number; readonly y: number; readonly wide: number; readonly deep: number; readonly high: number; readonly turned?: number; readonly mat?: Mat }, fine: boolean): Part {
  const [c, s] = turn(k.turned ?? 0), a = k.wide / 2, b = k.deep / 2, mat = k.mat ?? "stone";
  const at = (u: number, v: number, z: number): V3 => [k.x + u * c - v * s, k.y + u * s + v * c, z];
  const ring = [[-a, -b], [a, -b], [a, b], [-a, b]] as const, faces: Face[] = [];
  for (let i = 0; i < 4; i++) {
    const [u0, v0] = ring[i]!, [u1, v1] = ring[(i + 1) % 4]!, m = 3;
    const on = (t: number, z: number): V3 => at(u0 + (u1 - u0) * t, v0 + (v1 - v0) * t, z);
    const top: V3[] = [];
    for (let j = m - 1; j >= 0; j--) { const q0 = j / (m - 0.45), q1 = Math.min(1, (j + 0.55) / (m - 0.45)); top.push(on(q1, k.high), on(q1, k.high + 0.7), on(q0, k.high + 0.7), ...(j > 0 ? [on(q0, k.high)] : [])); }
    faces.push(...face([on(0, 0), on(1, 0), ...top], mat, [0, 0, -1]));
    if (fine) for (const [t, z] of [[0.3, 0.42], [0.7, 0.42], [0.5, 0.72]] as const) faces.push(...face([on(t - 0.035, k.high * z), on(t + 0.035, k.high * z), on(t + 0.035, k.high * z + 0.8), on(t - 0.035, k.high * z + 0.8)], "dark", [0, 0, -1], { line: false, flat: true }));
  }
  return part(k.y - b, faces);
}

export const crown = (x: number, y: number, r: number): Part => { const p = flat([x, y, 0]); return { near: y, faces: [], hull: hullOf([{ x: p.x - r, y: p.y - r }, { x: p.x + r, y: p.y - r }, { x: p.x + r * 0.7, y: p.y }, { x: p.x - r * 0.7, y: p.y }, { x: p.x, y: p.y - r * 1.7 }]), lines: [], crown: { x: p.x, y: p.y, r }, tone: 0 }; };
/** A thing drawn straight on the sheet: broken stone, a wheel, a flag. */
export const drawn = (near: number, faces: ReadonlyArray<{ readonly pts: ReadonlyArray<readonly [number, number]>; readonly mat: Mat; readonly light: number; readonly line?: boolean; readonly flat?: boolean }>, more: Partial<Part> = {}): Part => part(near, faces.map((f) => ({ poly: f.pts.map(([x, y]) => ({ x, y })), mat: f.mat, light: f.light, run: { x: 0, y: 1 }, line: f.line ?? true, ...(f.flat ? { flat: true } : {}) })), more);
