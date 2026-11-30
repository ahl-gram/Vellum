// Issue #1492 round: one plate, to look at while the drawer is written.
import { writeFileSync } from "node:fs";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { STYLES } from "../../../src/render/style.ts";
import { engravePlan } from "./plan-plate.ts";
import { OUT_ROOT } from "./root.ts";
const [seed, index, dir, dress, yearArg] = process.argv.slice(2);
const w = generateWorld(defaultRecipe(Number(seed)));
const year = yearArg ? Number(yearArg) : w.title.year;
const t0 = performance.now();
const p = engravePlan(w, Number(index), STYLES[dress as "antique" | "ink"], year, dir as "a" | "b");
const ms = performance.now() - t0;
const out = `${OUT_ROOT}stills/try-${dir}-${seed}-${index}-${dress}.svg`;
writeFileSync(out, p.svg);
console.log({ out, kb: Math.round(p.svg.length / 1024), houseKb: Math.round(p.houseBytes / 1024), ms: Math.round(ms), era: p.era, corner: p.corner, crowd: p.keyCrowd, br: p.bottomRightCrowd, seaNamed: p.seaNamed, key: p.key.map((k) => k.label) });
