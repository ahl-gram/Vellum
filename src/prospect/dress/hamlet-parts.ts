// The pieces of a hamlet's near meadow, as Issue #1200's design round drew them (its sitting, comment 7261188158).
import { el, type SvgNode } from "../../render/svg.ts";
import type { Rng } from "../../core/rng.ts";
import { VIEW_X0, VIEW_X1, type Mass, type Pt } from "../geometry.ts";
import { groundSweep, hatchNode, poly, r1, stroke, washOr, type Engraver } from "./burin.ts";
import { gableMass } from "./townscape-masses.ts";

export const BYRE = { w: 27, h: 7.5 };
export const RICK = { w: 8, h: 8.5 };

const local = (m: Mass): Mass => ({ ...m, x: -m.w / 2, base: 0, raise: 0, broken: false });

export function cottage(e: Engraver, m: Mass, cx: number, base: number, s: number): SvgNode {
  return el("g", { transform: `translate(${r1(cx)} ${r1(base)}) scale(${s})` }, gableMass(e, local(m), 0.8, false));
}

export function hearthTop(m: Mass, cx: number, base: number, s: number): Pt {
  if (m.form === "ridge" && m.w > 18) {
    const gh = Math.min(7, m.h * 0.4);
    return { x: cx + (-m.w / 2 + m.w * 0.62 + 1.3) * s, y: base - (m.h + gh + 3.4) * s };
  }
  const gh = Math.min(9, m.h * 0.45);
  return { x: cx, y: base - (m.h + gh) * s };
}

export function byre(e: Engraver, x: number, base: number, s: number): SvgNode {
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
    hatchNode(
      e,
      [
        { x: w * 0.78, y: top },
        { x: w, y: top },
        { x: w, y: 0 },
        { x: w * 0.78, y: 0 },
      ],
      6,
      1.5,
      0.42,
      0.9,
    ),
    el("path", { d: poly(roof), fill: washOr(e, "hill"), ...stroke(e, 0.8) }),
    hatchNode(e, roof, 5, 1.1, 0.3, 0.75),
    el("path", { d: `M4.5 ${r1(top - 6)}H${r1(w - 4.5)}`, fill: "none", ...stroke(e, 1.0) }),
    el("path", { d: `M${r1(w * 0.36)} 0V${r1(top + 1.4)}H${r1(w * 0.36 + 6.4)}V0Z`, fill: e.ink }),
    el("path", {
      d: `M${r1(w * 0.36)} ${r1(top + 4.6)}H${r1(w * 0.36 + 6.4)}`,
      fill: "none",
      stroke: e.paper,
      "stroke-width": 0.4,
    }),
    el("rect", { x: r1(w * 0.14), y: r1(top + 2), width: 2.6, height: 1.2, fill: e.ink }),
  ];
  return el("g", { transform: `translate(${r1(x)} ${r1(base)}) scale(${s})` }, nodes);
}

export function rick(e: Engraver, x: number, base: number, s: number): SvgNode {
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
    el("path", {
      d: `M0.3 ${r1(-h * 0.35)}Q${r1(w / 2)} ${r1(-h * 0.22)} ${r1(w - 0.3)} ${r1(-h * 0.35)}M0.6 ${r1(-h * 0.7)}Q${r1(w / 2)} ${r1(-h * 0.58)} ${r1(w - 0.6)} ${r1(-h * 0.7)}`,
      fill: "none",
      stroke: e.ink,
      "stroke-width": 0.35,
    }),
    el("path", { d: `M${r1(w / 2)} ${r1(-h * 1.2)}v-2`, fill: "none", ...stroke(e, 0.6) }),
  ];
  return el("g", { transform: `translate(${r1(x)} ${r1(base)}) scale(${s})` }, nodes);
}

