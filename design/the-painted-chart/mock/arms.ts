// Issue #1611 spike. node out/1611/mock/arms.ts : seed 42 drawn each way the paint can be made, written to out/1611/bench/arms/ with sizes and Node times.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { renderMap } from "../../../src/render/map-renderer.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { jpegJs, webpWasm } from "./encoders.ts";
import { LOOKS } from "./looks.ts";
import { base64 } from "./png.ts";
import { paintPlan, planSheet, sheetSvg } from "./sheet.ts";
import type { Stamp } from "./stamps.ts";
import { vectorDefs, vectorGround } from "./vector.ts";

const dir = join(dirname(fileURLToPath(import.meta.url)), "../bench/arms");
mkdirSync(dir, { recursive: true });
const world = generateWorld(defaultRecipe(42));
const rows: unknown[] = [];
const row = (name: string, svg: string, ms: number): void => {
  writeFileSync(join(dir, `${name}.svg`), svg);
  rows.push({ sheet: name, bytes: svg.length, gzipped: gzipSync(svg).length, nodeMs: Math.round(ms) });
};
const timed = <T>(run: () => T): [T, number] => { const t = performance.now(); const v = run(); return [v, performance.now() - t]; };
renderMap(world, { style: "antique" }); paintPlan(planSheet(world, LOOKS.bright), 1);

for (const style of ["antique", "topographic"] as const) row(`today-${style}`, ...timed(() => renderMap(world, { style, arms: true, beasts: true })));

let stamps: ReadonlyArray<Stamp> = [];
const [plan, planMs] = timed(() => planSheet(world, LOOKS.bright));
paintPlan(plan, 1, { onStamps: (s) => { stamps = s; } });
for (const filters of [false, true]) {
  const [svg, ms] = timed(() => { const p = { ...plan, defs: [...plan.defs, ...vectorDefs(plan, filters)] }; return sheetSvg(p, null, vectorGround(p, stamps, filters)); });
  row(filters ? "vector-filtered" : "vector-plain", svg, ms + planMs);
}
for (const [name, scale, q] of [["baked-webp-1x", 1, 80], ["baked-webp-1.5x", 1.5, 80], ["baked-webp-2x", 2, 80]] as const) {
  const t = performance.now();
  const uri = `data:image/webp;base64,${base64(await webpWasm(paintPlan(plan, scale), q))}`;
  row(name, sheetSvg(plan, uri), performance.now() - t + planMs);
}
for (const [name, scale, q] of [["baked-jpeg-1x", 1, 80], ["baked-jpeg-1.5x", 1.5, 80], ["baked-jpeg-2x", 2, 80]] as const) {
  const t = performance.now();
  const uri = `data:image/jpeg;base64,${base64(jpegJs(paintPlan(plan, scale), q))}`;
  row(name, sheetSvg(plan, uri), performance.now() - t + planMs);
}
row("laid-plain-sheet", ...timed(() => sheetSvg(planSheet(world, LOOKS.bright), null)));
console.log("stamps", stamps.length, "of which trees", stamps.filter((s) => s.kind === "tree").length, "peaks", stamps.filter((s) => s.kind === "peak").length);
console.table(rows);
const page = (n: string): string => `<!doctype html><meta charset="utf-8"><title>${n}</title><link rel="icon" href="data:,"><style>body{margin:0;background:#111}img{display:block}</style><img src="${n}.svg">`;
const names = ["vector-plain", "vector-filtered", "baked-jpeg-1.5x"];
for (const n of names) writeFileSync(join(dir, `${n}.html`), page(n));
writeFileSync(join(dir, "shots.json"), JSON.stringify(names.map((n) => ({ url: `/${n}.html`, width: 1500, height: 1158, mobile: false, out: join(dir, `${n}.png`) }))));
