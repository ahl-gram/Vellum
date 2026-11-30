// Issue #1492 round: the plan plate's picture in two dresses of the same geometry. A, the coloured survey: the Issue #793 round's working drawing as Alex saw it (roofs washed on green yards, contours), carried onto the built engraver. B, the engraved ichnography (mine): the period plan in line, every house a solid mass of ink, the yards ruled, the hills hachured.
import { el, type SvgNode } from "../../../src/render/svg.ts";
import type { Rng } from "../../../src/core/rng.ts";
import type { Pt } from "../../../src/prospect/geometry.ts";
import { PLATE_H, PLATE_W, VIEW_X0, VIEW_X1 } from "../../../src/prospect/geometry.ts";
import { VIEW_BOTTOM, VIEW_TOP } from "../../../src/prospect/birdseye/window.ts";
import { hatchNode, poly, r1, stroke, washOr, waterLines, type Engraver } from "../../../src/prospect/dress/burin.ts";
import type { PlanGeometry, PlanMark, PlanNeighbour, PlanShip, PlanTown } from "./plan-compose.ts";
import type { PlanScatter } from "./plan-country.ts";

export type Direction = "a" | "b";

const paths = (rings: ReadonlyArray<ReadonlyArray<Pt>>, closed: boolean): string => rings.map((r) => poly(r, closed)).join("");

function seaAndLand(e: Engraver, g: PlanGeometry, rng: Rng): SvgNode[] {
  return [
    ...(e.wash === null ? [] : [el("rect", { x: VIEW_X0, y: VIEW_TOP, width: VIEW_X1 - VIEW_X0, height: VIEW_BOTTOM - VIEW_TOP, fill: e.wash.water })]),
    waterLines(e, VIEW_X0, VIEW_X1, VIEW_TOP, VIEW_BOTTOM, [], rng),
    el("path", { d: paths(g.land, true), fill: washOr(e, "ground"), "fill-rule": "evenodd", ...stroke(e, 0.9) }),
  ];
}

function relief(e: Engraver, g: PlanGeometry, d: Direction): SvgNode[] {
  if (d === "a") return [el("path", { d: paths(g.contours, true), fill: "none", stroke: e.ink, "stroke-width": 0.35, "stroke-opacity": 0.45 })];
  return [el("path", { d: g.hachures.map((s) => `M${r1(s.from.x)} ${r1(s.from.y)}L${r1(s.to.x)} ${r1(s.to.y)}`).join(""), fill: "none", stroke: e.ink, "stroke-width": 0.4, "stroke-opacity": 0.7, "stroke-linecap": "round" })];
}

function scatterNodes(e: Engraver, items: ReadonlyArray<PlanScatter>, rng: Rng): SvgNode[] {
  const crowns: string[] = [];
  const shade: string[] = [];
  const out: SvgNode[] = [];
  for (const item of items) {
    if (item.kind === "tree") {
      const { x, y, r } = item;
      crowns.push(`M${r1(x - r)} ${r1(y)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0Z`);
      shade.push(`M${r1(x + r * 0.2)} ${r1(y + r * 0.95)}q${r1(r * 0.9)} ${r1(-r * 0.1)} ${r1(r * 0.95)} ${r1(-r * 0.9)}`);
    } else if (item.kind === "field") {
      if (e.wash !== null) out.push(el("path", { d: poly(item.quad), fill: washOr(e, item.wash), stroke: "none" }));
      out.push(hatchNode(e, item.quad, item.slope, 1.3, 0.3, 0.6, rng.next()));
    } else {
      out.push(el("path", { d: `M${r1(item.x - 2)} ${r1(item.y)}h4M${r1(item.x - 1)} ${r1(item.y - 1.4)}h2`, fill: "none", stroke: e.ink, "stroke-width": 0.45 }));
    }
  }
  if (crowns.length > 0)
    out.push(
      el("path", { d: crowns.join(""), fill: washOr(e, "wood"), ...stroke(e, 0.45) }),
      el("path", { d: shade.join(""), fill: "none", stroke: e.ink, "stroke-width": 0.5, "stroke-opacity": 0.7 }),
    );
  return out;
}

