// node out/1200-round/measure/sweep-hamlets.ts [seeds...]   (from the designer tree's root; Issue #1200 design round, no source edited)
// The census windows of the plan (the first six towns of each chart, band 3 round the town and one lattice step over, as `out/1200-dry-run/1200-flags.ts` chose them): every hamlet each close-up draws, with its lattice spot, its world cell, the water the close-up drew beside it and the water the main chart sets there, and what today's plate puts in front of it drawn with the close-up's water: the foreground treatment and epithet, the open-sea samples of its foreground band, and the treatment each of the round's two arms for an inland hamlet would give it (`bandFor` in ../mock/hamlet-site.ts).
// Writes one JSON row per appearance to the main checkout's out/1200-round/measure/hamlets.jsonl and a summary to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { lodWindowFor, quantizeCenter, LATTICE_DIVISIONS } from "../../../src/world/lod.ts";
import { createChainCache } from "../../../src/world/detail-chain.ts";
import { composeProspect } from "../../../src/prospect/compose.ts";
import { treatmentFor } from "../../../src/prospect/foreground.ts";
import { plateCaption } from "../../../src/prospect/caption.ts";
import { hamletInput, hamletsOn, ownBiome, regionOf, worldOf } from "../mock/hamlet-site.ts";

const OUT = "/Users/ahl/CodeProjects/Vellum/out/1200-round/measure";
const seeds = process.argv.slice(2).map(Number);
const SEEDS = seeds.length > 0 ? seeds : [42, 7, 2, 15, 23];
const SIZE = 0.125;
mkdirSync(OUT, { recursive: true });

const rows: string[] = [];
let appearances = 0;
const byWater = { sea: 0, river: 0, inland: 0 };
const inlandMainSea: string[] = [];
for (const seed of SEEDS) {
  const world = worldOf(seed);
  const { gridW, gridH } = world.recipe;
  const chainCache = createChainCache();
  for (let idx = 0; idx < Math.min(6, world.settlements.length); idx++) {
    const s = world.settlements[idx]!;
    const q = quantizeCenter(s.x / (gridW - 1), s.y / (gridH - 1), SIZE);
    const step = SIZE / LATTICE_DIVISIONS;
    for (const [arm, window] of [
      ["centred", lodWindowFor(q.cx, q.cy, SIZE)],
      ["one step over", lodWindowFor(q.cx + step, q.cy + step, SIZE)],
    ] as const) {
      const region = regionOf(world, window, chainCache);
      for (const h of hamletsOn(world, region)) {
        appearances++;
        const water = { sea: h.sea, river: h.river };
        byWater[h.sea ? "sea" : h.river ? "river" : "inland"]++;
        const today = hamletInput(world, h, water);
        const t = treatmentFor(today.input.foreground);
        const tFields = treatmentFor(hamletInput(world, h, water, "fields").input.foreground);
        const tLand = treatmentFor(hamletInput(world, h, water, "land").input.foreground);
        const epithet = plateCaption(today.input, composeProspect(today.input), "standing", world.title.year, world.names.sea).epithet;
        const oceanSamples = today.input.foreground.filter((b) => b === "ocean").length;
        const row = {
          seed,
          closeUp: region.title.title,
          town: s.name,
          arm,
          window,
          name: h.name,
          key: `hamlet:${h.ix},${h.iy}`,
          cell: [h.x, h.y],
          closeUpSea: h.sea,
          closeUpRiver: h.river,
          mainSea: h.mainSea,
          mainRiver: h.mainRiver,
          treatment: t,
          epithet,
          oceanSamples,
          samples: today.input.foreground.length,
          ownBiome: ownBiome(world, h),
          fieldsArm: tFields,
          landArm: tLand,
        };
        rows.push(JSON.stringify(row));
        if (!h.sea && h.mainSea)
          inlandMainSea.push(`chart ${seed} ${h.name} ${row.key} on ${row.closeUp} ${JSON.stringify(window)}: today ${t} "${epithet}", sea samples ${oceanSamples}/${row.samples}, own cell ${row.ownBiome}; fields arm ${tFields}, land arm ${tLand}`);
      }
    }
  }
}
writeFileSync(join(OUT, "hamlets.jsonl"), rows.join("\n") + "\n");
console.log(`charts ${SEEDS.join(", ")}: ${appearances} hamlet appearances on ${SEEDS.length * 12} band-3 close-ups; by the close-up's water: sea ${byWater.sea}, river ${byWater.river}, inland ${byWater.inland}`);
console.log(`drawn inland where the main chart sets the sea beside the cell: ${inlandMainSea.length}`);
console.log(inlandMainSea.join("\n"));
