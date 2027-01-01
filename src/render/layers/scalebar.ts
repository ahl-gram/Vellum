import { el, type SvgNode } from "../svg.ts";
import { boxesOverlap, type Box } from "../geometry.ts";
import type { RenderCtx } from "../context.ts";
import type { MapStyle } from "../style.ts";
import { landCellsUnder } from "./cartouche-seat.ts";
import { smallPrint } from "./lettering.ts";

export const CELLS_PER_LEAGUE = 2.2;
const NICE_TOTALS = [20, 30, 40, 50, 60, 80, 100, 120, 150, 200];
const REGION_NICE_TOTALS = [0.5, 1, 2, 4, 10, ...NICE_TOTALS];
const FRACTIONS: Readonly<Record<string, string>> = { "0.25": "¼", "0.5": "½" };

export type ScalebarPlan = { readonly box: Box };

const BAR_W = 215;
const BAR_H = 34;
const BAR_INSET = 22;
const BAR_FOOT = 24;
const ABOVE_INDENT = 2;

export function scalebarSeat(ctx: RenderCtx): Box {
  const { proj } = ctx;
  const k = proj.widthPx / 1500;
  return {
    x: proj.margin + BAR_INSET * k,
    y: proj.heightPx - proj.margin - BAR_FOOT * k - BAR_H * k,
    w: BAR_W * k,
    h: BAR_H * k,
  };
}

export function planScalebar(ctx: RenderCtx, cartouche: Box): ScalebarPlan {
  const k = ctx.proj.widthPx / 1500;
  const home = scalebarSeat(ctx);
  if (!boxesOverlap(scalebarBacking(home, k), cartouche)) return { box: home };
  const beside = { ...home, x: cartouche.x + cartouche.w + BAR_INSET * k };
  const above = { ...home, x: cartouche.x + ABOVE_INDENT * k, y: cartouche.y - BAR_FOOT * k - home.h };
  const aboveLand = landCellsUnder(ctx, scalebarBacking(above, k));
  return { box: aboveLand < landCellsUnder(ctx, scalebarBacking(beside, k)) ? above : beside };
}

function leaguesTotal(isRegion: boolean, pxPerLeague: number, target: number): number {
  if (isRegion) {
    let total = REGION_NICE_TOTALS[0] as number;
    for (const t of REGION_NICE_TOTALS) {
      if (t * pxPerLeague <= target) total = t;
    }
    return total;
  }
  let total = NICE_TOTALS[NICE_TOTALS.length - 1] as number;
  let bestDiff = Infinity;
  for (const t of NICE_TOTALS) {
    const diff = Math.abs(t * pxPerLeague - target);
    if (diff < bestDiff) {
      bestDiff = diff;
      total = t;
    }
  }
  return total;
}

type Bar = {
  readonly x0: number;
  readonly y0: number;
  readonly barW: number;
  readonly barH: number;
  readonly k: number;
};

function scalebarCells(style: MapStyle, bar: Bar): SvgNode[] {
  const { x0, y0, barW, barH, k } = bar;
  const segments = 4;
  const segW = barW / segments;
  const cells: SvgNode[] = [];
  for (let i = 0; i < segments; i++) {
    cells.push(
      el("rect", {
        x: x0 + i * segW,
        y: y0,
        width: segW,
        height: barH,
        fill: i % 2 === 0 ? style.ink : style.paper,
        stroke: style.ink,
        "stroke-width": 1 * k,
      }),
    );
  }
  return cells;
}

function scalebarLabel(style: MapStyle, bar: Bar, lx: number, value: number): SvgNode {
  const { y0, barH, k } = bar;
  return el(
    "text",
    {
      x: lx,
      y: y0 + barH + 11 * k,
      "text-anchor": "middle",
      "font-family": style.fontFamily,
      "font-size": (9.5 * k).toFixed(1),
      ...smallPrint(style, style.ink, k),
    },
    [Number.isInteger(value) ? String(value) : (FRACTIONS[String(value)] ?? String(value))],
  );
}

export function scalebarBacking(box: Box, k: number): Box {
  return { x: box.x - 8 * k, y: box.y - 4 * k, w: box.w + 16 * k, h: box.h + 8 * k };
}

export function scalebarLayer(ctx: RenderCtx, plan: ScalebarPlan): SvgNode {
  const { style, proj, world } = ctx;
  const k = proj.widthPx / 1500;
  const worldCellsPerCell = world.region
    ? ((world.region.window.u1 - world.region.window.u0) * (world.region.worldGridW - 1)) / (world.elev.w - 1)
    : 1;
  const pxPerLeague = (proj.scale / worldCellsPerCell) * CELLS_PER_LEAGUE;
  const target = 200 * k;
  const total = leaguesTotal(Boolean(world.region), pxPerLeague, target);

  const barW = total * pxPerLeague;
  const barH = 7 * k;
  const x0 = plan.box.x;
  const y0 = plan.box.y + plan.box.h - barH - 12 * k;
  const bar: Bar = { x0, y0, barW, barH, k };
  const cells = scalebarCells(style, bar);
  const label = (lx: number, value: number): SvgNode => scalebarLabel(style, bar, lx, value);

  const paper = scalebarBacking(plan.box, k);
  return el("g", { id: "layer-scalebar" }, [
    el("rect", {
      x: paper.x,
      y: paper.y,
      width: paper.w,
      height: paper.h,
      fill: style.paper,
      "fill-opacity": 0.72,
      rx: 3 * k,
    }),
    el(
      "text",
      {
        x: x0 + barW / 2,
        y: y0 - 6 * k,
        "text-anchor": "middle",
        "font-family": style.fontFamily,
        "font-size": (10.5 * k).toFixed(1),
        "font-style": "italic",
        ...smallPrint(style, style.ink, k),
      },
      ["Leagues"],
    ),
    ...cells,
    label(x0, 0),
    label(x0 + barW / 2, total / 2),
    label(x0 + barW, total),
  ]);
}
