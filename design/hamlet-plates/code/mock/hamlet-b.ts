// Issue #1200 design round, direction B: a hamlet drawn as a hamlet. Its handful of cottages (the engine's own masses for the place, so A and B house the same households) are brought down off the horizon onto the near meadow and drawn larger, loosely gathered with a byre and a hayrick, smoke from the hearths; inland about a green with its well and geese, by a river at a ford of stepping stones with washing on the bank and a punt, by the sea on a shingle strand with boats drawn up, nets on poles and a plank jetty. Every new draw is on the round's own named forks, so the ground, the sky, the rise and its figures stand as in A. Arithmetic only: no trigonometry, no power, no clock (`EXACT_MATH` and `PROSPECT_GLOBALS` in scripts/lint/source-shape.ts).
import { el, type SvgNode } from "../../../src/render/svg.ts";
import { createRng, type Rng } from "../../../src/core/rng.ts";
import { composeProspect } from "../../../src/prospect/compose.ts";
import { composeLandDressing, treatmentFor } from "../../../src/prospect/foreground.ts";
import type { ProspectInput } from "../../../src/prospect/input.ts";
import { VIEW_X0, VIEW_X1, type Mass, type ProspectGeometry, type Pt } from "../../../src/prospect/geometry.ts";
import type { PlateKeyEntry } from "../../../src/prospect/key.ts";
import { LIFT, WATER_BOTTOM } from "../../../src/prospect/dress/rise.ts";
import { groundSweep, hatchNode, poly, r1, stroke, treeClump, washOr, type Engraver } from "../../../src/prospect/dress/burin.ts";
import { gableMass } from "../../../src/prospect/dress/townscape-masses.ts";
import { waterEngraved } from "../../../src/prospect/dress/townscape.ts";
import { figureNodes } from "../../../src/prospect/dress/figures.ts";
import type { Direction } from "./engrave.ts";
import type { LayerContext, LayerOut } from "./picture.ts";

type WaterKind = "sea" | "river" | "none";
const waterOf = (input: ProspectInput): WaterKind => (input.harbor ? "sea" : input.onRiver ? "river" : "none");

/** The round's picks for how near the hamlet stands and how large it is drawn: stand-ins for the sitting, not ruled values. */
const S_FRONT = 1.55;
const S_BACK = 1.3;
const BACK_RAISE = 7;
const CLUSTER_CX = 372;
const DROP: Record<WaterKind, number> = { sea: 36, river: 40, none: 42 };
const RIVER_BAND = 16;
const BYRE = { w: 27, h: 7.5 };
const RICK = { w: 8, h: 8.5 };
const WELL_GAP = 30;

type Item =
  | { readonly kind: "cottage"; readonly m: Mass; readonly x: number; readonly w: number }
  | { readonly kind: "byre"; readonly x: number; readonly w: number }
  | { readonly kind: "rick"; readonly x: number; readonly w: number }
  | { readonly kind: "well"; readonly x: number; readonly w: number };

type Layout = {
  readonly water: WaterKind;
  readonly horizon: number;
  readonly y: number;
  readonly front: ReadonlyArray<Item>;
  readonly back: ReadonlyArray<{ readonly m: Mass; readonly x: number }>;
  readonly ford: number;
  readonly washing: readonly [number, number];
  readonly punt: number;
  readonly boats: ReadonlyArray<number>;
  readonly nets: number;
  readonly jetty: number;
};

const layoutRng = (input: ProspectInput): Rng => createRng(input.seed).fork(`prospect:${String(input.index)}:e:hamlet-seat`);

