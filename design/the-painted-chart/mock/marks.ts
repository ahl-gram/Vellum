// Issue #1611 spike. The painted town marks: vector symbols in the dress's own colours, so they stay sharp at any zoom. NOT RULED: the engine gives antique and ink a castle, every other style a star in a circle, and towns, villages and hamlets dots (settlement-marks.ts); Issue #1130 is open on the last three.
import { el, type SvgNode } from "../../../src/render/svg.ts";

const WALL = "#f1e3c2", WALL_SHADE = "#a98d6b", ROOF = "#c4502f", ROOF_SHADE = "#7d2c1e", LINE = "#2a1a10", SLATE = "#5f7d8f", SLATE_SHADE = "#33485a", GOLD = "#e9c35a";

const p = (d: string, fill: string, extra: Record<string, string | number> = {}): SvgNode => el("path", { d, fill, ...extra });
const line = { stroke: LINE, "stroke-width": 0.75, "stroke-linejoin": "round" } as const;

function tower(x: number, base: number, w: number, h: number, roof: number, slate = false): SvgNode[] {
  const top = base - h;
  return [
    p(`M${x - w} ${base}V${top}H${x + w}V${base}Z`, WALL, line),
    p(`M${x + w * 0.15} ${base}V${top}H${x + w}V${base}Z`, WALL_SHADE),
    p(`M${x - w * 1.25} ${top}L${x} ${top - roof}L${x + w * 1.25} ${top}Z`, slate ? SLATE : ROOF, line),
    p(`M${x + w * 0.1} ${top}L${x} ${top - roof}L${x + w * 1.25} ${top}Z`, slate ? SLATE_SHADE : ROOF_SHADE),
  ];
}

function house(x: number, base: number, w: number, h: number): SvgNode[] {
  const eave = base - h * 0.5;
  return [
    p(`M${x - w} ${base}V${eave}L${x - w * 0.35} ${base - h}L${x + w * 0.3} ${eave}V${base}Z`, WALL, line),
    p(`M${x + w * 0.3} ${base}V${eave}H${x + w}V${base}Z`, WALL_SHADE, line),
    p(`M${x - w * 0.35} ${base - h}L${x + w * 0.45} ${base - h}L${x + w * 1.12} ${eave}H${x + w * 0.3}Z`, ROOF, line),
  ];
}

const pool = (rx: number, ry: number, cx = 1.6): SvgNode => el("ellipse", { cx, cy: 0.2, rx, ry, fill: "#0e130c", "fill-opacity": 0.4 });

export function markDefs(): SvgNode[] {
  return [
    el("g", { id: "pm-capital" }, [
      pool(12.5, 3.2),
      ...tower(0, -3, 3, 11, 8, true),
      ...tower(-5.6, -1.5, 2.3, 8.5, 6),
      ...tower(5.6, -1.5, 2.3, 8.5, 6),
      p("M-9.6 0.4V-5.4H-8V-6.8H-6.3V-5.4H-3.6V-6.8H-1.9V-5.4H1.9V-6.8H3.6V-5.4H6.3V-6.8H8V-5.4H9.6V0.4Z", WALL, line),
      p("M3 0.4V-5.4H3.6V-6.8H3.6V-5.4H6.3V-6.8H8V-5.4H9.6V0.4Z", WALL_SHADE),
      p("M-1.5 0.4V-2.4Q0 -4.4 1.5 -2.4V0.4Z", LINE),
    ]),
    el("g", { id: "pm-seat" }, [
      pool(8.6, 2.4),
      ...tower(-3.9, -0.8, 1.9, 7.4, 5),
      ...tower(3.6, -0.8, 2.2, 9.4, 5.6, true),
      p("M-6.4 0.4V-3.6H-5V-4.7H-3.7V-3.6H-1.3V-4.7H0.1V-3.6H2.6V-4.7H3.9V-3.6H6.4V0.4Z", WALL, line),
      p("M2 0.4V-3.6H2.6V-4.7H3.9V-3.6H6.4V0.4Z", WALL_SHADE),
      p("M-1.2 0.4V-1.6Q0 -3 1.2 -1.6V0.4Z", LINE),
    ]),
    el("g", { id: "pm-town" }, [pool(7, 2), ...house(-2.6, -1.8, 2.5, 4.6), ...house(2.9, -1.5, 2.4, 4.2), ...house(0.2, 1.4, 2.7, 4.8)]),
    el("g", { id: "pm-village" }, [pool(4.8, 1.5), ...house(-1.7, -0.7, 2, 3.7), ...house(1.7, 1, 2.1, 3.8)]),
    el("g", { id: "pm-hamlet" }, [pool(2.9, 1), ...house(0, 0.8, 2, 3.5)]),
    el("g", { id: "pm-ruin" }, [
      pool(5, 1.5),
      p("M-3.6 0.6V-7L-2.2 -5.4L-0.9 -6.3L0.6 -3.2L2.8 -4.4V0.6Z", "#b9ab90", line),
      p("M0.4 0.6V-3.4L0.6 -3.2L2.8 -4.4V0.6Z", "#7a6a55"),
      p("M-2.2 0.6V-2.9H-1V0.6Z", LINE),
    ]),
  ];
}

export function pennant(x: number, y: number, k: number, colour: string, tier: "capital" | "seat"): SvgNode {
  const top = tier === "capital" ? -22 : -15.6;
  const at = tier === "capital" ? 0 : 3.6;
  return el("g", { class: "seat-halo", transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${k})` }, [
    p(`M${at} ${top}V${top - 6.5}`, "none", { stroke: LINE, "stroke-width": 0.7 }),
    p(`M${at} ${top - 6.5}Q${at + 3} ${top - 7.7} ${at + 7.4} ${top - 5}Q${at + 3.2} ${top - 4.2} ${at} ${top - 2.6}Z`, colour, { stroke: LINE, "stroke-width": 0.55 }),
    el("circle", { cx: at, cy: top - 6.9, r: 0.8, fill: GOLD }),
  ]);
}
