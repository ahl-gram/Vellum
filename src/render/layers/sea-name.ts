import type { RenderCtx } from "../context.ts";
import { spacedTextBox, type Box } from "../geometry.ts";
import type { SvgNode } from "../svg.ts";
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
