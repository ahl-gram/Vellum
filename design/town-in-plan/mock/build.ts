// Issue #1492 round: draws every still, today's two plates beside the plan in both directions and both dresses, writes their sizes and the contact sheets' shot list. Run from the tree: node out/1492/mock/build.ts, then node out/1492/mock/sheets.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import type { World } from "../../../src/world/types.ts";
import { STYLES } from "../../../src/render/style.ts";
import { prospectPlate } from "../../../src/prospect/finished.ts";
import { birdseyePlate } from "../../../src/prospect/birdseye/plate.ts";
import { engravePlan, type Corner } from "./plan-plate.ts";
import { PLACES } from "./places.ts";
import { OUT_ROOT } from "./root.ts";

const STILLS = `${OUT_ROOT}stills/`;
mkdirSync(STILLS, { recursive: true });
const DRESSES = ["antique", "ink"] as const;
const worlds = new Map<number, World>();
const worldOf = (seed: number): World => {
  if (!worlds.has(seed)) worlds.set(seed, generateWorld(defaultRecipe(seed)));
  return worlds.get(seed)!;
};

type Row = { file: string; bytes: number; ms: number; houseBytes?: number; corner?: string | null; keyCrowd?: number; bottomRightCrowd?: number; seaNamed?: boolean; era?: string; houses?: number };
const rows: Row[] = [];
const write = (file: string, svg: string, ms: number, extra: Omit<Row, "file" | "bytes" | "ms"> = {}): void => {
  writeFileSync(STILLS + file, svg);
  rows.push({ file, bytes: Buffer.byteLength(svg, "utf8"), ms: Math.round(ms), ...extra });
};

for (const p of PLACES) {
  const w = worldOf(p.seed);
  const year = p.year ?? w.title.year;
  for (const dress of DRESSES) {
    const style = STYLES[dress];
    let t = performance.now();
    write(`rise-${p.slug}-${dress}.svg`, prospectPlate(w, p.index, style, year), performance.now() - t);
    t = performance.now();
    write(`bird-${p.slug}-${dress}.svg`, birdseyePlate(w, p.index, style, year), performance.now() - t);
    for (const d of ["a", "b"] as const) {
      t = performance.now();
      const plan = engravePlan(w, p.index, style, year, d);
      write(`plan-${d}-${p.slug}-${dress}.svg`, plan.svg, performance.now() - t, {
        houseBytes: plan.houseBytes,
        corner: plan.corner,
        keyCrowd: plan.keyCrowd,
        bottomRightCrowd: plan.bottomRightCrowd,
        seaNamed: plan.seaNamed,
        era: plan.era,
        houses: plan.geometry.town?.houses.length ?? 0,
      });
    }
  }
}

// The key comparison's two arms are drawn by key-arms.ts since the second pass, so they differ in the key's seat alone.

// The plan turned to the bird's-eye's own view, the menu's other answer to north up (mine).
for (const p of PLACES.filter((q) => q.slug === "capital-laukuwelua" || q.slug === "town-tau" || q.slug === "capital-grurgthohold")) {
  const w = worldOf(p.seed);
  const t = performance.now();
  const plan = engravePlan(w, p.index, STYLES.antique, p.year ?? w.title.year, "a", { turned: true });
  write(`plan-a-turned-${p.slug}-antique.svg`, plan.svg, performance.now() - t, { corner: plan.corner, keyCrowd: plan.keyCrowd, seaNamed: plan.seaNamed });
}

writeFileSync(`${OUT_ROOT}sizes.json`, JSON.stringify(rows, null, 1));
console.log(`${rows.length} plates written to ${STILLS}`);
