import { coastId } from "../coast.ts";
import type { RenderCtx } from "../context.ts";
import { pointBoxDistance, type Box } from "../geometry.ts";
import { el, pathFrom, type SvgNode } from "../svg.ts";

/** A cell of the world and a reach in units of a 1500 sheet, so it can be found on one sheet and drawn on another. */
export type RoseSeat = { readonly gx: number; readonly gy: number; readonly reach: number };
type Rose = { readonly x: number; readonly y: number; readonly r: number };

const LARGEST = 158;
const SMALLEST = 40;

/** How far the nearest of the boxes lies. */
export const roomRound = (boxes: ReadonlyArray<Box>, x: number, y: number): number =>
  Math.min(...boxes.map((b) => pointBoxDistance(x, y, b)));

/** The widest open water that the boxes leave. A reach past the nearest land is the shore's to cut. */
export function seatRose(ctx: RenderCtx, taken: ReadonlyArray<Box>): RoseSeat | null {
  const { world, proj } = ctx;
  const { w, h } = world.elev;
  const k = proj.widthPx / 1500;
  const m = proj.margin;
  let best: RoseSeat = { gx: 0, gy: 0, reach: 0 };
  for (let gy = 4; gy < h - 4; gy += 3) {
    for (let gx = 4; gx < w - 4; gx += 3) {
      const [x, y] = [proj.px(gx), proj.py(gy)];
      const shore = (world.oceanDist[gx + gy * w] as number) * proj.scale * 1.12;
      const frame = Math.min(x - m, y - m, proj.widthPx - m - x, proj.heightPx - m - y) * 1.04;
      const open = Math.min(shore, frame, LARGEST * k);
      if (open <= best.reach * k) continue;
      const clear = Math.min(open, roomRound(taken, x, y) * 1.02);
      if (clear > best.reach * k) best = { gx, gy, reach: clear / k };
    }
  }
  return best.reach > SMALLEST ? best : null;
}

type Petal = { readonly reach: number; readonly half: number };
const PETALS: ReadonlyArray<Petal> = Array.from({ length: 16 }, (_, i) =>
  i % 4 === 0 ? { reach: 1, half: 0.105 } : i % 2 === 0 ? { reach: 0.74, half: 0.085 } : { reach: 0.5, half: 0.05 },
);
export const OUTER_RING = 0.86;
const RINGS = [
  { at: 0.63, width: 1.4, opacity: 0.8 },
  { at: 0.59, width: 0.8, opacity: 0.6 },
  { at: 0.3, width: 1, opacity: 0.6 },
  { at: OUTER_RING, width: 0.9, opacity: 0.5 },
];

function petalSides({ x, y, r }: Rose, side: 1 | -1): string {
  const pt = (u: number, v: number): string => `${(x + u * r).toFixed(1)} ${(y + v * r).toFixed(1)}`;
  return PETALS.map(({ reach, half }, i) => {
    const [ux, uy] = [Math.cos((i * Math.PI) / 8), Math.sin((i * Math.PI) / 8)];
    const waist = half * 1.2;
    return `M${pt(0, 0)}L${pt(ux * waist - uy * half * side, uy * waist + ux * half * side)}L${pt(ux * reach, uy * reach)}Z`;
  }).join("");
}

/** A painted sheet's great rose, lying in the water: no N, one half of each petal pale. */
export function seaRoseLayer(ctx: RenderCtx, { gx, gy, reach }: RoseSeat): SvgNode | null {
  const { style, proj, coastRings } = ctx;
  if (style.paint === null) return null;
  const { color, opacity } = style.paint.rose;
  const k = proj.widthPx / 1500;
  const rose: Rose = { x: proj.px(gx), y: proj.py(gy), r: reach * k };
  const coast = `#${coastId(coastRings.map((ring) => pathFrom(ring, true)).join(""))}`;
  const edge = rose.r + 2 * k;
  const side = (edge * 2).toFixed(1);
  const square = { x: (rose.x - edge).toFixed(1), y: (rose.y - edge).toFixed(1), width: side, height: side };
  const water = coastId(`${coast} ${square.x} ${square.y} ${side}`, "open-sea");
  const petal = { fill: color, stroke: color, "stroke-width": 0.8 * k, "stroke-linejoin": "round" };
  return el("g", { id: "layer-sea-rose" }, [
    el("mask", { id: water, maskUnits: "userSpaceOnUse", ...square }, [
      el("rect", { ...square, fill: "#fff" }),
      el("use", { href: coast, fill: "#000", "fill-rule": "evenodd" }),
    ]),
    el("g", { mask: `url(#${water})`, opacity }, [
      ...RINGS.map(({ at, width, opacity: strength }) =>
        el("circle", {
          cx: rose.x.toFixed(1),
          cy: rose.y.toFixed(1),
          r: (rose.r * at).toFixed(1),
          fill: "none",
          stroke: color,
          "stroke-width": width * k,
          "stroke-opacity": strength,
        }),
      ),
      el("path", { d: petalSides(rose, 1), ...petal }),
      el("path", { d: petalSides(rose, -1), ...petal, "fill-opacity": 0.34 }),
    ]),
  ]);
}
