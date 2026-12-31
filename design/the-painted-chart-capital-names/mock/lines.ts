// Issue #1616. What is laid over the picture as lines and panels: the roads, the borders and their realm's colour, the rose in the water, and the vellum under the title, the scale and the key. Stand-ins for what round one's own painter painted and the shipped one does not are named at their functions.
import type { Box } from "../../../src/render/geometry.ts";
import type { World } from "../../../src/world/types.ts";
import type { Projection } from "../../../src/render/transform.ts";
import { roadDress } from "../../../src/render/layers/roads.ts";
import { el, type SvgNode } from "../../../src/render/svg.ts";
import type { Look } from "./looks.ts";

const kidsOf = (n: SvgNode): SvgNode[] => n.children.filter((c): c is SvgNode => typeof c !== "string");

export function roadLine(d: string, rank: "trunk" | "lane", region: boolean, look: Look, k: number): SvgNode[] {
  const dress = roadDress(rank, region);
  return [
    el("path", { d, fill: "none", stroke: look.line.roadCase, "stroke-width": (dress.width + 1.7) * k, "stroke-opacity": 0.6, "stroke-linecap": "round" }),
    el("path", { d, fill: "none", stroke: look.line.road, "stroke-width": dress.width * k, "stroke-dasharray": dress.dash.map((q) => q * k).join(" "), "stroke-linecap": "butt" }),
  ];
}

export function cased(n: SvgNode | null, colour: string, extra: number, opacity: number, k: number): SvgNode[] {
  if (n === null) return [];
  return [
    el("g", { "aria-hidden": "true" }, kidsOf(n).map((c) => {
      const { "stroke-dasharray": _d, id: _i, ...a } = c.attrs as Record<string, string | number>;
      return el(c.tag, { ...a, stroke: colour, "stroke-width": Number(c.attrs["stroke-width"]) + extra * k, "stroke-opacity": opacity, "stroke-linecap": "round" });
    })),
    n,
  ];
}

/** Stand-in: each realm's colour brushed along its side of a border. Round one's painter painted it; the shipped one has no realm in it, so it is drawn here as three soft strokes, held to the realm's own ground by the engine's own realm outline. */
export function realmBands(tints: SvgNode | null, borders: SvgNode | null, look: Look, k: number): { nodes: SvgNode[]; defs: SvgNode[] } {
  if (tints === null || borders === null) return { nodes: [], defs: [] };
  const d = kidsOf(borders).map((b) => String(b.attrs["d"])).join("");
  const realms = kidsOf(tints);
  return {
    defs: realms.map((r, i) => el("clipPath", { id: `realm-ground-${i}` }, [el("path", { d: String(r.attrs["d"]), "clip-rule": "evenodd" })])),
    nodes: [el("g", { id: "layer-realm-bands" }, realms.map((r, i) => el("g", { "clip-path": `url(#realm-ground-${i})` }, [[17, 0.2], [10.5, 0.24], [5, 0.28]].map(([w, o]) => el("path", { d, fill: "none", stroke: String(r.attrs["fill"]), "stroke-width": w! * k, "stroke-opacity": (o! * look.wash).toFixed(3), "stroke-linejoin": "round" })))))],
  };
}

const DIRS = Array.from({ length: 16 }, (_, j) => { const a = 0.9238795325112867, b = 0.3826834323650898, d = 0.7071067811865476; return ([[1, 0], [a, b], [d, d], [b, a], [0, 1], [-b, a], [-d, d], [-a, b], [-1, 0], [-a, -b], [-d, -d], [-b, -a], [0, -1], [b, -a], [d, -d], [a, -b]] as const)[j]!; });
export type Rose = { readonly x: number; readonly y: number; readonly r: number };

