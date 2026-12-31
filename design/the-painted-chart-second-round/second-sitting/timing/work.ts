// Issue #1616, second sitting, D (item 6): the work between asking for a painted chart and having it, with the shipped painter and the shipped encoder (src/render/paint/). The same module is timed in Node and in a page.
import { layOut, renderMap } from "../../../src/render/map-renderer.ts";
import { encodeJpeg } from "../../../src/render/paint/jpeg.ts";
import { layPlanes } from "../../../src/render/paint/planes.ts";
import { seatStamps } from "../../../src/render/paint/seats.ts";
import type { Look } from "../mock/looks.ts";
import { paintWith } from "../mock/picture.ts";
import { paint } from "../../../src/render/paint/paint.ts";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import type { World } from "../../../src/world/types.ts";

export type Job = { readonly id: string; readonly seed: number; readonly close?: { readonly cx: number; readonly cy: number; readonly band: number }; readonly zoom: number };
export const JOBS: ReadonlyArray<Job> = [
  { id: "whole map, chart 42", seed: 42, zoom: 1 },
  { id: "close-up at the second depth, chart 34", seed: 34, close: { cx: 0.4375, cy: 0.75, band: 2 }, zoom: 2.6 },
  { id: "close-up at the deepest, chart 42", seed: 42, close: { cx: 0.53515625, cy: 0.6875, band: 5 }, zoom: 3.6 },
];
export type Split = { survey: number; lines: number; paint: number; encode: number; seat: number; rough: number; bytes: number };
const parents = new Map<number, World>();
export function once(job: Job, look: Look, now: () => number): { split: Split; jpg: Uint8Array } {
  /** A close-up is drawn from the whole world, which the reader's page already has, so that one is not timed. */
  if (job.close && !parents.has(job.seed)) parents.set(job.seed, generateWorld(defaultRecipe(job.seed)));
  const t0 = now();
  let world: World;
  if (job.close) { const whole = parents.get(job.seed)!, band = LOD_BANDS[job.close.band]!, window = lodWindowFor(job.close.cx, job.close.cy, band.sizeUV); world = generateRegionWorld(whole, { window, gridW: band.gridW, gridH: band.gridH, title: regionTitle(whole, window), detail: true }); }
  else world = generateWorld(defaultRecipe(job.seed));
  const t1 = now();
  renderMap(world, { style: "antique", arms: true, beasts: true, legend: true });
  const t2 = now();
  const { ctx, labelled } = layOut(world, { style: "antique" }), reading = readSheet({ world, proj: ctx.proj, coast: ctx.coastRings, names: labelled.nameBoxes });
  const t3 = now(), picture = paint(reading, look.paint, { scale: 1.5, zoom: job.zoom }), t4 = now(), jpg = encodeJpeg(picture, 80), t5 = now();
  /** A rough painting with its mountains where the fine one stands them: the shipped painter seats them anew at each fineness (data/rough.txt), so the fine seats are found first and lent to it. */
  const seats = seatStamps(reading, layPlanes(reading, { scale: 1.5, zoom: job.zoom })), t6 = now();
  encodeJpeg(paintWith(reading, look, { scale: 0.5, zoom: job.zoom }, { seats }), 80);
  const t7 = now();
  return { split: { survey: t1 - t0, lines: t2 - t1, paint: t4 - t3, encode: t5 - t4, seat: t6 - t5, rough: t7 - t6, bytes: jpg.length }, jpg };
}
const mid = (a: ReadonlyArray<number>): number => [...a].sort((x, y) => x - y)[a.length >> 1]!;
export const tell = (id: string, first: Split, rest: ReadonlyArray<Split>, more: Readonly<Record<string, number>> = {}): string => {
  const of = (q: keyof Split): string => `${first[q].toFixed(0)} first, ${mid(rest.map((r) => r[q])).toFixed(0)} after`;
  const total = (s: Split): number => s.survey + s.lines + s.paint + s.encode;
  return `${id}: survey ${of("survey")}; lines and names ${of("lines")}; paint ${of("paint")}; encode ${of("encode")}; all four ${total(first).toFixed(0)} first, ${mid(rest.map(total)).toFixed(0)} after; finding where the mountains stand ${of("seat")}; a picture a third as fine with them, painted and encoded, ${of("rough")}; the picture ${(first.bytes / 1000).toFixed(0)} kB${Object.entries(more).map(([k, v]) => `; ${k} ${v.toFixed(0)}`).join("")}`;
};
