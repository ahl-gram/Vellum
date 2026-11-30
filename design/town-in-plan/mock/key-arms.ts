// Issue #1492 round, second pass: the key comparison redrawn so its two arms differ in the key's seat alone. Both seat the sea's name first and every other placement the same way (`keyRule: "sea-first"` in plan-plate.ts); one takes the clearest corner, the other is held at the bird's-eye's corner, bottom right. Draws both at all nine places in direction A, the antique, and writes what each covers beside the first pass's rule. Run from the tree: node out/1492/mock/key-arms.ts
import { writeFileSync } from "node:fs";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import type { World } from "../../../src/world/types.ts";
import { STYLES } from "../../../src/render/style.ts";
import { engravePlan } from "./plan-plate.ts";
import { covered } from "./key-cover.ts";
import { PLACES } from "./places.ts";
import { OUT_ROOT } from "./root.ts";

// Two witnesses from the key census (key-census-read.ts over measure/key-census-*.jsonl), where the clearest corner spares the most houses and numbers against bottom right: the best of seeds 1 to 40 and 42, and the best of the capitals of seeds 43 to 300.
const WITNESSES = [
  { seed: 21, index: 0, slug: "census-capital-gru", title: "Gru, the capital of seed 21", year: null },
  { seed: 271, index: 0, slug: "census-capital-luachipec", title: "Luachipec, the capital of seed 271", year: null },
];
const worlds = new Map<number, World>();
const rows: unknown[] = [];
for (const p of [...PLACES, ...WITNESSES]) {
  if (!worlds.has(p.seed)) worlds.set(p.seed, generateWorld(defaultRecipe(p.seed)));
  const w = worlds.get(p.seed)!;
  const year = p.year ?? w.title.year;
  const drawn = engravePlan(w, p.index, STYLES.antique, year, "a");
  const drawnBr = engravePlan(w, p.index, STYLES.antique, year, "a", { corner: "bottom-right" });
  const clear = engravePlan(w, p.index, STYLES.antique, year, "a", { keyRule: "sea-first" });
  const br = engravePlan(w, p.index, STYLES.antique, year, "a", { keyRule: "sea-first", corner: "bottom-right" });
  writeFileSync(`${OUT_ROOT}stills/plan-a-keyclear-${p.slug}-antique.svg`, clear.svg);
  writeFileSync(`${OUT_ROOT}stills/plan-a-keybr-${p.slug}-antique.svg`, br.svg);
  const same = JSON.stringify(clear.seaBox) === JSON.stringify(br.seaBox) && clear.seaNamed === br.seaNamed;
  rows.push({
    slug: p.slug,
    houses: drawn.geometry.town?.houses.length ?? 0,
    numerals: drawn.tags.length,
    firstPass: { corner: drawn.corner, ...covered(drawn), seaNamed: drawn.seaNamed, bottomRight: covered(drawnBr) },
    clearest: { corner: clear.corner, ...covered(clear), seaNamed: clear.seaNamed },
    bottomRight: { ...covered(br), seaNamed: br.seaNamed, seaDropped: br.seaDropped },
    seaAlikeInBothArms: same,
  });
}
writeFileSync(`${OUT_ROOT}measure/key-arms.json`, JSON.stringify(rows, null, 1));
for (const r of rows) console.log(JSON.stringify(r));
