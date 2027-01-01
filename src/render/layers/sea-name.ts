import type { RenderCtx } from "../context.ts";
import { spacedTextBox, WIDTH_FACTOR, type Box } from "../geometry.ts";
import { el, type SvgNode } from "../svg.ts";
import { nameNodes } from "./lettering.ts";

type DeepSpot = { px: number; py: number; d: number };

function deepSeaSpots(ctx: RenderCtx): DeepSpot[] {
  const { world, proj } = ctx;
  const { w, h } = world.elev;
  const seaGate = world.region?.seaGate;
  const deep: DeepSpot[] = [];
  for (let gy = 3; gy < h - 3; gy += 2) {
    for (let gx = 3; gx < w - 3; gx += 2) {
      if (seaGate && seaGate[gx + gy * w] === 0) continue;
      const d = world.oceanDist[gx + gy * w] as number;
      if (d >= 5) deep.push({ px: proj.px(gx), py: proj.py(gy), d });
    }
  }
  deep.sort((a, b) => b.d - a.d);
  return deep;
}

export type SeaSpot = {
  readonly x: number;
  readonly y: number;
  readonly fs: number;
  readonly ls: number;
  readonly box: Box;
};

export function claimSeaSpot(ctx: RenderCtx): SeaSpot | null {
  const { world, proj, labels } = ctx;
  const k = proj.widthPx / 1500;
  const deep = deepSeaSpots(ctx);
  for (const fsBase of [26, 21, 17]) {
    const fs = fsBase * k;
    const ls = fsBase * 0.19 * k;
    for (const cand of deep) {
      const box = spacedTextBox(cand.px, cand.py, world.names.sea, fs, ls);
      if (box.x < proj.margin + 8 || box.x + box.w > proj.widthPx - proj.margin - 8) continue;
      if (box.y < proj.margin + 8 || box.y + box.h > proj.heightPx - proj.margin - 8) continue;
      if (!labels.tryClaim(box, 8)) continue;
      return { x: cand.px, y: cand.py, fs, ls, box };
    }
  }
  return null;
}

export function slantedSeaName(ctx: RenderCtx, { x, y, fs, ls }: SeaSpot): SvgNode[] {
  const { world, style } = ctx;
  return nameNodes(
    ctx,
    "sea",
    {
      x,
      y,
      "text-anchor": "middle",
      "font-family": style.fontFamilyTitle,
      "font-size": fs.toFixed(1),
      "font-style": "italic",
      "letter-spacing": ls.toFixed(1),
    },
    { fill: style.inkSoft, "fill-opacity": 0.85 },
    [world.names.sea],
  );
}

/** How far the curve rises at its middle, in the widths of its name. */
const BOW = 0.05;

/** A cell of the world and a size in units of a 1500 sheet, so it can be found on one sheet and drawn on another. */
export type ArcSeat = { readonly gx: number; readonly gy: number; readonly size: number };

const inCapitals = ({ world }: RenderCtx): string => world.names.sea.toUpperCase();

export function arcBox(ctx: RenderCtx, { gx, gy, size }: ArcSeat): Box {
  const { proj } = ctx;
  const k = proj.widthPx / 1500;
  const fs = size * k;
  const flat = spacedTextBox(proj.px(gx), proj.py(gy), inCapitals(ctx), fs, fs * 0.34, WIDTH_FACTOR.caps);
  const bow = flat.w * BOW;
  return { x: flat.x - 6 * k, y: flat.y - bow, w: flat.w + 12 * k, h: flat.h + bow };
}

export const seatSeaName: (ctx: RenderCtx, taken: ReadonlyArray<Box>) => ArcSeat | null = () => null;

export const seaNameLayer = (ctx: RenderCtx, _seat: ArcSeat | null, spot: SeaSpot | null): SvgNode | null =>
  spot === null ? null : el("g", { id: "layer-sea-name" }, slantedSeaName(ctx, spot));
