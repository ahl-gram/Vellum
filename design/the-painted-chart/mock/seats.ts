// Issue #1611 round. node out/1611/mock/seats.ts : does the paint put its mountains, hills and trees where the engine's own sheets may? Nearest-cell read of markStandsOn.
import { minMax } from "../../../src/core/grid.ts";
import { markStandsOn } from "../../../src/render/layers/glyphs.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import type { World } from "../../../src/world/types.ts";
import { CLOSE } from "./closeups.ts";
import { LOOKS } from "./looks.ts";
import { paintPlan, planSheet } from "./sheet.ts";
import type { Stamp } from "./stamps.ts";

const count = (label: string, world: World, zoom: number): void => {
  const plan = planSheet(world, LOOKS.bright);
  let stamps: ReadonlyArray<Stamp> = [];
  paintPlan(plan, 1, { zoom, onStamps: (s) => { stamps = s; } });
  const { w, h, data } = world.elev, span = Math.max(1e-9, minMax(world.elev).max - world.seaLevel);
  const tally: Record<string, [number, number]> = { peak: [0, 0], hill: [0, 0], tree: [0, 0] };
  for (const s of stamps) {
    const gx = Math.min(w - 1, Math.max(0, Math.round((s.x - plan.proj.margin) / plan.proj.scale))), gy = Math.min(h - 1, Math.max(0, Math.round((s.y - plan.proj.margin) / plan.proj.scale)));
    const kind = s.kind === "peak" ? "mtn" : s.kind;
    const near = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const i = Math.min(w - 1, Math.max(0, gx + dx!)) + Math.min(h - 1, Math.max(0, gy + dy!)) * w; return markStandsOn(kind, (data[i]! - world.seaLevel) / span, world.biomes[i]!); });
    tally[s.kind]![0]++;
    if (near) tally[s.kind]![1]++;
  }
  console.log(label, Object.entries(tally).map(([k, [n, ok]]) => `${k} ${ok}/${n} (${((100 * ok) / Math.max(1, n)).toFixed(1)}%)`).join("  "));
};
for (const seed of [42, 61, 47, 34]) count(`seed ${seed}`, generateWorld(defaultRecipe(seed)), 1);
for (const c of CLOSE) {
  const whole = generateWorld(defaultRecipe(c.seed)), window = lodWindowFor(c.cx, c.cy, LOD_BANDS[2]!.sizeUV);
  count(`close-up ${c.seed}`, generateRegionWorld(whole, { window, gridW: 320, gridH: 240, title: regionTitle(whole, window), detail: true }), 2.6);
}
