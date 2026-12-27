// Issue #1611: the kept sweep behind the close-up's place. node out/1611/sweep-closeups.ts 42 61 34 > out/1611/sweep-closeups.json
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { minMax } from "../../src/core/grid.ts";
import { LOD_BANDS, lodWindowFor, quantizeCenter } from "../../src/world/lod.ts";
import { regionTitle } from "../../src/world/region.ts";

const band = LOD_BANDS[2]!;
const rows: Array<Record<string, unknown> & { score: number }> = [];
for (const seed of process.argv.slice(2).map(Number)) {
  const w = generateWorld(defaultRecipe(seed));
  const span = minMax(w.elev).max - w.seaLevel;
  const seen = new Set<string>();
  for (let cy = 0.1; cy < 0.95; cy += band.sizeUV / 8) {
    for (let cx = 0.1; cx < 0.95; cx += band.sizeUV / 8) {
      const q = quantizeCenter(cx, cy, band.sizeUV);
      const win = lodWindowFor(q.cx, q.cy, band.sizeUV);
      const key = JSON.stringify(win);
      if (seen.has(key)) continue;
      seen.add(key);
      const x0 = Math.round(win.u0 * (w.elev.w - 1)), x1 = Math.round(win.u1 * (w.elev.w - 1));
      const y0 = Math.round(win.v0 * (w.elev.h - 1)), y1 = Math.round(win.v1 * (w.elev.h - 1));
      let n = 0, high = 0, land = 0;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { n++; const r = (w.elev.data[x + y * w.elev.w]! - w.seaLevel) / span; if (r > 0) land++; if (r > 0.45) high++; }
      const inside = (p: { x: number; y: number }): boolean => p.x > x0 + 4 && p.x < x1 - 4 && p.y > y0 + 4 && p.y < y1 - 4;
      const towns = w.settlements.filter(inside).length;
      const reach = Math.max(0, ...w.rivers.map((r) => r.points.filter(inside).length));
      const highPct = Math.round((high / n) * 1000) / 10;
      rows.push({ seed, cx: q.cx, cy: q.cy, title: regionTitle(w, win), landPct: Math.round((land / n) * 1000) / 10, highPct, towns, longestRiverCells: reach, score: Math.min(highPct, 55) + Math.min(towns, 5) * 6 + Math.min(reach, 60) * 0.5 });
    }
  }
}
rows.sort((a, b) => b.score - a.score);
console.log(JSON.stringify(rows.slice(0, 40)).replaceAll("},{", "},\n{"));