/** Where everything stands, from the place alone, so the key and the picture agree. Plate coordinates. */
export function layoutB(input: ProspectInput): Layout {
  const g0 = composeProspect({ ...input, ruined: false });
  const water = waterOf(input);
  const horizon = g0.ground.base + 2 + LIFT;
  const y = horizon + DROP[water];
  const rng = layoutRng(input);
  const front0 = g0.masses.filter((m) => m.raise === 0 && (m.form === "gable" || m.form === "ridge"));
  const back0 = g0.masses.filter((m) => m.raise > 0 && (m.form === "gable" || m.form === "ridge"));
  const byreRight = rng.next() < 0.5;
  const cottages: Item[] = front0.map((m) => ({ kind: "cottage", m, x: 0, w: m.w * S_FRONT }));
  const middle: Item[] =
    water === "none" && cottages.length >= 2
      ? [...cottages.slice(0, 1), { kind: "well", x: 0, w: WELL_GAP }, ...cottages.slice(1)]
      : cottages;
  const ends: [Item, Item] = [
    { kind: "rick", x: 0, w: RICK.w * S_FRONT },
    { kind: "byre", x: 0, w: BYRE.w * S_FRONT },
  ];
  const row = byreRight ? [ends[0], ...middle, ends[1]] : [ends[1], ...middle, ends[0]];
  const gaps = row.slice(1).map(() => 2 + rng.next() * 6);
  const total = row.reduce((sum, it) => sum + it.w, 0) + gaps.reduce((s, g) => s + g, 0);
  const x0 = Math.min(VIEW_X1 - 14 - total, CLUSTER_CX - total / 2);
  let x = x0;
  const front = row.map((it, i) => {
    const placed = { ...it, x };
    x += it.w + (gaps[i] ?? 0);
    return placed;
  });
  const placedCottages = front.filter((it) => it.kind === "cottage");
  const back = back0.map((m, i) => {
    const anchor = placedCottages[i % Math.max(1, placedCottages.length)];
    const ax = anchor === undefined ? CLUSTER_CX : anchor.x + anchor.w * (0.55 + rng.next() * 0.35);
    return { m, x: ax };
  });
  const left = x0;
  const right = x0 + total;
  return {
    water,
    horizon,
    y,
    front,
    back,
    ford: left - 34 - rng.next() * 10,
    washing: [right - 62 - rng.next() * 20, right - 20 - rng.next() * 10],
    punt: left + 10 + rng.next() * 30,
    boats: [left + 12 + rng.next() * 20, left + 56 + rng.next() * 30],
    nets: left - 32 - rng.next() * 8,
    jetty: Math.min(VIEW_X1 - 60, right - 8),
  };
}

const local = (m: Mass): Mass => ({ ...m, x: -m.w / 2, base: 0, raise: 0, broken: false });

function cottage(e: Engraver, m: Mass, cx: number, base: number, s: number): SvgNode {
  return el("g", { transform: `translate(${r1(cx)} ${r1(base)}) scale(${s})` }, gableMass(e, local(m), 0.8, false));
}

/** The top of a cottage's hearth: its chimney where the engine draws one, else the roof's peak. */
function hearthTop(m: Mass, cx: number, base: number, s: number): Pt {
  if (m.form === "ridge" && m.w > 18) {
    const gh = Math.min(7, m.h * 0.4);
    return { x: cx + (-m.w / 2 + m.w * 0.62 + 1.3) * s, y: base - (m.h + gh + 3.4) * s };
  }
  const gh = Math.min(9, m.h * 0.45);
  return { x: cx, y: base - (m.h + gh) * s };
}

function byre(e: Engraver, x: number, base: number, s: number): SvgNode {
  const { w, h } = BYRE;
  const top = -h;
  const roof = [
    { x: -0.8, y: top },
    { x: 4.5, y: top - 6 },
    { x: w - 4.5, y: top - 6 },
    { x: w + 0.8, y: top },
  ];
  const nodes: SvgNode[] = [
    el("path", { d: `M0 0V${top}H${w}V0Z`, fill: e.paper, ...stroke(e, 0.8) }),
    hatchNode(e, [{ x: w * 0.78, y: top }, { x: w, y: top }, { x: w, y: 0 }, { x: w * 0.78, y: 0 }], 6, 1.5, 0.42, 0.9),
    el("path", { d: poly(roof), fill: washOr(e, "hill"), ...stroke(e, 0.8) }),
    hatchNode(e, roof, 5, 1.1, 0.3, 0.75),
    el("path", { d: `M4.5 ${r1(top - 6)}H${r1(w - 4.5)}`, fill: "none", ...stroke(e, 1.0) }),
    el("path", { d: `M${r1(w * 0.36)} 0V${r1(top + 1.4)}H${r1(w * 0.36 + 6.4)}V0Z`, fill: e.ink }),
    el("path", { d: `M${r1(w * 0.36)} ${r1(top + 4.6)}H${r1(w * 0.36 + 6.4)}`, fill: "none", stroke: e.paper, "stroke-width": 0.4 }),
    el("rect", { x: r1(w * 0.14), y: r1(top + 2), width: 2.6, height: 1.2, fill: e.ink }),
  ];
  return el("g", { transform: `translate(${r1(x)} ${r1(base)}) scale(${s})` }, nodes);
}

