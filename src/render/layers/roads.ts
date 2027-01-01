import type { Road } from "../../society/roads.ts";
import { chaikinSmooth } from "../../terrain/contours.ts";
import { el, pathFrom, type SvgNode } from "../svg.ts";
import type { RenderCtx } from "../context.ts";
import { casingLayer, type CasedLine } from "./casing.ts";

export function roadDress(
  rank: Road["rank"],
  region: boolean,
): { readonly width: number; readonly dash: readonly [number, number]; readonly opacity: number } {
  if (region) {
    return rank === "trunk" ? { width: 2.4, dash: [6, 3.5], opacity: 1 } : { width: 1.8, dash: [3.2, 3], opacity: 0.9 };
  }
  return rank === "trunk"
    ? { width: 1.5, dash: [5, 3.5], opacity: 0.85 }
    : { width: 1.0, dash: [2.5, 3.5], opacity: 0.7 };
}

export function roadsLayer(ctx: RenderCtx): SvgNode | null {
  const { world, proj, style } = ctx;
  if (world.roads.length === 0) return null;
  const k = proj.widthPx / 1500;
  const region = world.region !== undefined;
  const nodes: SvgNode[] = [];
  const cased: CasedLine[] = [];

  for (const road of world.roads) {
    const pts = road.points.map((p) => [proj.px(p.x), proj.py(p.y)] as const);
    const d = pathFrom(chaikinSmooth(pts, false, 2), false);
    const trunk = road.rank === "trunk";

    if (style.casedRoads) {
      nodes.push(
        el("path", {
          d,
          fill: "none",
          stroke: style.paper,
          "stroke-width": (trunk ? 3.2 : 2.2) * k,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
        el("path", {
          d,
          fill: "none",
          stroke: style.road,
          "stroke-width": (trunk ? 1.7 : 1.0) * k,
          "stroke-linejoin": "round",
        }),
      );
    } else {
      const dress = roadDress(road.rank, region);
      cased.push({ d, width: dress.width * k });
      nodes.push(
        el("path", {
          d,
          fill: "none",
          stroke: style.road,
          "stroke-width": dress.width * k,
          "stroke-dasharray": `${dress.dash[0] * k} ${dress.dash[1] * k}`,
          "stroke-opacity": dress.opacity,
          "stroke-linejoin": "round",
        }),
      );
    }
  }

  const casing = style.paint?.roadCasing[ctx.theme === undefined ? "paint" : "theme"];
  return el("g", { id: "layer-roads" }, casing === undefined ? nodes : [casingLayer(cased, casing, k), ...nodes]);
}
