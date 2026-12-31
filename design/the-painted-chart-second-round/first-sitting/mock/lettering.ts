// Issue #1616, item 7. A name over paint: a wide faint stroke for its shadow, a narrow strong one for its edge, and the letter. Widths are in sheet units across the whole stroke, so half of each lies outside the letter.
import { el, type SvgNode } from "../../../src/render/svg.ts";
import type { Letter } from "./looks.ts";

export type Edge = { readonly id: string; readonly tight: number; readonly tightO: number; readonly soft: number; readonly softO: number };
export const EDGES = {
  one: { id: "one", tight: 2.7, tightO: 0.82, soft: 6.4, softO: 0.24 },
  firm: { id: "firm", tight: 3.8, tightO: 0.9, soft: 7.4, softO: 0.3 },
  strong: { id: "strong", tight: 4.8, tightO: 0.94, soft: 8.4, softO: 0.34 },
} as const satisfies Record<string, Edge>;

export const isText = (n: SvgNode | string): n is SvgNode => typeof n !== "string" && n.tag === "text";

export function lettered(node: SvgNode, letter: Letter, edge: Edge, k: number, weight = 1): SvgNode[] {
  const { fill: _f, stroke: _s, "stroke-width": _w, "stroke-opacity": _so, "paint-order": _p, "fill-opacity": _o, ...rest } = node.attrs as Record<string, string | number>;
  return [
    el("text", { ...rest, fill: "none", stroke: letter.edge, "stroke-linejoin": "round", "stroke-width": (edge.soft * k * weight).toFixed(2), "stroke-opacity": edge.softO, "aria-hidden": "true" }, node.children),
    el("text", { ...rest, fill: letter.fill, stroke: letter.edge, "stroke-linejoin": "round", "stroke-width": (edge.tight * k * weight).toFixed(2), "stroke-opacity": edge.tightO, "paint-order": "stroke" }, node.children),
    ...(letter.body ? [el("text", { ...rest, fill: letter.fill, stroke: letter.fill, "stroke-linejoin": "round", "stroke-width": (letter.body * k).toFixed(2), "aria-hidden": "true" }, node.children)] : []),
  ];
}

/** The small print on a panel and in the margin: under fifteen units a letter is thickened in its own colour, as a dark letter over paint is, because at that size it is mostly half-tone. */
export function firmPrint(node: SvgNode, k: number): SvgNode {
  if (node.tag !== "text") return { ...node, children: node.children.map((c) => (typeof c === "string" ? c : firmPrint(c, k))) };
  const size = Number(node.attrs["font-size"]);
  if (!(size < 15 * k)) return node;
  const { "fill-opacity": _o, opacity: _p, ...rest } = node.attrs as Record<string, string | number>;
  return { ...node, attrs: { ...rest, stroke: String(rest["fill"]), "stroke-width": (0.35 * k).toFixed(2), "stroke-linejoin": "round" } };
}
