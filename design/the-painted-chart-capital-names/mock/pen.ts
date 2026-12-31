// Issue #1616, second sitting, A, "inked", and B. The same solids drawn with a pen: a thin dark line, hatching on the side away from the sun, and a wash laid thin over paper. On a painted sheet the wash has colour; in one of today's dresses it is that dress's own ink and paper and no more.
import { el, type SvgNode } from "../../../src/render/svg.ts";
import { FINE_FROM, MARK_BOX, placeParts, type Kind } from "./places.ts";
import type { Face, Mat, P2, Part } from "./solids.ts";

export type Nib = { readonly id: string; readonly ink: string; readonly paper: string; readonly wash: Readonly<Partial<Record<Mat, readonly [string, string]>>>; readonly pool: { readonly fill: string; readonly o: number }; readonly line: number };
/** Each wash as its lit and its shaded colour, both picked for the picture. */
export const PAINTED_NIB: Nib = {
  id: "pen", ink: "#23150c", paper: "#f3e7cb", line: 1,
  wash: { wall: ["#f3e6c9", "#cdb593"], tile: ["#cf8f70", "#96543c"], brown: ["#c3a076", "#86643f"], slate: ["#b3c0c4", "#73848f"], thatch: ["#e6d3a0", "#b79a62"], stone: ["#efe4ca", "#bcab8e"], timber: ["#c7a47c", "#8c6a48"], dark: ["#4a372a", "#3a2a20"], earth: ["#cdb58c", "#cdb58c"], leaf: ["#b9bf88", "#7f8c55"], water: ["#b9d6d3", "#9fc3c2"] },
  pool: { fill: "#0c110a", o: 0.5 },
};
/** One of today's engraved dresses: its ink, its paper, and its paper a little shaded, which is mine. */
export const dressNib = (id: string, ink: string, paper: string, shade: string): Nib => ({ id, ink, paper, line: 1, wash: Object.fromEntries((["wall", "tile", "brown", "slate", "thatch", "stone", "timber", "leaf", "earth", "water"] as const).map((m) => [m, m === "wall" || m === "stone" || m === "leaf" || m === "water" ? [paper, paper] : [paper, shade]])), pool: { fill: ink, o: 0 } });

/** The pen's width in the drawing's own units: near a quarter of a sheet unit on the whole map, and about half of one on the deepest close-up, where the drawing is three times as large. */
const penWidth = (nib: Nib, growth: number): number => (0.27 * nib.line) / Math.pow(growth, 0.6);
const n2 = (v: number): string => (Math.round(v * 100) / 100).toString();
const path = (pts: ReadonlyArray<P2>, close = true): string => `M${pts.map((q) => `${n2(q.x)} ${n2(q.y)}`).join("L")}${close ? "Z" : ""}`;
/** A hand's waver: the same for the same corner, so faces that share a corner still meet. */
const waver = (q: P2, by: number): P2 => { const a = Math.imul(Math.round(q.x * 97) ^ 0x5bd1, 0x27d4eb2f) ^ Math.imul(Math.round(q.y * 89) ^ 0x1f35, 0x165667b1), b = Math.imul(a ^ (a >>> 15), 0x2c1b3c6d); return { x: q.x + ((((b >>> 4) & 1023) / 1023) - 0.5) * by, y: q.y + ((((b >>> 16) & 1023) / 1023) - 0.5) * by }; };

/** Strokes across a face in the way it runs, cut to its edges by crossing it with each line in turn. */
function hatch(poly: ReadonlyArray<P2>, run: P2, gap: number, inset: number): P2[][] {
  const nx = run.y, ny = -run.x, across = poly.map((q) => q.x * nx + q.y * ny), lo = Math.min(...across), hi = Math.max(...across), out: P2[][] = [];
  for (let c = lo + gap * 0.6; c < hi; c += gap) {
    const cuts: number[] = [];
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = across[j]!, b = across[i]!; if (a > c === b > c) continue; const t = (c - a) / (b - a), x = poly[j]!.x + (poly[i]!.x - poly[j]!.x) * t, y = poly[j]!.y + (poly[i]!.y - poly[j]!.y) * t; cuts.push(x * run.x + y * run.y); }
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) { const a = cuts[i]! + inset, b = cuts[i + 1]! - inset * 1.6; if (b - a > gap * 0.5) out.push([{ x: c * nx + a * run.x, y: c * ny + a * run.y }, { x: c * nx + b * run.x, y: c * ny + b * run.y }]); }
  }
  return out;
}