function roadNodes(e: Engraver, g: PlanGeometry): SvgNode[] {
  const roads = paths(g.roads, false);
  return [
    el("path", { d: roads, fill: "none", stroke: e.ink, "stroke-width": r1(Math.max(1.4, 0.14 * g.k)), "stroke-opacity": 0.55, "stroke-linejoin": "round", "stroke-linecap": "round" }),
    el("path", { d: roads, fill: "none", stroke: washOr(e, "hill"), "stroke-width": r1(Math.max(0.8, 0.09 * g.k)), "stroke-linejoin": "round", "stroke-linecap": "round" }),
  ];
}

// After the town's ground, as the Issue #793 round's plan drew it, so a river is seen running through the town.
function riverNodes(e: Engraver, g: PlanGeometry): SvgNode[] {
  const rivers = paths(g.rivers, false);
  const bed = r1(0.32 * g.k);
  return [
    el("path", { d: rivers, fill: "none", stroke: e.ink, "stroke-width": r1(0.32 * g.k + 1.2), "stroke-linejoin": "round", "stroke-linecap": "round" }),
    el("path", { d: rivers, fill: "none", stroke: washOr(e, "water"), "stroke-width": bed, "stroke-linejoin": "round", "stroke-linecap": "round" }),
    // The ink dress has no wash, so a river would read as a street: its bed takes a light ink tone instead (the Issue #793 round's call).
    ...(e.wash === null ? [el("path", { d: rivers, fill: "none", stroke: e.ink, "stroke-opacity": 0.22, "stroke-width": bed, "stroke-linejoin": "round", "stroke-linecap": "round" })] : []),
  ];
}

function markNodes(e: Engraver, m: PlanMark, k: number, d: Direction): SvgNode[] {
  const { x, y } = m.at;
  if (m.kind === "market")
    return [el("path", { d: `M${r1(x)} ${r1(y - 3)}V${r1(y + 3)}M${r1(x - 2)} ${r1(y - 1.2)}H${r1(x + 2)}`, fill: "none", ...stroke(e, 0.7) })];
  const solid = d === "b" || e.wash === null ? e.ink : null;
  if (m.kind === "church") {
    const s = k * (m.great ? 1 : 0.75);
    const nave = [{ x: x - 0.3 * s, y: y - 0.09 * s }, { x: x + 0.3 * s, y: y - 0.09 * s }, { x: x + 0.3 * s, y: y + 0.09 * s }, { x: x - 0.3 * s, y: y + 0.09 * s }];
    const transept = [{ x: x + 0.08 * s, y: y - 0.22 * s }, { x: x + 0.18 * s, y: y - 0.22 * s }, { x: x + 0.18 * s, y: y + 0.22 * s }, { x: x + 0.08 * s, y: y + 0.22 * s }];
    const fill = solid ?? washOr(e, "roofChurch");
    return [
      el("path", { d: poly(nave) + poly(transept), fill, ...stroke(e, 0.5) }),
      el("circle", { cx: r1(x + 0.31 * s), cy: r1(y), r: r1(0.09 * s), fill, ...stroke(e, 0.5) }),
    ];
  }
  const h = 0.26 * k * m.scale;
  const sq = [{ x: x - h, y: y - h }, { x: x + h, y: y - h }, { x: x + h, y: y + h }, { x: x - h, y: y + h }];
  return [
    el("path", { d: poly(sq), fill: solid ?? e.paper, ...stroke(e, 1.0) }),
    ...(solid === null ? [hatchNode(e, sq, 1, 1.3, 0.35, 0.9)] : []),
    ...sq.map((c) => el("circle", { cx: r1(c.x), cy: r1(c.y), r: r1(0.09 * k * m.scale), fill: solid ?? e.paper, ...stroke(e, 0.7) })),
  ];
}

export function houseNodes(e: Engraver, t: PlanTown, d: Direction): SvgNode[] {
  if (t.houses.length === 0) return [];
  const dd = t.houses.map((q) => poly(q)).join("");
  if (d === "b") return [el("path", { d: dd, fill: e.ink, stroke: "none" })];
  return [el("path", { d: dd, fill: e.wash === null ? e.ink : e.wash.roof, "fill-opacity": e.wash === null ? 0.78 : 1, stroke: e.ink, "stroke-width": 0.3, "stroke-opacity": 0.8 })];
}

