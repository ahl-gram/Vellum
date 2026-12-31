import type { Casing } from "../painted-style.ts";
import { el, type SvgNode } from "../svg.ts";

export type CasedLine = { readonly d: string; readonly width: number };

export const casingLayer = (lines: ReadonlyArray<CasedLine>, { color, extra, opacity }: Casing, k: number): SvgNode =>
  el(
    "g",
    { opacity },
    lines.map(({ d, width }) =>
      el("path", {
        d,
        fill: "none",
        stroke: color,
        "stroke-width": width + extra * k,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      }),
    ),
  );
