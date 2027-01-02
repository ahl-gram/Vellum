import { el, type SvgNode } from "../svg.ts";
import type { RenderCtx } from "../context.ts";
import type { MapStyle } from "../style.ts";
import type { Projection } from "../transform.ts";
import { smallPrint } from "./lettering.ts";

const TICK_SHARE = 0.16;
const INNER_RULE = { inset: 4, width: 0.8 };

function frameTicks(proj: Projection, ink: string): SvgNode[] {
  const m = proj.margin;
  const w = proj.widthPx;
  const h = proj.heightPx;
  const innerW = w - 2 * m;
  const ticks: SvgNode[] = [];
  const step = innerW / 24;
  const tickLen = m * TICK_SHARE;
  for (let x = m + step; x < w - m - 1; x += step) {
    ticks.push(
      el("line", { x1: x, y1: m, x2: x, y2: m - tickLen, stroke: ink, "stroke-width": 0.8 }),
      el("line", { x1: x, y1: h - m, x2: x, y2: h - m + tickLen, stroke: ink, "stroke-width": 0.8 }),
    );
  }
  for (let y = m + step; y < h - m - 1; y += step) {
    ticks.push(
      el("line", { x1: m, y1: y, x2: m - tickLen, y2: y, stroke: ink, "stroke-width": 0.8 }),
      el("line", { x1: w - m, y1: y, x2: w - m + tickLen, y2: y, stroke: ink, "stroke-width": 0.8 }),
    );
  }
  return ticks;
}

function frameMetrics(proj: Projection) {
  const m = proj.margin;
  const w = proj.widthPx;
  const h = proj.heightPx;
  const outerInset = m * 0.45;
  const innerW = w - 2 * m;
  const innerH = h - 2 * m;
  return { m, w, h, outerInset, innerW, innerH };
}

const styleWords = ({ name, paint }: MapStyle): string => (paint === null ? name : `${name}, ${paint.sea}`);

const LINE_SIZE = 11;
const LINE_SPACING = 2.5;
// 2027-01-02: what a letter rises and falls, in shares of its size, with a little room over the most Brave draws, 0.731 and 0.196, over the five styles and the seven faces they name or fall to on a Mac; faces elsewhere are not measured.
const LINE_RISE = 0.78;
const LINE_FALL = 0.24;

function seatLine(h: number, m: number, outerInset: number) {
  const ticks = h - m + m * TICK_SHARE;
  const rule = h - outerInset - INNER_RULE.inset - INNER_RULE.width / 2;
  const fit = Math.min(1, (rule - ticks) / ((LINE_RISE + LINE_FALL) * LINE_SIZE));
  const middle = h - outerInset - (m - outerInset) / 2 + 8;
  return { fit, y: Math.min(middle, rule - LINE_FALL * LINE_SIZE * fit) };
}

export function frameLayer(ctx: RenderCtx): SvgNode {
  const { proj, style } = ctx;
  const { m, w, h, outerInset, innerW, innerH } = frameMetrics(proj);
  const words = `VELLUMWORLDS.COM · CHART № ${ctx.world.recipe.seed} · ${styleWords(style).toUpperCase()}`;
  const { fit, y } = seatLine(h, m, outerInset);

  return el("g", { id: "layer-frame" }, [
    el("rect", {
      x: outerInset,
      y: outerInset,
      width: w - 2 * outerInset,
      height: h - 2 * outerInset,
      fill: "none",
      stroke: style.ink,
      "stroke-width": 2.4,
    }),
    el("rect", {
      x: outerInset + INNER_RULE.inset,
      y: outerInset + INNER_RULE.inset,
      width: w - 2 * (outerInset + INNER_RULE.inset),
      height: h - 2 * (outerInset + INNER_RULE.inset),
      fill: "none",
      stroke: style.ink,
      "stroke-width": INNER_RULE.width,
    }),
    el("rect", {
      x: m,
      y: m,
      width: innerW,
      height: innerH,
      fill: "none",
      stroke: style.ink,
      "stroke-width": 1.4,
    }),
    el("g", { "stroke-opacity": 0.55 }, frameTicks(proj, style.ink)),
    el(
      "text",
      {
        x: w / 2,
        y,
        "text-anchor": "middle",
        "font-family": style.fontFamily,
        "font-size": LINE_SIZE * fit,
        "letter-spacing": LINE_SPACING * fit,
        ...smallPrint(style, style.inkSoft, fit),
      },
      [words],
    ),
  ]);
}
