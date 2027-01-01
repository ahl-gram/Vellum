import { el, type SvgNode } from "../svg.ts";
import type { Box } from "../geometry.ts";
import type { RenderCtx } from "../context.ts";
import type { MapStyle } from "../style.ts";
import { engravedLines, foundingNodes, foundingRise } from "./cartouche-founding.ts";
import { smallPrint } from "./lettering.ts";
import { cornerSeats, seatOnSea, type CartoucheScale } from "./cartouche-seat.ts";

export type CartouchePlan = {
  readonly rect: Box;
  readonly scale: CartoucheScale;
  readonly lines: ReadonlyArray<string>;
  readonly founding: ReadonlyArray<string>;
};

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const word of words) {
    if (cur.length + word.length + 1 > maxChars && cur.length > 0) {
      lines.push(cur);
      cur = word;
    } else {
      cur = cur ? `${cur} ${word}` : word;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function cornerLandFraction(
  ctx: RenderCtx,
  c: { readonly x: number; readonly y: number },
  width: number,
  height: number,
): number {
  const { proj, world } = ctx;
  const m = proj.margin;
  const { w, data } = world.elev;
  let land = 0;
  let n = 0;
  for (let sy = 0; sy < 8; sy++) {
    for (let sx = 0; sx < 16; sx++) {
      const gx = Math.round((c.x + (sx / 15) * width - m) / proj.scale);
      const gy = Math.round((c.y + (sy / 7) * height - m) / proj.scale);
      const i = gx + gy * w;
      if (i >= 0 && i < data.length) {
        n++;
        if ((data[i] as number) > world.seaLevel) land++;
      }
    }
  }
  return n ? land / n : 1;
}

function titleSize(ctx: RenderCtx): {
  readonly lines: string[];
  readonly founding: ReadonlyArray<string>;
  readonly width: number;
  readonly height: number;
} {
  const { proj, world } = ctx;
  const k = proj.widthPx / 1500;
  const lines = wrapText(world.title.subtitle, 58);
  const founding = engravedLines(world);
  const width = Math.min(470 * k, (proj.widthPx - 2 * proj.margin) * 0.38);
  const height = (72 + lines.length * 15 + 16 + foundingRise(founding.length)) * k;
  return { lines, founding, width, height };
}

export function cornerChoice(ctx: RenderCtx): Box {
  const { width, height } = titleSize(ctx);
  const corners = cornerSeats(ctx, width, height);
  let best = corners[0]!;
  let bestLand = Infinity;
  for (const c of corners) {
    const frac = cornerLandFraction(ctx, c, width, height);
    if (frac < bestLand - 0.02) {
      bestLand = frac;
      best = c;
    }
  }
  return best;
}

export function planCartouche(ctx: RenderCtx): CartouchePlan {
  const { lines, founding } = titleSize(ctx);
  const seat = seatOnSea(ctx, cornerChoice(ctx));
  return { rect: seat.rect, scale: seat.scale, lines, founding };
}

function cartoucheFrame(style: MapStyle, rect: Box, k: number): SvgNode[] {
  const { x, y, w, h } = rect;
  return [
    el("rect", {
      x,
      y,
      width: w,
      height: h,
      rx: 3 * k,
      fill: style.paper,
      stroke: style.ink,
      "stroke-width": 2.2 * k,
      "fill-opacity": 0.94,
    }),
    el("rect", {
      x: x + 5 * k,
      y: y + 5 * k,
      width: w - 10 * k,
      height: h - 10 * k,
      fill: "none",
      stroke: style.ink,
      "stroke-width": 0.8 * k,
    }),
    ...(["tl", "tr", "bl", "br"] as const).map((c) => {
      const fx = c.includes("l") ? x + 5 * k : x + w - 5 * k;
      const fy = c.startsWith("t") ? y + 5 * k : y + h - 5 * k;
      const sx = c.includes("l") ? 1 : -1;
      const sy = c.startsWith("t") ? 1 : -1;
      return el("path", {
        d: `M${fx + sx * 14 * k} ${fy}Q${fx} ${fy} ${fx} ${fy + sy * 14 * k}`,
        fill: "none",
        stroke: style.ink,
        "stroke-width": 1.8 * k,
      });
    }),
  ];
}

function cartoucheRule(style: MapStyle, rect: Box, k: number): SvgNode[] {
  const { x, y, w } = rect;
  const cx = x + w / 2;
  return [
    el("line", {
      x1: cx - w * 0.3,
      y1: y + 46 * k,
      x2: cx + w * 0.3,
      y2: y + 46 * k,
      stroke: style.ink,
      "stroke-width": 0.9 * k,
    }),
    el("path", {
      d: `M${cx} ${y + 42.4 * k}L${cx + 3.6 * k} ${y + 46 * k}L${cx} ${y + 49.6 * k}L${cx - 3.6 * k} ${y + 46 * k}Z`,
      fill: style.ink,
    }),
  ];
}

function cartoucheText(ctx: RenderCtx, plan: CartouchePlan, k: number): SvgNode[] {
  const { style, world } = ctx;
  const { x, y, w } = plan.rect;
  const cx = x + w / 2;

  const titleFs = Math.min(27 * k, (w - 56 * k) / (world.title.title.length * 0.58));
  return [
    el(
      "text",
      {
        x: cx,
        y: y + 34 * k,
        "text-anchor": "middle",
        "font-family": style.fontFamilyTitle,
        "font-size": titleFs.toFixed(1),
        "letter-spacing": (1.4 * k).toFixed(1),
        fill: style.ink,
      },
      [world.title.title],
    ),
    ...cartoucheRule(style, plan.rect, k),
    ...plan.lines.map((line, i) =>
      el(
        "text",
        {
          x: cx,
          y: y + (64 + i * 15) * k,
          "text-anchor": "middle",
          "font-family": style.fontFamily,
          "font-size": (10.5 * k).toFixed(1),
          "font-style": "italic",
          ...smallPrint(style, style.inkSoft, k),
        },
        [line],
      ),
    ),
    ...foundingNodes(style, plan.founding, cx, y + (64 + (plan.lines.length - 1) * 15) * k, k),
    chartNumber(style, plan.rect, world.recipe.seed, k),
  ];
}

function chartNumber(style: MapStyle, rect: Box, seed: number, k: number): SvgNode {
  const { x, y, w, h } = rect;
  return el(
    "text",
    {
      x: x + w / 2,
      y: y + h - 11 * k,
      "text-anchor": "middle",
      "font-family": style.fontFamily,
      "font-size": (9 * k).toFixed(1),
      "letter-spacing": (1.8 * k).toFixed(1),
      ...smallPrint(style, style.inkSoft, k),
    },
    [`CHART № ${seed}`],
  );
}

export function cartoucheLayer(ctx: RenderCtx, plan: CartouchePlan): SvgNode {
  const k = (ctx.proj.widthPx / 1500) * plan.scale;
  return el("g", { id: "layer-cartouche" }, [
    ...cartoucheFrame(ctx.style, plan.rect, k),
    ...cartoucheText(ctx, plan, k),
  ]);
}
