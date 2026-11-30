// node out/1200-round/measure/town-strand.ts [seeds...]   (from the designer tree's root; Issue #1200 design round, no source edited)
// Whether today's main-chart places share the hamlet's strand case: every standing settlement of the main chart that is NOT a harbour, read through today's `buildProspectInput`, whose foreground band picks the strand while it holds open-sea samples. Prints each one and a tally by kind.
import { buildProspectInput } from "../../../src/prospect/input.ts";
import { treatmentFor } from "../../../src/prospect/foreground.ts";
import { worldOf } from "../mock/hamlet-site.ts";

const seeds = process.argv.slice(2).map(Number);
const SEEDS = seeds.length > 0 ? seeds : [42, 7, 2, 15, 23];
const tally = new Map<string, { inland: number; strandBySea: number }>();
const lines: string[] = [];
for (const seed of SEEDS) {
  const world = worldOf(seed);
  world.settlements.forEach((s, i) => {
    if (s.ruined || s.harbor) return;
    const p = buildProspectInput(world, i);
    const t = tally.get(p.kind) ?? { inland: 0, strandBySea: 0 };
    t.inland++;
    const sea = p.foreground.filter((b) => b === "ocean").length;
    if (treatmentFor(p.foreground) === "strand" && sea > 0) {
      t.strandBySea++;
      lines.push(`chart ${seed} ${i} ${p.name} (${p.kind}, river ${s.onRiver}): strand with ${sea}/${p.foreground.length} open-sea samples`);
    }
    tally.set(p.kind, t);
  });
}
console.log(`charts ${SEEDS.join(", ")}, standing main-chart places that are not harbours, dressed as the strand with open sea in their foreground band:`);
for (const [kind, t] of tally) console.log(`  ${kind}: ${t.strandBySea} of ${t.inland}`);
console.log(lines.join("\n"));
