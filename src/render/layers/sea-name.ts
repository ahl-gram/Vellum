import { coastId } from "../coast.ts";
import type { RenderCtx } from "../context.ts";
import { boxesOverlap, spacedTextBox, WIDTH_FACTOR, type Box } from "../geometry.ts";
import { el, type SvgNode } from "../svg.ts";
import { overWater } from "./beasts.ts";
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

const ARC_SIZES = [44, 40, 36, 32, 28, 24, 21, 18];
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

/** The largest size that has a clear place, and of its places the one furthest from land. */
export function seatSeaName(ctx: RenderCtx, taken: ReadonlyArray<Box>): ArcSeat | null {
  const { world, proj } = ctx;
  const k = proj.widthPx / 1500;
  const { w, h } = world.elev;
  const [left, top] = [proj.margin + 22 * k, proj.margin + 20 * k];
  const clear = (b: Box): boolean =>
    b.x >= left &&
    b.x + b.w <= proj.widthPx - left &&
    b.y >= top &&
    b.y + b.h <= proj.heightPx - top &&
    !taken.some((other) => boxesOverlap(other, b, 9 * k)) &&
    overWater(ctx, b, 3);
  for (const size of ARC_SIZES) {
    let best: (ArcSeat & { readonly offshore: number }) | null = null;
    for (let gy = 8; gy < h - 6; gy += 3) {
      for (let gx = 8; gx < w - 8; gx += 3) {
        const offshore = world.oceanDist[gx + gy * w] as number;
        if (offshore < 6 || (best !== null && offshore <= best.offshore)) continue;
        if (clear(arcBox(ctx, { gx, gy, size }))) best = { gx, gy, size, offshore };
      }
    }
    if (best !== null) return best;
  }
  return null;
}

function arcNodes(ctx: RenderCtx, seat: ArcSeat): SvgNode[] {
  const { proj, style } = ctx;
  const { w } = arcBox(ctx, seat);
  const fs = (seat.size * proj.widthPx) / 1500;
  const [x, y] = [proj.px(seat.gx), proj.py(seat.gy)];
  const [left, middle, right] = [x - w / 2, x, x + w / 2].map((v) => v.toFixed(1));
  const [ends, rise] = [y, y - 2 * BOW * w].map((v) => v.toFixed(1));
  const d = `M${left} ${ends}Q${middle} ${rise} ${right} ${ends}`;
  const id = coastId(d, "sea-arc");
  const set = {
    "text-anchor": "middle",
    "font-family": style.fontFamilyTitle,
    "font-size": fs.toFixed(1),
    "letter-spacing": (fs * 0.34).toFixed(1),
  };
  const words = [el("textPath", { href: `#${id}`, startOffset: "50%" }, [inCapitals(ctx)])];
  return [el("defs", {}, [el("path", { id, d })]), ...nameNodes(ctx, "sea", set, {}, words)];
}

/** A painted sheet's sea name: on its arc, or where no arc is clear of the land and the other names, as every other style writes it. */
export function seaNameLayer(ctx: RenderCtx, seat: ArcSeat | null, spot: SeaSpot | null): SvgNode | null {
  if (seat !== null) return el("g", { id: "layer-sea-name" }, arcNodes(ctx, seat));
  return spot === null ? null : el("g", { id: "layer-sea-name" }, slantedSeaName(ctx, spot));
}
