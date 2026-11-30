// Issue #1492 round: each still's plate drawn twice, each time from a freshly generated world with another place's plan drawn first, and compared byte for byte; exits 1 on any difference. Run from the tree: node out/1492/mock/determinism.ts
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { STYLES } from "../../../src/render/style.ts";
import { engravePlan } from "./plan-plate.ts";
import { PLACES } from "./places.ts";

let same = 0;
const differ: string[] = [];
for (const p of PLACES)
  for (const dress of ["antique", "ink"] as const)
    for (const d of ["a", "b"] as const)
      for (const turned of [false, true]) {
        const draw = (other: number): string => {
          const w = generateWorld(defaultRecipe(p.seed));
          engravePlan(w, other, STYLES[dress], w.title.year, d);
          return engravePlan(w, p.index, STYLES[dress], p.year ?? w.title.year, d, { turned }).svg;
        };
        const other = p.index === 0 ? 1 : 0;
        if (draw(other) === draw(p.index)) same++;
        else differ.push(`${p.slug} ${dress} ${d}${turned ? " turned" : ""}`);
      }
console.log(`${same} plates drawn alike twice; ${differ.length} differ${differ.length ? ": " + differ.join(", ") : ""}`);
if (differ.length > 0) process.exit(1);
