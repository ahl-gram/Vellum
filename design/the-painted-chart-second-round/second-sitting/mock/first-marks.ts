// Issue #1616, item 1. One set of eight small pictures, for a capital, a realm seat, a town, a village, a hamlet, a farmstead, a mill and a ruin: painted for this dress, and the same shapes inked in an engraved dress's own two colours. Each is drawn from its settlement's point, in sheet units, and carries the box a name must keep out of.
import type { Box } from "../../../src/render/geometry.ts";
import { el, type SvgNode } from "../../../src/render/svg.ts";

export type Kind = "capital" | "seat" | "town" | "village" | "hamlet" | "farmstead" | "mill" | "ruin";
export const KINDS: ReadonlyArray<Kind> = ["capital", "seat", "town", "village", "hamlet", "farmstead", "mill", "ruin"];

export type MarkInk = {
  readonly id: string;
  readonly wall: string; readonly wallShade: string;
  readonly roof: string; readonly roofShade: string;
  readonly slate: string; readonly slateShade: string;
  readonly thatch: string; readonly thatchShade: string;
  readonly stone: string; readonly stoneShade: string;
  readonly leaf: string; readonly leafShade: string;
  readonly timber: string; readonly line: string; readonly gold: string;
  readonly ground: string; readonly groundO: number;
};

export const PAINTED: MarkInk = {
  id: "p", wall: "#f7ead0", wallShade: "#b99a74", roof: "#d2542f", roofShade: "#8a2f1d", slate: "#6f93a8", slateShade: "#3a5468", thatch: "#e0b45a", thatchShade: "#9c6f2c",
  stone: "#cdbfa4", stoneShade: "#85745c", leaf: "#6f9a3c", leafShade: "#335a26", timber: "#7a4a26", line: "#22140c", gold: "#f0cb5e", ground: "#0c110a", groundO: 0.42,
};

/** The same shapes in a dress that has an ink and a paper: every lit face is paper, every shaded one is the ink thinned. */
export function inked(ink: string, paper: string, shade: string): MarkInk {
  return { id: "i", wall: paper, wallShade: shade, roof: shade, roofShade: ink, slate: shade, slateShade: ink, thatch: paper, thatchShade: shade, stone: paper, stoneShade: shade, leaf: paper, leafShade: shade, timber: ink, line: ink, gold: paper, ground: ink, groundO: 0 };
}

/** What a name keeps out of, from the settlement's point: the whole drawing, its flag as well. `half` is what a name set beside the mark must start past. */
export const MARK_BOX: Readonly<Record<Kind, Box>> = {
  capital: { x: -13.4, y: -30.6, w: 26.8, h: 32.2 },
  seat: { x: -8.8, y: -24.2, w: 19.6, h: 25.6 },
  town: { x: -8.6, y: -12.8, w: 17.2, h: 15 },
  village: { x: -6.4, y: -7.4, w: 12.8, h: 9 },
  hamlet: { x: -3.6, y: -5.4, w: 7.2, h: 6.6 },
  farmstead: { x: -3.1, y: -3.3, w: 6.2, h: 4 },
  mill: { x: -2.9, y: -3.9, w: 5.8, h: 4.8 },
  ruin: { x: -5.6, y: -9.2, w: 11.4, h: 10.6 },
};

const p = (d: string, fill: string, extra: Record<string, string | number> = {}): SvgNode => el("path", { d, fill, ...extra });
const edge = (c: MarkInk, w = 0.7): Record<string, string | number> => ({ stroke: c.line, "stroke-width": w, "stroke-linejoin": "round" });

function tower(c: MarkInk, x: number, base: number, w: number, h: number, roof: number, slate = false): SvgNode[] {
  const top = base - h;
  const [lit, dark] = slate ? [c.slate, c.slateShade] : [c.roof, c.roofShade];
  return [
    p(`M${x - w} ${base}V${top}H${x + w}V${base}Z`, c.wall, edge(c)),
    p(`M${x + w * 0.2} ${base}V${top}H${x + w}V${base}Z`, c.wallShade),
    p(`M${x - w * 0.55} ${top + h * 0.34}h${w * 0.42}v${h * 0.2}h${-w * 0.42}Z`, c.line),
    p(`M${x - w * 1.35} ${top}L${x} ${top - roof}L${x + w * 1.35} ${top}Z`, lit, edge(c)),
    p(`M${x + w * 0.12} ${top}L${x} ${top - roof}L${x + w * 1.35} ${top}Z`, dark),
  ];
}

