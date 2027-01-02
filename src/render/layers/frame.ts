import { el, type SvgNode } from "../svg.ts";
import type { RenderCtx } from "../context.ts";
import { spacedTextBox } from "../geometry.ts";
import type { MapStyle } from "../style.ts";
import type { Projection } from "../transform.ts";
import { smallPrint } from "./lettering.ts";

function frameTicks(proj: Projection, ink: string): SvgNode[] {
  const m = proj.margin;
  const w = proj.widthPx;
  const h = proj.heightPx;
  const innerW = w - 2 * m;
  const ticks: SvgNode[] = [];
  const step = innerW / 24;
  const tickLen = m * 0.16;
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
// 2027-01-02: a letter's share of its size, averaged over the line. The widest Brave draws is 0.614 (nautical, chart 0, Palatino), over the five styles, the seven faces they name or fall to on a Mac and 14 chart numbers from 0 to 4294967295; faces elsewhere are not measured.
const LINE_LETTER = 0.65;

const fitOf = (words: string, room: number): number =>
  Math.min(1, room / spacedTextBox(0, 0, words, LINE_SIZE, LINE_SPACING, LINE_LETTER).w);

export function frameLayer(ctx: RenderCtx): SvgNode {
  const { proj, style } = ctx;
  const { m, w, h, outerInset, innerW, innerH } = frameMetrics(proj);
  const words = `VELLUMWORLDS.COM · CHART № ${ctx.world.recipe.seed} · ${styleWords(style).toUpperCase()}`;
  const fit = fitOf(words, innerW);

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
      x: outerInset + 4,
      y: outerInset + 4,
      width: w - 2 * outerInset - 8,
      height: h - 2 * outerInset - 8,
      fill: "none",
      stroke: style.ink,
      "stroke-width": 0.8,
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
        y: h - outerInset - (m - outerInset) / 2 + 8,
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