function rick(e: Engraver, x: number, base: number, s: number): SvgNode {
  const { w, h } = RICK;
  const body = `M0 0V${r1(-h * 0.35)}Q-0.4 ${r1(-h * 1.05)} ${r1(w / 2)} ${r1(-h * 1.2)}Q${r1(w + 0.4)} ${r1(-h * 1.05)} ${w} ${r1(-h * 0.35)}V0Z`;
  const shade: Pt[] = [
    { x: w * 0.62, y: -h * 1.1 },
    { x: w * 0.9, y: -h * 0.85 },
    { x: w, y: -h * 0.35 },
    { x: w, y: 0 },
    { x: w * 0.7, y: 0 },
  ];
  const nodes: SvgNode[] = [
    el("path", { d: body, fill: washOr(e, "ground"), ...stroke(e, 0.7) }),
    hatchNode(e, shade, 3, 1.3, 0.3, 0.8),
    el("path", { d: `M0.3 ${r1(-h * 0.35)}Q${r1(w / 2)} ${r1(-h * 0.22)} ${r1(w - 0.3)} ${r1(-h * 0.35)}M0.6 ${r1(-h * 0.7)}Q${r1(w / 2)} ${r1(-h * 0.58)} ${r1(w - 0.6)} ${r1(-h * 0.7)}`, fill: "none", stroke: e.ink, "stroke-width": 0.35 }),
    el("path", { d: `M${r1(w / 2)} ${r1(-h * 1.2)}v-2`, fill: "none", ...stroke(e, 0.6) }),
  ];
  return el("g", { transform: `translate(${r1(x)} ${r1(base)}) scale(${s})` }, nodes);
}

function well(e: Engraver, cx: number, base: number, s: number): SvgNode {
  const nodes: SvgNode[] = [
    el("path", { d: "M-3.4 0V-3.2H3.4V0Z", fill: e.paper, ...stroke(e, 0.7) }),
    hatchNode(e, [{ x: 1.2, y: -3.2 }, { x: 3.4, y: -3.2 }, { x: 3.4, y: 0 }, { x: 1.2, y: 0 }], 6, 1.1, 0.35, 0.9),
    el("path", { d: "M-3.4 -1.6H3.4M-1.2 -3.2V-1.6M1.6 -1.6V0", fill: "none", stroke: e.ink, "stroke-width": 0.3 }),
    el("path", { d: "M-2.8 -3.2V-9.6M2.8 -3.2V-9.6M-3.6 -8.4H3.6", fill: "none", ...stroke(e, 0.6) }),
    el("path", { d: poly([{ x: -4.6, y: -9.4 }, { x: 0, y: -12.6 }, { x: 4.6, y: -9.4 }]), fill: washOr(e, "roof"), ...stroke(e, 0.6) }),
    el("path", { d: "M0.6 -8.4V-5.6", fill: "none", stroke: e.ink, "stroke-width": 0.35 }),
    el("path", { d: "M-0.4 -5.6h2v1.8h-2Z", fill: e.paper, ...stroke(e, 0.4) }),
  ];
  return el("g", { transform: `translate(${r1(cx)} ${r1(base)}) scale(${s})` }, nodes);
}

