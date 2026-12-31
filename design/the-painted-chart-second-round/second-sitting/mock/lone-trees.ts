// Issue #1616, second sitting, F: which of the shipped painter's trees stand outside its woods. The shipped planter (src/render/paint/seat-trees.ts) does not say, so its loop is written out again here and asks one thing more: was this ground wooded? It plants the same trees in the same places (probe/checks.ts compares them).
import { BIOMES } from "../../../src/climate/biomes.ts";
import { smoothstep } from "../../../src/core/math.ts";
import { createRng } from "../../../src/core/rng.ts";
import { GLYPH_MTN_REL } from "../../../src/render/layers/glyphs.ts";
import { fbm, makeNoise } from "../../../src/render/paint/noise.ts";
import { layPlanes } from "../../../src/render/paint/planes.ts";
import type { PaintReading } from "../../../src/render/paint/reading.ts";
import { pixelAt, type PaintView } from "../../../src/render/paint/view.ts";

export type Planted = { readonly x: number; readonly y: number; readonly lone: boolean; readonly roll: number };
export function planted(reading: PaintReading, view: PaintView, stream: string): Planted[] {
  const planes = layPlanes(reading, view), { shore, relief, growth, woods, rivers, raster } = planes, { seed, gridW, gridH, margin, cell, widthPx, heightPx } = reading.sheet, { zoom } = raster;
  const clumps = makeNoise((seed ^ 0x3c6ef372) >>> 0), trng = createRng(seed).fork(stream).fork("trees"), root = Math.sqrt(zoom), grown = root * Math.sqrt(root), stepX = 4.7 * grown, stepY = 3.6 * grown, out: Planted[] = [];
  let row = 0;
  for (let y0 = margin; y0 < heightPx - margin; y0 += stepY, row++) for (let x0 = margin + (row % 2) * stepX * 0.5; x0 < widthPx - margin; x0 += stepX) {
    const x = x0 + trng.range(-0.5, 0.5) * stepX, y = y0 + trng.range(-0.5, 0.5) * stepY, roll = trng.next(); trng.next(); trng.range(-0.13, 0.13); trng.next();
    if (!(x > margin + 2 && y > margin + 2 && x < widthPx - margin - 2 && y < heightPx - margin - 2)) continue;
    const i = pixelAt(raster, x, y);
    if (shore[i]! > -2.6 || rivers[i]! < 1.4 * root || relief[i]! > GLYPH_MTN_REL) continue;
    const clump = fbm(clumps, x / (30 * zoom), y / (30 * zoom), 3), lone = !(woods[i]! + 0.55 * clump > 0.52 + (roll - 0.5) * 0.3);
    const b = growth[Math.min(gridW - 1, Math.max(0, Math.round((x - margin) / cell))) + Math.min(gridH - 1, Math.max(0, Math.round((y - margin) / cell))) * gridW]!;
    if (lone && roll > (b === BIOMES.desert || b === BIOMES.snow || b === BIOMES.alpine ? 0.004 : b === BIOMES.tundra ? 0.012 : 0.05 + 0.3 * smoothstep(0.1, 0.5, clump))) continue;
    if (reading.names.some((q) => x > q.x - 1 && x < q.x + q.w + 1 && y - 2 * zoom > q.y - 1 && y - 2 * zoom < q.y + q.h + 1) && roll > 0.16) continue;
    if (reading.towns.some(([tx, ty]) => Math.abs(tx - x) < 8 * root && Math.abs(ty - y) < 7 * root)) continue;
    out.push({ x, y, lone, roll });
  }
  return out;
}
/** Which trees are kept when only a share of the lone ones are. The share is taken from a tree's own place, so the same ones stay. */
export function keeping(reading: PaintReading, view: PaintView, stream: string, share: number): (t: { readonly x: number; readonly y: number }) => boolean {
  const lone = new Set(planted(reading, view, stream).filter((t) => t.lone && (Math.imul(Math.round(t.x * 64) ^ 0x51ed, 0x27d4eb2f) ^ Math.imul(Math.round(t.y * 64), 0x165667b1)) >>> 0 >= share * 4294967296).map((t) => `${t.x} ${t.y}`));
  return (t) => !lone.has(`${t.x} ${t.y}`);
}
