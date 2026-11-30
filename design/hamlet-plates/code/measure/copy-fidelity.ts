// node out/1200-round/measure/copy-fidelity.ts   (from the designer tree's root; Issue #1200 design round, no source edited)
// The control drawn by the round's copied pipeline (../mock/engrave.ts and ../mock/picture.ts) with no direction hooked in must be today's engine byte for byte, so every difference a direction shows is the direction's. For each standing settlement of chart 42 and both plate dresses, compares the copy (its subject spelt as today's: stream, id and grain from the world index) with `prospectPlate` in src/prospect/finished.ts. Exits 1 on any difference.
import { prospectPlate } from "../../../src/prospect/finished.ts";
import { buildProspectInput } from "../../../src/prospect/input.ts";
import { plateSurroundings } from "../../../src/prospect/surroundings.ts";
import { STYLES } from "../../../src/render/style.ts";
import { engraveHamlet } from "../mock/engrave.ts";
import { worldOf } from "../mock/hamlet-site.ts";

const world = worldOf(42);
const year = world.title.year;
let same = 0;
const differ: string[] = [];
for (const [i, s] of world.settlements.entries()) {
  for (const dress of ["antique", "ink"] as const) {
    const style = STYLES[dress];
    const today = prospectPlate(world, i, style, year);
    const copy = engraveHamlet(buildProspectInput(world, i), style, year, plateSurroundings(world, i, year), {
      stream: String(i),
      id: String(i),
      grain: i * 7,
    }).svg;
    if (copy === today) same++;
    else differ.push(`${i} ${s.name} ${dress}: ${today.length} against ${copy.length} bytes`);
  }
}
console.log(`chart 42, ${world.settlements.length} settlements in 2 dresses: ${same} plates byte-identical to today's engine, ${differ.length} differ`);
if (differ.length > 0) {
  console.log(differ.join("\n"));
  process.exitCode = 1;
}