export function well(e: Engraver, cx: number, base: number, s: number): SvgNode {
  const nodes: SvgNode[] = [
    el("path", { d: "M-3.4 0V-3.2H3.4V0Z", fill: e.paper, ...stroke(e, 0.7) }),
    hatchNode(
      e,
      [
        { x: 1.2, y: -3.2 },
        { x: 3.4, y: -3.2 },
        { x: 3.4, y: 0 },
        { x: 1.2, y: 0 },
      ],
      6,
      1.1,
      0.35,
      0.9,
    ),
    el("path", { d: "M-3.4 -1.6H3.4M-1.2 -3.2V-1.6M1.6 -1.6V0", fill: "none", stroke: e.ink, "stroke-width": 0.3 }),
    el("path", { d: "M-2.8 -3.2V-9.6M2.8 -3.2V-9.6M-3.6 -8.4H3.6", fill: "none", ...stroke(e, 0.6) }),
    el("path", {
      d: poly([
        { x: -4.6, y: -9.4 },
        { x: 0, y: -12.6 },
        { x: 4.6, y: -9.4 },
      ]),
      fill: washOr(e, "roof"),
      ...stroke(e, 0.6),
    }),
    el("path", { d: "M0.6 -8.4V-5.6", fill: "none", stroke: e.ink, "stroke-width": 0.35 }),
    el("path", { d: "M-0.4 -5.6h2v1.8h-2Z", fill: e.paper, ...stroke(e, 0.4) }),
  ];
  return el("g", { transform: `translate(${r1(cx)} ${r1(base)}) scale(${s})` }, nodes);
}

const LENS: ReadonlyArray<readonly [number, number]> = [
  [-1, 0],
  [-0.86, -0.5],
  [-0.5, -0.86],
  [0, -1],
  [0.5, -0.86],
  [0.86, -0.5],
  [1, 0],
  [0.86, 0.5],
  [0.5, 0.86],
  [0, 1],
  [-0.5, 0.86],
  [-0.86, 0.5],
];
export function green(e: Engraver, cx: number, cy: number, rx: number, ry: number, rng: Rng): SvgNode[] {
  const pts = LENS.map(([dx, dy]) => ({ x: cx + dx * rx * (0.92 + rng.next() * 0.16), y: cy + dy * ry }));
  return [
    el("path", {
      d: poly(pts),
      fill: washOr(e, "grass"),
      stroke: e.ink,
      "stroke-width": 0.4,
      "stroke-dasharray": "1.2 1.4",
      "stroke-opacity": 0.7,
    }),
  ];
}

export function goose(e: Engraver, x: number, y: number, flip: boolean): SvgNode {
  const d =
    "M0 0q1.6 -2.2 4.6 -1.5q1 -0.1 1.3 -2.6q0.2 -1 1.1 -0.7l0.9 0.5l-1 0.2q-0.6 2.2 -0.3 3.2q0.4 1.6 -2.1 2.2q-3 0.6 -4.5 -1.3Z";
  return el("path", {
    d,
    transform: `translate(${r1(x)} ${r1(y)}) scale(${flip ? -1 : 1} 1)`,
    fill: e.paper,
    ...stroke(e, 0.5),
  });
}

export function smoke(e: Engraver, from: Pt, lean: number, rng: Rng): SvgNode {
  const h = 9 + rng.next() * 5;
  const d =
    `M${r1(from.x)} ${r1(from.y)}q${r1(-2.4 + lean)} ${r1(-h * 0.3)} ${r1(lean * 1.4)} ${r1(-h * 0.5)}` +
    `q${r1(2.6 + lean)} ${r1(-h * 0.22)} ${r1(lean * 1.6)} ${r1(-h * 0.5)}` +
    `M${r1(from.x + 0.8)} ${r1(from.y - h * 0.3)}q${r1(2 + lean)} ${r1(-h * 0.3)} ${r1(lean * 2.2 + 0.6)} ${r1(-h * 0.62)}`;
  return el("path", {
    d,
    fill: "none",
    stroke: e.ink,
    "stroke-width": 0.6,
    "stroke-opacity": 0.72,
    "stroke-linecap": "round",
  });
}

export function stones(
  e: Engraver,
  x: number,
  y0: number,
  y1: number,
  rng: Rng,
): { nodes: SvgNode[]; gaps: Array<{ x0: number; x1: number; y0: number; y1: number }> } {
  const n = 6;
  const parts: string[] = [];
  const gaps: Array<{ x0: number; x1: number; y0: number; y1: number }> = [];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const sx = x + t * 26 + (rng.next() - 0.5) * 2;
    const sy = y0 + 2 + t * (y1 - y0 - 3);
    const w = 3.2 + t * 1.6;
    parts.push(
      `M${r1(sx - w)} ${r1(sy)}q0 ${r1(-w * 0.5)} ${r1(w)} ${r1(-w * 0.5)}q${r1(w)} 0 ${r1(w)} ${r1(w * 0.5)}Z`,
    );
    gaps.push({ x0: sx - w - 1.5, x1: sx + w + 1.5, y0: sy - w * 0.5 - 1, y1: sy + 1 });
  }
  return { nodes: [el("path", { d: parts.join(""), fill: e.paper, ...stroke(e, 0.7) })], gaps };
}