type House = { readonly x: number; readonly base: number; readonly w: number; readonly h: number; readonly roof?: "tile" | "thatch"; readonly line?: number };
/** A house seen from its corner: the lit gable, the shaded long wall, and the roof running away from the gable. */
function house(c: MarkInk, { x, base, w, h, roof = "tile", line = 0.7 }: House): SvgNode[] {
  const eave = base - h * 0.48;
  const [lit, dark] = roof === "tile" ? [c.roof, c.roofShade] : [c.thatch, c.thatchShade];
  return [
    p(`M${x - w} ${base}V${eave}L${x - w * 0.42} ${base - h}L${x + w * 0.16} ${eave}V${base}Z`, c.wall, edge(c, line)),
    p(`M${x + w * 0.16} ${base}V${eave}H${x + w}V${base}Z`, c.wallShade, edge(c, line)),
    p(`M${x - w * 0.42} ${base - h}H${x + w * 0.42}L${x + w * 1.12} ${eave}H${x + w * 0.16}Z`, lit, edge(c, line)),
    p(`M${x + w * 0.02} ${base - h * 0.74}H${x + w * 0.77}L${x + w * 1.12} ${eave}H${x + w * 0.16}Z`, dark, { "fill-opacity": 0.55 }),
    p(`M${x - w * 0.6} ${base}V${base - h * 0.27}h${w * 0.34}V${base}Z`, c.line),
  ];
}

const tree = (c: MarkInk, x: number, y: number, r: number): SvgNode[] => [
  el("ellipse", { cx: x, cy: y - r, rx: r, ry: r * 1.08, fill: c.leafShade, ...edge(c, 0.5) }),
  el("ellipse", { cx: x - r * 0.24, cy: y - r * 1.3, rx: r * 0.6, ry: r * 0.58, fill: c.leaf }),
];

const wall = (c: MarkInk, half: number, high: number, notch: number, n: number): SvgNode[] => {
  const step = (2 * half) / (2 * n - 1);
  const teeth = Array.from({ length: n }, (_, i) => { const x = -half + i * 2 * step; return `V${-high - notch}H${(x + step).toFixed(2)}V${-high}${i < n - 1 ? `H${(x + 2 * step).toFixed(2)}` : ""}`; }).join("");
  return [
    p(`M${-half} 1V${-high}${teeth}V1Z`, c.wall, edge(c)),
    p(`M${(half * 0.36).toFixed(2)} 1V${-high}H${half}V1Z`, c.wallShade, { "fill-opacity": 0.85 }),
  ];
};

const gate = (c: MarkInk, w: number, h: number): SvgNode => p(`M${-w} 1V${-h * 0.55}Q0 ${-h * 1.25} ${w} ${-h * 0.55}V1Z`, c.line);
const pool = (c: MarkInk, rx: number, ry: number, cx = 1.4, cy = 0.8): SvgNode => el("ellipse", { cx, cy, rx, ry, fill: c.ground, "fill-opacity": c.groundO });

const DRAWN: Readonly<Record<Kind, (c: MarkInk) => SvgNode[]>> = {
  capital: (c) => [
    pool(c, 13.2, 2.9),
    ...tower(c, 0, -4, 3.3, 12.4, 6.6, true),
    ...tower(c, -7.6, -1, 2.5, 9.6, 6.2),
    ...tower(c, 7.6, -1, 2.5, 9.6, 6.2),
    ...wall(c, 11.6, 5.2, 1.7, 6),
    gate(c, 1.7, 4.4),
  ],
  seat: (c) => [
    pool(c, 9, 2.3),
    ...tower(c, 3.1, -0.6, 2.4, 10.6, 5.4, true),
    ...tower(c, -4.6, -0.6, 2, 7.2, 4.8),
    ...wall(c, 7.3, 3.8, 1.4, 4),
    gate(c, 1.35, 3.2),
  ],
  town: (c) => [
    pool(c, 8.4, 2.2),
    p("M-1.5 -2.6V-8.4H1.1V-2.6Z", c.wall, edge(c)), p("M0.1 -2.6V-8.4H1.1V-2.6Z", c.wallShade),
    p("M-2 -8.4L-0.2 -12.6L1.6 -8.4Z", c.slate, edge(c)), p("M0 -8.4L-0.2 -12.6L1.6 -8.4Z", c.slateShade),
    ...house(c, { x: -4.9, base: -0.6, w: 3.2, h: 5.4 }),
    ...house(c, { x: 4.9, base: -0.3, w: 3.1, h: 5.2 }),
    ...house(c, { x: 0.1, base: 1.8, w: 3.4, h: 5.6 }),
  ],
  village: (c) => [
    pool(c, 6.2, 1.6),
    ...tree(c, 5, -0.2, 1.35),
    ...house(c, { x: -3, base: -0.4, w: 2.9, h: 4.9 }),
    ...house(c, { x: 1.7, base: 1.3, w: 2.9, h: 4.9 }),
  ],
  hamlet: (c) => [pool(c, 3.7, 1.1, 0.9), ...house(c, { x: 0, base: 0.8, w: 2.9, h: 5, roof: "thatch" })],
  farmstead: (c) => [
    pool(c, 3.2, 0.7, 0.5, 0.4),
    ...house(c, { x: -0.55, base: 0.4, w: 2.15, h: 3.2, roof: "thatch", line: 0.32 }),
    p("M1.7 0.5Q1.8 -1.3 2.4 -1.5Q3 -1.3 3 0.5Z", c.thatch, edge(c, 0.3)),
  ],
  mill: (c) => [
    pool(c, 2.9, 0.7, 0.5, 0.5),
    ...house(c, { x: 0.8, base: 0.4, w: 1.9, h: 3.9, line: 0.32 }),
    el("circle", { cx: -1.2, cy: -0.9, r: 1.55, fill: c.timber, "fill-opacity": 0.3, stroke: c.line, "stroke-width": 0.72 }),
    el("circle", { cx: -1.2, cy: -0.9, r: 1.5, fill: "none", stroke: c.gold, "stroke-width": 0.34 }),
    p("M-2.7 -0.9H0.3M-1.2 -2.4V0.6M-2.26 -1.96L-0.14 0.16M-2.26 0.16L-0.14 -1.96", "none", { stroke: c.line, "stroke-width": 0.3 }),
  ],
  ruin: (c) => [
    pool(c, 5.4, 1.5),
    p("M-4.6 0.8V-8.2L-3.2 -6.7L-2 -8.8L-0.4 -5.2L0.7 -4.2L1.8 -3L3 -3.5L5 -1.5V0.8Z", c.stone, edge(c)),
    p("M-0.9 0.8V-6.2L-0.4 -5.2L0.7 -4.2V0.8ZM3 0.8V-3.5L5 -1.5V0.8Z", c.stoneShade),
    p("M-3.2 0.8V-2.6Q-2.5 -3.9 -1.8 -2.6V0.8Z", c.line),
    p("M-3 -4.8h1.1", "none", { stroke: c.line, "stroke-width": 0.6 }),
  ],
};

