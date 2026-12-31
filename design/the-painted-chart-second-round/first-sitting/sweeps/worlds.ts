// Issue #1616: round one's sweep of the worlds (design/the-painted-chart/sweep.ts), run again on today's engine. node out/1616/sweeps/worlds.ts 1 120
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { BIOMES } from "../../../src/climate/biomes.ts";
import { minMax } from "../../../src/core/grid.ts";
import { TREE_BIOMES } from "../../../src/render/layers/glyphs.ts";
import { largestBlob } from "../../../src/render/blobs.ts";

const [from, to] = process.argv.slice(2).map(Number) as [number, number];
const rows: unknown[] = [];
for (let seed = from; seed <= to; seed++) {
  const w = generateWorld(defaultRecipe(seed));
  const n = w.elev.data.length;
  const { max } = minMax(w.elev);
  const span = max - w.seaLevel;
  let marsh = 0, land = 0, high = 0, hill = 0, wood = 0, dry = 0, ice = 0, warmShallow = 0;
  for (let i = 0; i < n; i++) {
    const e = w.elev.data[i]!;
    if (e <= w.seaLevel) { if (w.oceanDist[i]! <= 12) warmShallow++; continue; }
    land++;
    const rel = (e - w.seaLevel) / span;
    if (rel > 0.5) high++;
    else if (rel > 0.34) hill++;
    const b = w.biomes[i]!;
    if (TREE_BIOMES.has(b)) wood++;
    if (b === BIOMES.desert) dry++;
    if (b === BIOMES.marsh) marsh++;
    if (b === BIOMES.snow || b === BIOMES.tundra) ice++;
  }
  const chain = largestBlob(w.elev.w, w.elev.h, (i) => (w.elev.data[i]! - w.seaLevel) / span > 0.5).length;
  const pct = (v: number): number => Math.round((v / land) * 1000) / 10;
  rows.push({ seed, title: w.title.title, type: w.recipe.mapType, band: w.recipe.band, landPct: Math.round((land / n) * 1000) / 10,
    highPct: pct(high), hillPct: pct(hill), chainCells: chain, woodPct: pct(wood), desertPct: pct(dry), marshPct: pct(marsh), icePct: pct(ice),
    shallowPct: Math.round((warmShallow / (n - land)) * 1000) / 10, realms: w.realms.seats.length, rivers: w.rivers.length, towns: w.settlements.length, range: w.names.range, beasts: w.beasts.length, kinds: [...new Set(w.settlements.map((s) => (s.ruined ? "ruin" : s.kind)))].sort().join(" ") });
}
console.log(JSON.stringify(rows, null, 0).replaceAll("},{", "},\n{"));