/** A pale lens of mown green, a polygon round its centre from fixed offsets (no trigonometry). */
const LENS: ReadonlyArray<readonly [number, number]> = [
  [-1, 0], [-0.86, -0.5], [-0.5, -0.86], [0, -1], [0.5, -0.86], [0.86, -0.5],
  [1, 0], [0.86, 0.5], [0.5, 0.86], [0, 1], [-0.5, 0.86], [-0.86, 0.5],
];
function green(e: Engraver, cx: number, cy: number, rx: number, ry: number, rng: Rng): SvgNode[] {
  const pts = LENS.map(([dx, dy]) => ({ x: cx + dx * rx * (0.92 + rng.next() * 0.16), y: cy + dy * ry }));
  return [
    el("path", { d: poly(pts), fill: washOr(e, "grass"), stroke: e.ink, "stroke-width": 0.4, "stroke-dasharray": "1.2 1.4", "stroke-opacity": 0.7 }),
  ];
}

function goose(e: Engraver, x: number, y: number, flip: boolean): SvgNode {
  const d = "M0 0q1.6 -2.2 4.6 -1.5q1 -0.1 1.3 -2.6q0.2 -1 1.1 -0.7l0.9 0.5l-1 0.2q-0.6 2.2 -0.3 3.2q0.4 1.6 -2.1 2.2q-3 0.6 -4.5 -1.3Z";
  return el("path", { d, transform: `translate(${r1(x)} ${r1(y)}) scale(${flip ? -1 : 1} 1)`, fill: e.paper, ...stroke(e, 0.5) });
}

function smoke(e: Engraver, from: Pt, lean: number, rng: Rng): SvgNode {
  const h = 9 + rng.next() * 5;
  const d =
    `M${r1(from.x)} ${r1(from.y)}q${r1(-2.4 + lean)} ${r1(-h * 0.3)} ${r1(lean * 1.4)} ${r1(-h * 0.5)}` +
    `q${r1(2.6 + lean)} ${r1(-h * 0.22)} ${r1(lean * 1.6)} ${r1(-h * 0.5)}` +
    `M${r1(from.x + 0.8)} ${r1(from.y - h * 0.3)}q${r1(2 + lean)} ${r1(-h * 0.3)} ${r1(lean * 2.2 + 0.6)} ${r1(-h * 0.62)}`;
  return el("path", { d, fill: "none", stroke: e.ink, "stroke-width": 0.6, "stroke-opacity": 0.72, "stroke-linecap": "round" });
}

function stones(e: Engraver, x: number, y0: number, y1: number, rng: Rng): { nodes: SvgNode[]; gaps: Array<{ x0: number; x1: number; y0: number; y1: number }> } {
  const n = 6;
  const parts: string[] = [];
  const gaps: Array<{ x0: number; x1: number; y0: number; y1: number }> = [];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const sx = x + t * 26 + (rng.next() - 0.5) * 2;
    const sy = y0 + 2 + t * (y1 - y0 - 3);
    const w = 3.2 + t * 1.6;
    parts.push(`M${r1(sx - w)} ${r1(sy)}q0 ${r1(-w * 0.5)} ${r1(w)} ${r1(-w * 0.5)}q${r1(w)} 0 ${r1(w)} ${r1(w * 0.5)}Z`);
    gaps.push({ x0: sx - w - 1.5, x1: sx + w + 1.5, y0: sy - w * 0.5 - 1, y1: sy + 1 });
  }
  return { nodes: [el("path", { d: parts.join(""), fill: e.paper, ...stroke(e, 0.7) })], gaps };
}