function wallNodes(e: Engraver, wall: NonNullable<PlanTown["wall"]>, k: number, d: Direction): SvgNode[] {
  const ring = poly(wall.ring, false);
  const w = Math.max(1.6, 0.13 * k);
  const tower = Math.max(1.4, 0.1 * k);
  const gate = Math.max(1.8, 0.13 * k);
  if (d === "b")
    return [
      el("path", { d: ring, fill: "none", stroke: e.ink, "stroke-width": r1(w * 1.15), "stroke-linejoin": "round" }),
      el("path", { d: wall.towers.map((p) => `M${r1(p.x - tower * 1.2)} ${r1(p.y)}a${r1(tower * 1.2)} ${r1(tower * 1.2)} 0 1 0 ${r1(tower * 2.4)} 0a${r1(tower * 1.2)} ${r1(tower * 1.2)} 0 1 0 ${r1(-tower * 2.4)} 0Z`).join(""), fill: e.ink }),
      ...wall.gates.map((p) => el("rect", { x: r1(p.x - gate * 0.7), y: r1(p.y - gate * 0.7), width: r1(gate * 1.4), height: r1(gate * 1.4), fill: e.paper, ...stroke(e, 0.8) })),
    ];
  return [
    el("path", { d: ring, fill: "none", stroke: e.ink, "stroke-width": r1(w), "stroke-linejoin": "round" }),
    el("path", { d: ring, fill: "none", stroke: e.paper, "stroke-width": r1(w * 0.38), "stroke-linejoin": "round" }),
    el("path", { d: wall.towers.map((p) => `M${r1(p.x - tower)} ${r1(p.y)}a${r1(tower)} ${r1(tower)} 0 1 0 ${r1(2 * tower)} 0a${r1(tower)} ${r1(tower)} 0 1 0 ${r1(-2 * tower)} 0Z`).join(""), fill: e.paper, ...stroke(e, 0.6) }),
    el("path", { d: wall.gates.map((p) => `M${r1(p.x - gate)} ${r1(p.y - gate)}h${r1(2 * gate)}v${r1(2 * gate)}h${r1(-2 * gate)}Z`).join(""), fill: e.ink }),
  ];
}

function bridgeNodes(e: Engraver, [a, b]: readonly [Pt, Pt], k: number): SvgNode[] {
  const span = `M${r1(a.x)} ${r1(a.y)}L${r1(b.x)} ${r1(b.y)}`;
  return [
    el("path", { d: span, fill: "none", stroke: e.ink, "stroke-width": r1(0.2 * k), "stroke-linecap": "butt" }),
    el("path", { d: span, fill: "none", stroke: e.paper, "stroke-width": r1(0.12 * k), "stroke-linecap": "butt" }),
  ];
}

function townNodes(e: Engraver, t: PlanTown, k: number, d: Direction): SvgNode[] {
  const out: SvgNode[] = [];
  const blocks = paths(t.blocks, true);
  if (d === "a") {
    out.push(el("path", { d: blocks, fill: e.wash === null ? e.paper : e.wash.grass, ...stroke(e, 0.45) }));
    if (e.wash === null) out.push(...t.blocks.map((b) => hatchNode(e, b, 0.6, 2.2, 0.3, 0.55)));
  } else {
    out.push(el("path", { d: blocks, fill: e.paper, ...stroke(e, 0.4) }));
    out.push(...t.blocks.map((b) => hatchNode(e, b, 0, 1.6, 0.25, 0.5)));
  }
  for (const br of t.bridges) out.push(...bridgeNodes(e, br, k));
  return out;
}

