// Issue #1492 round, second pass: over the census, what the key covers as a reader sees it (key-cover.ts) under the first pass's rule and under the redraw's two arms (key-arms.ts), how often two key numbers' haloed boxes meet under the first pass's seat (north-east only) and under the seats the redraw gives them, and how many houses stand under the Chart Table's label band. Direction A, the antique; the key and the numbers sit alike in every direction and dress. Fails closed. Run from the tree: node out/1492/mock/key-census.ts <from> <to> <all|capitals> <label>
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { STYLES } from "../../../src/render/style.ts";
import { prospectKind } from "../../../src/prospect/input.ts";
import { engraver } from "../../../src/prospect/dress/burin.ts";
import { engravePlan, seatTags, tagsClash } from "./plan-plate.ts";
import { covered, underBand } from "./key-cover.ts";
import { OUT_ROOT } from "./root.ts";

// The label band's top, in plate units from the plate's top, as the plate reader measured it on the built drawer (Issue #1492's plate read: 89.0 px down a 114.8 px tall plate image).
const BAND_TOP = 297.6;
const [fromArg, toArg, scope, label] = process.argv.slice(2);
const seeds: number[] = [];
for (let s = Number(fromArg); s <= Number(toArg); s++) seeds.push(s);
if (label === "a") seeds.push(42);
const rows: string[] = [];
const failures: string[] = [];
const e = engraver(STYLES.antique);
for (const seed of seeds) {
  const w = generateWorld(defaultRecipe(seed));
  const year = w.title.year;
  w.settlements.forEach((s, index) => {
    const kind = prospectKind(w, s, index);
    if (kind === "hamlet" || (scope === "capitals" && kind !== "capital")) return;
    try {
      const drawn = engravePlan(w, index, STYLES.antique, year, "a");
      const clear = engravePlan(w, index, STYLES.antique, year, "a", { keyRule: "sea-first" });
      const br = engravePlan(w, index, STYLES.antique, year, "a", { keyRule: "sea-first", corner: "bottom-right" });
      if (JSON.stringify(clear.seaBox) !== JSON.stringify(br.seaBox)) failures.push(`seed ${seed} index ${index}: the arms seat the sea's name apart`);
      rows.push(
        JSON.stringify({
          seed,
          index,
          name: s.name,
          kind,
          houses: drawn.geometry.town?.houses.length ?? 0,
          drawn: { corner: drawn.corner, ...covered(drawn), named: drawn.seaNamed },
          clear: { corner: clear.corner, ...covered(clear), named: clear.seaNamed },
          br: { ...covered(br), named: br.seaNamed },
          clashNorthEast: tagsClash(seatTags(e, drawn.key, "north-east")),
          clashSeated: tagsClash(drawn.tags),
          underBand: underBand(drawn, BAND_TOP),
        }),
      );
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
const out = `${OUT_ROOT}measure/key-census-${label}.jsonl`;
writeFileSync(`${out}.part`, rows.join("\n") + "\n");
renameSync(`${out}.part`, out);
console.log(`${rows.length} places to ${out}`);