const REALM = "realm";
function drawPart(part: Part, nib: Nib, growth: number, tint: string | null): SvgNode[] {
  const w = penWidth(nib, growth), fine = growth >= FINE_FROM, gap = fine ? 0.36 / Math.sqrt(growth / 1.8) : 0.66 / Math.sqrt(growth);
  const out: SvgNode[] = [];
  if (part.crown) {
    const { x, y, r } = part.crown, lobes = [[-0.95, -0.35], [-1.05, -1.05], [-0.45, -1.72], [0.35, -1.75], [0.98, -1.2], [0.98, -0.42], [0.3, 0]].map(([a, b]) => ({ x: x + a! * r, y: y + b! * r * 0.9 }));
    const round = `M${n2(lobes[6]!.x)} ${n2(lobes[6]!.y)}${lobes.map((q) => `A${n2(r * 0.52)} ${n2(r * 0.52)} 0 0 1 ${n2(q.x)} ${n2(q.y)}`).join("")}Z`;
    const [lit, dark] = nib.wash.leaf!;
    return [el("path", { d: round, fill: lit, stroke: nib.ink, "stroke-width": n2(w * 0.85) }), el("path", { d: hatch(lobes, { x: 0.35, y: 0.94 }, gap * 0.8, 0.1).filter(([a]) => a!.x > x - r * 0.1).map((s) => path(s, false)).join(""), fill: "none", stroke: dark === lit ? nib.ink : nib.ink, "stroke-width": n2(w * 0.62), "stroke-linecap": "round" })];
  }
  const fills = new Map<string, string>(), put = (c: string, d: string): void => { fills.set(c, (fills.get(c) ?? "") + d); };
  const inks: string[] = [], heavy: string[] = [], thin: string[] = [];
  const by = 0.14 / Math.sqrt(growth), at = (f: Face): P2[] => f.poly.map((q) => waver(q, by));
  for (const f of part.faces) {
    const poly = at(f), pair = f.mat === REALM ? [tint ?? nib.paper, tint ?? nib.paper] : (nib.wash[f.mat] ?? [nib.ink, nib.ink]);
    const shaded = f.light < 0.42, colour = f.mat === "dark" ? nib.ink : shaded ? pair[1]! : pair[0]!;
    /** Later faces cover earlier ones, so a colour already used must be put down afresh: each run of one colour is its own path. */
    const last = [...fills.keys()].pop();
    if (last !== undefined && last.split("|")[0] === colour) put(last, path(poly)); else put(`${colour}|${fills.size}`, path(poly));
    if (f.line) (shaded ? heavy : inks).push(path(poly));
    if (f.mat === "stone" && f.flat && !fine) continue;
    const isRoof = f.mat === "tile" || f.mat === "brown" || f.mat === "slate" || f.mat === "thatch";
    if (f.mat === "dark" || f.flat || f.mat === REALM) continue;
    if (shaded) thin.push(...hatch(poly, f.run, gap, 0.06).map((s) => path(s, false)), ...(fine && f.light < 0.24 ? hatch(poly, { x: f.run.x * 0.77 - f.run.y * 0.64, y: f.run.x * 0.64 + f.run.y * 0.77 }, gap * 1.5, 0.05).map((s) => path(s, false)) : []));
    else if (part.round && f.light < 0.62) thin.push(...hatch(poly, f.run, gap * 1.7, 0.3).map((s) => path(s, false)));
    else if (isRoof && fine) thin.push(...hatch(poly, f.run, gap * 1.9, 0.22).map((s) => path(s, false)));
    else if (isRoof && f.light < 0.72) thin.push(...hatch(poly, f.run, gap * 1.5, 0.12).map((s) => path(s, false)));
  }
  for (const [c, d] of fills) out.push(el("path", { d, fill: c.split("|")[0]! }));
  if (thin.length) out.push(el("path", { d: thin.join(""), fill: "none", stroke: nib.ink, "stroke-width": n2(w * 0.6), "stroke-linecap": "round" }));
  if (part.round) inks.push(path(part.hull.map((q) => waver(q, by * 0.5))));
  if (heavy.length) out.push(el("path", { d: heavy.join(""), fill: "none", stroke: nib.ink, "stroke-width": n2(w * 1.25), "stroke-linejoin": "round" }));
  inks.push(...part.lines.map((l) => path(l, false)));
  if (inks.length) out.push(el("path", { d: inks.join(""), fill: "none", stroke: nib.ink, "stroke-width": n2(w), "stroke-linejoin": "round", "stroke-linecap": "round" }));
  return out;
}

