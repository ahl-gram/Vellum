// Issue #1492 round: the plan plate's weight over the census, both directions and both dresses, drawn as built: every settlement a world sheet holds of the seeds asked (`all`), or their capitals alone (`capitals`), at the world's own year; each row's bytes, its houses' bytes and so its weight with no house standing, where its key sits and what it covers, whether the sea is named, and whether its houses and key are the bird's-eye's. `capitals` also reads how far the bird's-eye thins its houses. Fails closed: a row that throws, or a plan whose houses or key differ from the bird's-eye's, exits 1 and writes nothing. Run from the tree: node out/1492/mock/census.ts <from> <to> <all|capitals> <label>
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { STYLES } from "../../../src/render/style.ts";
import { buildProspectInput, prospectKind } from "../../../src/prospect/input.ts";
import { engraveBirdseye } from "../../../src/prospect/birdseye/plate.ts";
import { plateSurroundings } from "../../../src/prospect/surroundings.ts";
import { engravePlan } from "./plan-plate.ts";
import { agreement } from "./facts.ts";
import { OUT_ROOT } from "./root.ts";

const [fromArg, toArg, scope, label] = process.argv.slice(2);
const seeds: number[] = [];
for (let s = Number(fromArg); s <= Number(toArg); s++) seeds.push(s);
if (label === "a") seeds.push(42);
const rows: string[] = [];
const failures: string[] = [];
const t0 = performance.now();
for (const seed of seeds) {
  const w = generateWorld(defaultRecipe(seed));
  const year = w.title.year;
  w.settlements.forEach((s, index) => {
    const kind = prospectKind(w, s, index);
    if (kind === "hamlet" || (scope === "capitals" && kind !== "capital")) return;
    try {
      const ag = agreement(w, index, year);
      if (!ag.same || !ag.key) failures.push(`seed ${seed} index ${index}: houses ${ag.same ? "agree" : "differ"}, key ${ag.key ? "agrees" : "differs"}`);
      const row: Record<string, unknown> = { seed, index, name: s.name, kind, harbor: s.harbor, houses: ag.houses, sea: w.names.sea !== null && s.harbor };
      for (const dress of ["antique", "ink"] as const)
        for (const d of ["a", "b"] as const) {
          const t = performance.now();
          const p = engravePlan(w, index, STYLES[dress], year, d);
          const bytes = Buffer.byteLength(p.svg, "utf8");
          row[`${d}-${dress}`] = { bytes, bare: bytes - p.houseBytes, ms: Math.round(performance.now() - t), corner: p.corner, crowd: p.keyCrowd, br: p.bottomRightCrowd, named: p.seaNamed, era: p.era };
        }
      if (scope === "capitals")
        for (const dress of ["antique", "ink"] as const) {
          const b = engraveBirdseye(w, buildProspectInput(w, index), STYLES[dress], year, { surroundings: plateSurroundings(w, index, year) });
          row[`bird-${dress}`] = { bytes: Buffer.byteLength(b.svg, "utf8"), share: b.share, houses: b.houses, standing: b.standing };
        }
      rows.push(JSON.stringify(row));
    } catch (err) {
      failures.push(`seed ${seed} index ${index}: ${err instanceof Error ? err.message : String(err)}`);
    }
  });
}
if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}
mkdirSync(`${OUT_ROOT}measure/`, { recursive: true });
const out = `${OUT_ROOT}measure/census-${label}.jsonl`;
writeFileSync(`${out}.part`, rows.join("\n") + "\n");
renameSync(`${out}.part`, out);
console.log(`${rows.length} places, seeds ${fromArg} to ${toArg}${label === "a" ? " and 42" : ""}, in ${Math.round((performance.now() - t0) / 1000)} s, to ${out}`);