/** Round one's seat for the rose (design/the-painted-chart/mock/sheet.ts): the widest open water the names and the panels leave. */
export function seatRose(world: World, proj: Projection, k: number, boxes: ReadonlyArray<Box>): Rose | null {
  const { w, h } = world.elev;
  let best: Rose | null = null;
  for (let gy = 4; gy < h - 4; gy += 3) for (let gx = 4; gx < w - 4; gx += 3) {
    const x = proj.px(gx), y = proj.py(gy);
    let r = Math.min(world.oceanDist[gx + gy * w]! * proj.scale * 1.12, (x - proj.margin) * 1.04, (y - proj.margin) * 1.04, (proj.widthPx - proj.margin - x) * 1.04, (proj.heightPx - proj.margin - y) * 1.04, 158 * k);
    if (best && r <= best.r) continue;
    for (const b of boxes) { const dx = Math.max(b.x - x, 0, x - b.x - b.w), dy = Math.max(b.y - y, 0, y - b.y - b.h); r = Math.min(r, Math.sqrt(dx * dx + dy * dy) * 1.02); }
    if (!best || r > best.r) best = { x, y, r };
  }
  return best && best.r > 40 * k ? best : null;
}

/** Stand-in: round one's rose in the water, its shapes drawn as lines over the picture. Round one painted it into the sea; the shipped painter has none. */
export function roseNodes({ x, y, r }: Rose, look: Look, k: number, seaClip: string): SvgNode[] {
  const pt = (u: number, v: number): string => `${(x + u).toFixed(1)} ${(y + v).toFixed(1)}`;
  const petals = DIRS.map(([ux, uy], j) => {
    const reach = j % 4 === 0 ? r : j % 2 === 0 ? r * 0.74 : r * 0.5, wide = j % 4 === 0 ? r * 0.105 : j % 2 === 0 ? r * 0.085 : r * 0.05, at = wide * 1.2;
    const side = (s: number): string => `M${pt(0, 0)}L${pt(ux * at - uy * wide * s, uy * at + ux * wide * s)}L${pt(ux * reach, uy * reach)}Z`;
    return [side(1), side(-1)] as const;
  });
  const fill = { fill: look.rose, stroke: look.rose, "stroke-width": 0.8 * k, "stroke-linejoin": "round" } as const;
  const ring = (at: number, w: number, o: number): SvgNode => el("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: (r * at).toFixed(1), fill: "none", stroke: look.rose, "stroke-width": w * k, "stroke-opacity": o });
  return [el("g", { id: "sea-rose", "clip-path": `url(#${seaClip})`, opacity: (look.roseO * 0.82).toFixed(2) }, [
    ring(0.63, 1.4, 0.8), ring(0.59, 0.8, 0.6), ring(0.3, 1, 0.6), ring(0.86, 0.9, 0.5),
    el("path", { d: petals.map((q) => q[0]).join(""), ...fill }), el("path", { d: petals.map((q) => q[1]).join(""), ...fill, "fill-opacity": 0.34 }),
  ])];
}

export const panelDefs = (look: Look): SvgNode[] => [
  el("linearGradient", { id: "vellum-ground", x1: 0, y1: 0, x2: 1, y2: 1 }, [[0, look.panel.aged], [0.12, look.panel.fair], [0.85, look.panel.fair], [1, look.panel.aged]].map(([o, c]) => el("stop", { offset: o!, "stop-color": c! }))),
];

/** Stand-in: the vellum under the title, the scale and the key. Round one painted it and aged its edges; the shipped painter paints no panel, so it is a plain slip with a soft shadow, drawn as shapes. */
export function vellum(b: Box, look: Look, k: number, ground: "vellum" | "night"): SvgNode[] {
  return [
    el("g", { "aria-hidden": "true" }, [7, 5, 3].map((q) => el("rect", { x: b.x + (1 - q * 0.2) * k, y: b.y + 2 * k, width: b.w + q * 0.9 * k, height: b.h + q * 0.9 * k, rx: 4 * k, fill: "#000000", "fill-opacity": 0.13 }))),
    el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 3 * k, fill: ground === "night" ? `rgb(${look.paint.mat.join(" ")})` : "url(#vellum-ground)", stroke: ground === "night" ? look.frame.line : look.panel.ink, "stroke-width": 1.2 * k }),
  ];
}