function washing(e: Engraver, x0: number, x1: number, base: number, rng: Rng): SvgNode[] {
  const top = base - 14;
  const sag = 3;
  const cloths: SvgNode[] = [];
  const fills = [e.paper, washOr(e, "cartouche"), e.paper, washOr(e, "ground"), e.paper];
  const n = 4 + Math.floor(rng.next() * 2);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.6) / (n + 0.2);
    const cx = x0 + t * (x1 - x0);
    const cy = top + 4 * sag * t * (1 - t);
    const w = 3 + rng.next() * 2.4;
    const h = 4 + rng.next() * 3.4;
    cloths.push(el("path", { d: `M${r1(cx - w / 2)} ${r1(cy)}h${r1(w)}l-0.3 ${r1(h)}h${r1(-w + 0.6)}Z`, fill: fills[i % fills.length]!, ...stroke(e, 0.45) }));
  }
  return [
    el("path", { d: `M${r1(x0)} ${r1(base)}V${r1(top - 1)}M${r1(x1)} ${r1(base)}V${r1(top - 1)}`, fill: "none", ...stroke(e, 0.8) }),
    el("path", { d: `M${r1(x0)} ${r1(top)}Q${r1((x0 + x1) / 2)} ${r1(top + 2 * sag)} ${r1(x1)} ${r1(top)}`, fill: "none", stroke: e.ink, "stroke-width": 0.4 }),
    ...cloths,
  ];
}

function punt(e: Engraver, x: number, y: number): SvgNode[] {
  return [
    el("path", { d: `M${r1(x - 10)} ${r1(y)}h20l-2.2 2.6h-15.6Z`, fill: washOr(e, "wood"), ...stroke(e, 0.7) }),
    el("path", { d: `M${r1(x + 4)} ${r1(y + 2)}l9 -12`, fill: "none", ...stroke(e, 0.5) }),
  ];
}

function boat(e: Engraver, x: number, y: number, tilt: number, s: number): SvgNode {
  return el("g", { transform: `translate(${r1(x)} ${r1(y)}) rotate(${tilt}) scale(${s})` }, [
    el("path", { d: "M-11 0q11 5.5 22 0l-2.5 -3h-17Z", fill: e.paper, ...stroke(e, 0.9) }),
    hatchNode(e, [{ x: -10, y: -2.5 }, { x: 10, y: -2.5 }, { x: 7, y: 2.4 }, { x: -7, y: 2.4 }], 0, 1.2, 0.35),
    el("path", { d: "M-6 -3v-1.4M5 -3v-1.4", fill: "none", ...stroke(e, 0.5) }),
  ]);
}

function nets(e: Engraver, x: number, base: number): SvgNode[] {
  const top = base - 15;
  const poles = [x, x + 11, x + 22];
  const drape: Pt[] = [
    { x: poles[0]!, y: top + 1 },
    { x: (poles[0]! + poles[1]!) / 2, y: top + 4 },
    { x: poles[1]!, y: top + 1 },
    { x: (poles[1]! + poles[2]!) / 2, y: top + 4.4 },
    { x: poles[2]!, y: top + 1 },
    { x: poles[2]!, y: top + 9 },
    { x: (poles[1]! + poles[2]!) / 2, y: top + 11 },
    { x: poles[1]!, y: top + 9.6 },
    { x: (poles[0]! + poles[1]!) / 2, y: top + 11.4 },
    { x: poles[0]!, y: top + 9 },
  ];
  return [
    el("path", { d: poles.map((p) => `M${r1(p)} ${r1(base)}V${r1(top)}`).join(""), fill: "none", ...stroke(e, 0.8) }),
    hatchNode(e, drape, 1.1, 1.5, 0.3, 0.85),
    hatchNode(e, drape, -1.1, 1.5, 0.3, 0.85),
    el("path", { d: `M${r1(poles[0]!)} ${r1(top + 1)}Q${r1((poles[0]! + poles[1]!) / 2)} ${r1(top + 5.6)} ${r1(poles[1]!)} ${r1(top + 1)}Q${r1((poles[1]! + poles[2]!) / 2)} ${r1(top + 6)} ${r1(poles[2]!)} ${r1(top + 1)}`, fill: "none", stroke: e.ink, "stroke-width": 0.5 }),
  ];
}

