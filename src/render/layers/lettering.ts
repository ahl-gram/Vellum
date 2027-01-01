import type { RenderCtx } from "../context.ts";
import type { NameKind } from "../painted-style.ts";
import type { MapStyle } from "../style.ts";
import { el, type SvgNode } from "../svg.ts";

type Attrs = Readonly<Record<string, string | number>>;

/** A name on the map: `set` is where and how it is written, `plain` its ink on a style with no paint. Over paint it is written twice, its wide edge and then itself on its narrow one. */
export function nameNodes(
  { style, proj }: RenderCtx,
  kind: NameKind,
  set: Attrs,
  plain: Attrs,
  words: SvgNode["children"],
): SvgNode[] {
  if (style.paint === null) return [el("text", { ...set, ...plain }, words)];
  const { edge, names } = style.paint.lettering;
  const { fill, edge: stroke, weight } = names[kind];
  const k = (proj.widthPx / 1500) * weight;
  const edged = ({ width, opacity }: (typeof edge)["wide"]): Attrs => ({
    stroke,
    "stroke-width": (width * k).toFixed(2),
    "stroke-opacity": opacity,
    "stroke-linejoin": "round",
  });
  return [
    el("text", { ...set, fill: "none", ...edged(edge.wide), "aria-hidden": "true" }, words),
    el("text", { ...set, fill, ...edged(edge.narrow), "paint-order": "stroke" }, words),
  ];
}

/** The ink of a small word on a panel or in the margin, which a painted sheet thickens in its own colour. `unit` is the scale its size is written at. */
export const smallPrint = ({ paint }: MapStyle, fill: string, unit: number): Attrs =>
  paint === null
    ? { fill }
    : {
        fill,
        stroke: fill,
        "stroke-width": (paint.lettering.smallPrint * unit).toFixed(2),
        "stroke-linejoin": "round",
      };