/** The shade a place throws east: a soft pool on a painted sheet, and short level strokes of the pen on either. */
const shade = (b: { x: number; y: number; w: number; h: number }, mid: number, nib: Nib, growth: number): SvgNode[] => {
  const low = b.y + b.h, w = (0.3 * nib.line) / Math.pow(growth, 0.72), n = growth >= 1.5 ? 5 : 3, right = b.x + b.w;
  const strokes = Array.from({ length: n }, (_, i) => { const y = low - 0.15 - (i * b.w * 0.17) / n, a = right - b.w * (0.2 - i * 0.045), e = right + b.w * (0.13 - Math.abs(i - 1.4) * 0.02); return `M${n2(a)} ${n2(y)}L${n2(e)} ${n2(y - 0.05)}`; }).join("");
  return [
    ...(nib.pool.o > 0 ? [el("ellipse", { cx: n2(mid + b.w * 0.1), cy: n2(low - b.w * 0.07), rx: n2(b.w * 0.58), ry: n2(b.w * 0.16), fill: `url(#pm-${nib.id}-pool)`, "fill-opacity": nib.pool.o })] : []),
    el("path", { d: strokes, fill: "none", stroke: nib.ink, "stroke-width": n2(w * 0.7), "stroke-linecap": "round", "stroke-opacity": 0.75 }),
  ];
};

const isFlag = (p: Part): boolean => p.faces.some((f) => f.mat === REALM);
export const penId = (kind: Kind, nib: Nib): string => `pm-${nib.id}-${kind}`;
/** One drawing of each kind, kept once and used wherever that kind stands; a realm's flag is drawn where it flies, since its colour is the realm's. */
export const penDefs = (nib: Nib, growth: number, kinds: ReadonlyArray<Kind>): SvgNode[] => [...(nib.pool.o > 0 ? [el("radialGradient", { id: `pm-${nib.id}-pool` }, [[0, 1], [0.55, 0.72], [1, 0]].map(([o, a]) => el("stop", { offset: o!, "stop-color": nib.pool.fill, "stop-opacity": a! })))] : []), ...kinds.map((kind) => {
  const b = MARK_BOX[kind], mid = b.x + b.w / 2;
  return el("g", { id: penId(kind, nib) }, [
    ...(kind === "farmstead" ? [] : shade(b, mid, nib, growth)),
    ...placeParts(kind, growth).filter((p) => !isFlag(p)).flatMap((p) => drawPart(p, nib, growth, null)),
  ]);
})];
export function penUse(kind: Kind, nib: Nib, at: { readonly x: number; readonly y: number; readonly k: number }, growth: number, tint: string | null): SvgNode[] {
  const transform = `translate(${at.x.toFixed(2)} ${at.y.toFixed(2)}) scale(${at.k.toFixed(3)})`, flags = placeParts(kind, growth).filter(isFlag);
  return [el("use", { href: `#${penId(kind, nib)}`, transform }), ...(flags.length ? [el("g", { class: "seat-flag", transform }, flags.flatMap((p) => drawPart(p, nib, growth, tint)))] : [])];
}