function jetty(e: Engraver, x: number, shore: number): SvgNode[] {
  const x1 = x + 42;
  const y1 = shore + 10;
  const posts: string[] = [];
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    posts.push(`M${r1(x + 4 + t * 36)} ${r1(shore + 1 + t * 8.6)}v7`);
  }
  return [
    el("path", { d: `M${r1(x)} ${r1(shore)}L${r1(x1)} ${r1(y1)}l0 1.6L${r1(x)} ${r1(shore + 1.6)}Z`, fill: washOr(e, "ground"), ...stroke(e, 0.9) }),
    el("path", { d: posts.join(""), fill: "none", ...stroke(e, 0.8) }),
  ];
}

/** The trees among the cottages, by the ground in front: none on the strand or the bare hills, whose dressing already stands its own. */
const speciesFor = (input: ProspectInput): "round" | "pine" | "palm" | null => {
  const t = treatmentFor(input.foreground);
  return t === "strand" || t === "scrub" ? null : t === "pines" ? "pine" : t === "palms" ? "palm" : "round";
};

function shoreStrip(e: Engraver, horizon: number, shore: number, rng: Rng): SvgNode[] {
  const land = [
    { x: VIEW_X0, y: horizon },
    { x: VIEW_X1, y: horizon },
    { x: VIEW_X1, y: shore },
    { x: VIEW_X0, y: shore },
  ];
  const shingle = [
    { x: VIEW_X0, y: shore - 6 },
    { x: VIEW_X1, y: shore - 6 },
    { x: VIEW_X1, y: shore },
    { x: VIEW_X0, y: shore },
  ];
  const dots: string[] = [];
  for (let i = 0; i < 90; i++) dots.push(`M${r1(VIEW_X0 + rng.next() * (VIEW_X1 - VIEW_X0))} ${r1(shore - 5.5 + rng.next() * 5)}h0.6`);
  return [
    el("path", { d: poly(land), fill: washOr(e, "grass"), stroke: "none" }),
    ...groundSweep(e, land, 0.05, 3.2, rng, 26),
    el("path", { d: poly(shingle), fill: washOr(e, "ground"), stroke: "none" }),
    el("path", { d: dots.join(""), fill: "none", stroke: e.ink, "stroke-width": 0.6, "stroke-opacity": 0.6, "stroke-linecap": "round" }),
  ];
}