export function washing(e: Engraver, x0: number, x1: number, base: number, rng: Rng): SvgNode[] {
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
    cloths.push(
      el("path", {
        d: `M${r1(cx - w / 2)} ${r1(cy)}h${r1(w)}l-0.3 ${r1(h)}h${r1(-w + 0.6)}Z`,
        fill: fills[i % fills.length]!,
        ...stroke(e, 0.45),
      }),
    );
  }
  return [
    el("path", {
      d: `M${r1(x0)} ${r1(base)}V${r1(top - 1)}M${r1(x1)} ${r1(base)}V${r1(top - 1)}`,
      fill: "none",
      ...stroke(e, 0.8),
    }),
    el("path", {
      d: `M${r1(x0)} ${r1(top)}Q${r1((x0 + x1) / 2)} ${r1(top + 2 * sag)} ${r1(x1)} ${r1(top)}`,
      fill: "none",
      stroke: e.ink,
      "stroke-width": 0.4,
    }),
    ...cloths,
  ];
}

export function punt(e: Engraver, x: number, y: number): SvgNode[] {
  return [
    el("path", { d: `M${r1(x - 10)} ${r1(y)}h20l-2.2 2.6h-15.6Z`, fill: washOr(e, "wood"), ...stroke(e, 0.7) }),
    el("path", { d: `M${r1(x + 4)} ${r1(y + 2)}l9 -12`, fill: "none", ...stroke(e, 0.5) }),
  ];
}

export function boat(e: Engraver, x: number, y: number, tilt: number, s: number): SvgNode {
  return el("g", { transform: `translate(${r1(x)} ${r1(y)}) rotate(${tilt}) scale(${s})` }, [
    el("path", { d: "M-11 0q11 5.5 22 0l-2.5 -3h-17Z", fill: e.paper, ...stroke(e, 0.9) }),
    hatchNode(
      e,
      [
        { x: -10, y: -2.5 },
        { x: 10, y: -2.5 },
        { x: 7, y: 2.4 },
        { x: -7, y: 2.4 },
      ],
      0,
      1.2,
      0.35,
    ),
    el("path", { d: "M-6 -3v-1.4M5 -3v-1.4", fill: "none", ...stroke(e, 0.5) }),
  ]);
}

export function nets(e: Engraver, x: number, base: number): SvgNode[] {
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
    el("path", {
      d: `M${r1(poles[0]!)} ${r1(top + 1)}Q${r1((poles[0]! + poles[1]!) / 2)} ${r1(top + 5.6)} ${r1(poles[1]!)} ${r1(top + 1)}Q${r1((poles[1]! + poles[2]!) / 2)} ${r1(top + 6)} ${r1(poles[2]!)} ${r1(top + 1)}`,
      fill: "none",
      stroke: e.ink,
      "stroke-width": 0.5,
    }),
  ];
}

export function jetty(e: Engraver, x: number, shore: number): SvgNode[] {
  const x1 = x + 42;
  const y1 = shore + 10;
  const posts: string[] = [];
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    posts.push(`M${r1(x + 4 + t * 36)} ${r1(shore + 1 + t * 8.6)}v7`);
  }
  return [
    el("path", {
      d: `M${r1(x)} ${r1(shore)}L${r1(x1)} ${r1(y1)}l0 1.6L${r1(x)} ${r1(shore + 1.6)}Z`,
      fill: washOr(e, "ground"),
      ...stroke(e, 0.9),
    }),
    el("path", { d: posts.join(""), fill: "none", ...stroke(e, 0.8) }),
  ];
}

export function shoreStrip(e: Engraver, horizon: number, shore: number, rng: Rng): SvgNode[] {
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
  for (let i = 0; i < 90; i++)
    dots.push(`M${r1(VIEW_X0 + rng.next() * (VIEW_X1 - VIEW_X0))} ${r1(shore - 5.5 + rng.next() * 5)}h0.6`);
  return [
    el("path", { d: poly(land), fill: washOr(e, "grass"), stroke: "none" }),
    ...groundSweep(e, land, 0.05, 3.2, rng, 26),
    el("path", { d: poly(shingle), fill: washOr(e, "ground"), stroke: "none" }),
    el("path", {
      d: dots.join(""),
      fill: "none",
      stroke: e.ink,
      "stroke-width": 0.6,
      "stroke-opacity": 0.6,
      "stroke-linecap": "round",
    }),
  ];
}