function shipNodes(e: Engraver, s: PlanShip): SvgNode[] {
  const nx = -s.dy;
  const ny = s.dx;
  const half = s.len / 2;
  const beam = s.len * (s.great ? 0.2 : 0.17);
  const bow = { x: s.x + s.dx * half, y: s.y + s.dy * half };
  const stern = { x: s.x - s.dx * half, y: s.y - s.dy * half };
  const hull = `M${r1(bow.x)} ${r1(bow.y)}Q${r1(s.x + nx * beam * 1.3)} ${r1(s.y + ny * beam * 1.3)} ${r1(stern.x + nx * beam)} ${r1(stern.y + ny * beam)}L${r1(stern.x - nx * beam)} ${r1(stern.y - ny * beam)}Q${r1(s.x - nx * beam * 1.3)} ${r1(s.y - ny * beam * 1.3)} ${r1(bow.x)} ${r1(bow.y)}Z`;
  const masts = s.great ? [0.25, -0.05, -0.3] : [0.05];
  const wake = `M${r1(stern.x - s.dx * 1.5 + nx * beam)} ${r1(stern.y - s.dy * 1.5 + ny * beam)}l${r1(-s.dx * half * 0.8 + nx * beam)} ${r1(-s.dy * half * 0.8 + ny * beam)}M${r1(stern.x - s.dx * 1.5 - nx * beam)} ${r1(stern.y - s.dy * 1.5 - ny * beam)}l${r1(-s.dx * half * 0.8 - nx * beam)} ${r1(-s.dy * half * 0.8 - ny * beam)}`;
  return [
    el("path", { d: wake, fill: "none", stroke: e.ink, "stroke-width": 0.35, "stroke-opacity": 0.6 }),
    el("path", { d: hull, fill: e.paper, ...stroke(e, 0.5) }),
    el("path", {
      d: masts.map((f) => `M${r1(s.x + s.dx * s.len * f + nx * beam * 1.5)} ${r1(s.y + s.dy * s.len * f + ny * beam * 1.5)}L${r1(s.x + s.dx * s.len * f - nx * beam * 1.5)} ${r1(s.y + s.dy * s.len * f - ny * beam * 1.5)}`).join(""),
      fill: "none",
      ...stroke(e, 0.45),
    }),
  ];
}

function neighbourNodes(e: Engraver, n: PlanNeighbour, k: number): SvgNode[] {
  const s = Math.max(1.4, 0.12 * k);
  const d = n.houses.map((h) => `M${r1(h.x - s / 2)} ${r1(h.y - s / 3)}h${r1(s)}v${r1((2 * s) / 3)}h${r1(-s)}Z`).join("");
  return [
    el("path", { d, fill: washOr(e, "roof"), ...stroke(e, 0.35) }),
    ...(n.steeple ? [el("path", { d: `M${r1(n.x)} ${r1(n.y - 2.6)}V${r1(n.y + 2.6)}M${r1(n.x - 1.6)} ${r1(n.y - 0.8)}H${r1(n.x + 1.6)}`, fill: "none", ...stroke(e, 0.6) })] : []),
  ];
}

export type PictureParts = { readonly before: SvgNode[]; readonly houses: SvgNode[]; readonly after: SvgNode[] };

export function planPicture(e: Engraver, g: PlanGeometry, d: Direction, fork: (name: string) => Rng): PictureParts {
  const before: SvgNode[] = [
    ...seaAndLand(e, g, fork("water")),
    ...relief(e, g, d),
    ...scatterNodes(e, g.scatter, fork("fields")),
    ...roadNodes(e, g),
    ...g.neighbours.flatMap((n) => neighbourNodes(e, n, g.k)),
    ...(g.town === null ? [] : [el("path", { d: paths(g.town.ground, true), fill: e.paper, stroke: "none", "fill-rule": "evenodd" })]),
    ...riverNodes(e, g),
    ...(g.town === null ? [] : townNodes(e, g.town, g.k, d)),
  ];
  const after: SvgNode[] = [
    ...(g.town === null ? [] : g.town.marks.flatMap((m) => markNodes(e, m, g.k, d))),
    ...(g.quay === null ? [] : [el("path", { d: poly(g.quay, false), fill: "none", stroke: e.ink, "stroke-width": 1.6, "stroke-dasharray": "0.1 2.2", "stroke-linecap": "round" })]),
    ...g.ships.flatMap((s) => shipNodes(e, s)),
    ...(g.town?.wall ? wallNodes(e, g.town.wall, g.k, d) : []),
    el("rect", { x: 0, y: 0, width: PLATE_W, height: VIEW_TOP, fill: e.paper }),
    el("rect", { x: 0, y: VIEW_BOTTOM, width: PLATE_W, height: PLATE_H - VIEW_BOTTOM, fill: e.paper }),
    el("rect", { x: 0, y: 0, width: VIEW_X0, height: PLATE_H, fill: e.paper }),
    el("rect", { x: VIEW_X1, y: 0, width: PLATE_W - VIEW_X1, height: PLATE_H, fill: e.paper }),
    el("rect", { x: VIEW_X0, y: VIEW_TOP, width: VIEW_X1 - VIEW_X0, height: VIEW_BOTTOM - VIEW_TOP, fill: "none", ...stroke(e, 0.8) }),
  ];
  return { before, houses: g.town === null ? [] : houseNodes(e, g.town, d), after };
}