function hamletLayer(c: LayerContext): LayerOut {
  const { e, rng, input } = c;
  const L = layoutB(input);
  const y = L.y;
  const out: SvgNode[] = [];
  if (L.water === "sea") out.push(...shoreStrip(e, L.horizon, y + 5, rng));
  if (L.water === "river") {
    const y0 = y + 6;
    const y1 = y0 + RIVER_BAND;
    const ford = stones(e, L.ford, y0, y1, rng);
    out.push(...waterEngraved(e, VIEW_X0, VIEW_X1, y0, y1, [...ford.gaps, { x0: L.punt - 12, x1: L.punt + 12, y0: y0, y1: y0 + 4 }], rng));
    out.push(el("path", { d: `M${VIEW_X0} ${r1(y1)}H${VIEW_X1}`, fill: "none", ...stroke(e, 1.0) }));
    out.push(...ford.nodes, ...punt(e, L.punt, y0 + 1.2));
  }
  const sp = speciesFor(input);
  const cluster = L.front.map((it) => ({ x0: it.x, x1: it.x + it.w }));
  const lo = Math.min(...cluster.map((b) => b.x0));
  const hi = Math.max(...cluster.map((b) => b.x1));
  if (sp !== null) {
    out.push(...treeClump(e, lo - 6, y - 1, 3.6 + rng.next() * 0.8, rng, sp));
    out.push(...treeClump(e, hi + 4, y - 3, 3.2 + rng.next() * 0.8, rng, sp));
  }
  for (const b of L.back) out.push(cottage(e, b.m, b.x, y - BACK_RAISE, S_BACK));
  const hearths: Pt[] = L.back.map((b) => hearthTop(b.m, b.x, y - BACK_RAISE, S_BACK));
  const wellAt = L.front.find((it) => it.kind === "well");
  if (wellAt !== undefined) out.push(...green(e, wellAt.x + wellAt.w / 2, y + 5, wellAt.w * 0.9 + 18, 4.2, rng));
  for (const it of L.front) {
    if (it.kind === "cottage") {
      out.push(cottage(e, it.m, it.x + it.w / 2, y, S_FRONT));
      hearths.push(hearthTop(it.m, it.x + it.w / 2, y, S_FRONT));
    } else if (it.kind === "byre") out.push(byre(e, it.x, y, S_FRONT));
    else if (it.kind === "rick") out.push(rick(e, it.x, y, S_FRONT));
  }
  const lean = rng.next() < 0.5 ? -1.2 : 1.2;
  const lit = hearths.filter((_, i) => i % 2 === 0 || hearths.length <= 2).slice(0, 3);
  for (const h of lit) out.push(smoke(e, h, lean, rng));
  if (wellAt !== undefined) {
    const wx = wellAt.x + wellAt.w / 2;
    out.push(well(e, wx, y + 5.5, S_FRONT));
    out.push(goose(e, wx - 22, y + 8.5, false), goose(e, wx - 14, y + 9.5, false), goose(e, wx + 16, y + 8, true));
    out.push(figureNodes(e, { kind: "waterbearer", x: wx + 9, y: y + 6.5, h: 15, flip: true }, input.arms));
  }
  if (L.water === "river") {
    out.push(...washing(e, L.washing[0], L.washing[1], y + 4, rng));
    out.push(figureNodes(e, { kind: "waterbearer", x: L.washing[0] - 7, y: y + 5, h: 15, flip: false }, input.arms));
  }
  if (L.water === "sea") {
    out.push(...nets(e, L.nets, y + 3));
    out.push(boat(e, L.boats[0]!, y + 3.5, -6, 1.15), boat(e, L.boats[1]!, y + 4, 5, 1.05));
    out.push(...jetty(e, L.jetty, y + 4.5));
    out.push(figureNodes(e, { kind: "fisher", x: L.nets + 30, y: y + 4, h: 15, flip: true }, input.arms));
  }
  return { nodes: out, ...(L.water === "sea" ? { serpentY: y + 34 } : {}) };
}

function geometryB(g: ProspectGeometry, input: ProspectInput): ProspectGeometry {
  const L = layoutB(input);
  const base = { ...g, masses: [], walls: [] };
  if (L.water === "sea" && g.water !== null) {
    const y0 = L.y + 5 - LIFT;
    return {
      ...base,
      water: { kind: "sea", y0, y1: g.water.y1 },
      foreground: g.foreground
        .filter((f) => f.kind !== "beachedHulls" && f.kind !== "jetty" && f.kind !== "nets")
        .map((f) => (f.kind === "seaSerpent" ? { ...f, y: y0 + 24 } : f)),
    };
  }
  if (L.water === "river") {
    const rng = createRng(input.seed).fork(`prospect:${String(input.index)}:e:hamlet-land`);
    const land = composeLandDressing(treatmentFor(input.foreground), input.kind, g.ground, rng, { built: true, frontRow: [] });
    return { ...base, water: null, foreground: [...land, ...g.foreground] };
  }
  return base;
}

function keyB(_g: ProspectGeometry, input: ProspectInput): ReadonlyArray<PlateKeyEntry> {
  const L = layoutB(input);
  const at = (label: string, x: number, plateY: number): PlateKeyEntry => ({ letter: "", label, x, y: plateY - LIFT, town: null });
  if (L.water === "river") return [at("The Ford", L.ford + 13, L.y - 4)];
  if (L.water === "sea") return [at("The Jetty", L.jetty + 34, L.y + 1)];
  const w = L.front.find((it) => it.kind === "well");
  return w === undefined ? [] : [at("The Well", w.x + w.w / 2, L.y - 20)];
}

export const directionB = (epithet: Direction["epithet"]): Direction => ({
  geometry: geometryB,
  ...(epithet === undefined ? {} : { epithet }),
  keyFeatures: keyB,
  layer: hamletLayer,
});

/** WATER_BOTTOM is re-exported for the build's own checks. */
export const PLATE_WATER_BOTTOM = WATER_BOTTOM;