export const markId = (kind: Kind, ink: MarkInk): string => `tm-${ink.id}-${kind}`;
export const markDefs = (ink: MarkInk): SvgNode[] => KINDS.map((kind) => el("g", { id: markId(kind, ink) }, DRAWN[kind](ink)));

const FLAG: Readonly<Partial<Record<Kind, { x: number; top: number }>>> = { capital: { x: 0, top: -23 }, seat: { x: 3.1, top: -16.6 } };

/** The realm's own colour, flown from the seat's tallest tower: it stands where today's dresses wash a disc of that colour behind the castle. */
export function flag(kind: Kind, colour: string, ink: MarkInk): SvgNode[] {
  const f = FLAG[kind];
  if (!f) return [];
  const { x, top } = f;
  return [
    p(`M${x} ${top + 0.4}V${top - 6.6}`, "none", { stroke: ink.line, "stroke-width": 0.8 }),
    p(`M${x} ${top - 6.8}Q${x + 2.9} ${top - 8} ${x + 7.4} ${top - 5.2}Q${x + 3.2} ${top - 4.2} ${x} ${top - 2.4}Z`, colour, edge(ink, 0.55)),
    el("circle", { cx: x, cy: top - 7, r: 0.85, fill: ink.gold, ...edge(ink, 0.3) }),
  ];
}

export function markUse(kind: Kind, ink: MarkInk, at: { readonly x: number; readonly y: number; readonly k: number }, tint: string | null): SvgNode[] {
  const t = `translate(${at.x.toFixed(2)} ${at.y.toFixed(2)}) scale(${at.k.toFixed(3)})`;
  return [
    el("use", { href: `#${markId(kind, ink)}`, transform: t }),
    ...(tint === null ? [] : [el("g", { class: "seat-flag", transform: t }, flag(kind, tint, ink))]),
  ];
}

export const boxAt = (kind: Kind, x: number, y: number, k: number): Box => { const b = MARK_BOX[kind]; return { x: x + b.x * k, y: y + b.y * k, w: b.w * k, h: b.h * k }; };

/** Mine, not asked for: a clump of reeds for a marsh, since the painter gives a marsh nothing but a greener ground. Drawn from its foot, about the size of today's tuft. */
export const reedDef = (): SvgNode => el("g", { id: "tm-reeds" }, [
  el("ellipse", { cx: 0, cy: -0.4, rx: 6.4, ry: 1.7, fill: "#7fc4c0", "fill-opacity": 0.75 }),
  p("M-3.6 0Q-4 -3.6 -5.6 -5.6M-1.7 0Q-1.6 -4.4 -2.6 -7.6M0.5 0Q0.7 -4.8 1.4 -8.2M2.5 0Q2.9 -3.8 4.8 -6.2", "none", { stroke: "#1d3014", "stroke-width": 1.9, "stroke-linecap": "round" }),
  p("M-3.6 0Q-4 -3.6 -5.6 -5.6M-1.7 0Q-1.6 -4.4 -2.6 -7.6M0.5 0Q0.7 -4.8 1.4 -8.2M2.5 0Q2.9 -3.8 4.8 -6.2", "none", { stroke: "#b9cf62", "stroke-width": 0.85, "stroke-linecap": "round" }),
  el("ellipse", { cx: -2.7, cy: -8, rx: 0.85, ry: 1.7, fill: "#8a5a2c", stroke: "#1d3014", "stroke-width": 0.4 }),
  el("ellipse", { cx: 1.5, cy: -8.7, rx: 0.85, ry: 1.7, fill: "#8a5a2c", stroke: "#1d3014", "stroke-width": 0.4 }),
]);
