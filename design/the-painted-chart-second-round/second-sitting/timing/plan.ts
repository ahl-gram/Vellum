// Issue #1616: what this round's own laying-out costs beside today's. node out/1616-second/timing/plan.ts ; writes data/times-plan.txt. My code, written to be drawn from and not to be quick.
import { writeFileSync } from "node:fs";
import { renderMap } from "../../../src/render/map-renderer.ts";
import { DRESSES } from "../mock/dress.ts"; import { LOOKS } from "../mock/looks.ts"; import { OUT } from "../mock/out-root.ts"; import { planSheet, sheetSvg } from "../mock/sheet.ts"; import { closeUp, ENVIRONS, worldOf } from "../mock/worlds.ts";
const run = (n: number, f: () => unknown): string => { const a: number[] = []; for (let i = 0; i < n; i++) { const t = performance.now(); f(); a.push(performance.now() - t); } return `${a[0]!.toFixed(0)} first, ${a.slice(1).sort((x, y) => x - y)[(n - 1) >> 1]!.toFixed(0)} after`; };
const cold = (d: "brush" | "pen"): number => { const t = performance.now(); planSheet(worldOf(42), LOOKS.deep, { dress: DRESSES[d], key: "vellum" }); return performance.now() - t; };
worldOf(42); const pen0 = cold("pen"), brush0 = cold("brush");
const out: string[] = [`whole map, chart 42, the very first time: inked ${pen0.toFixed(0)} ms (and the machine warming up), then painterly, every mark painted for the first time, ${brush0.toFixed(0)} ms`];
for (const [id, w, zoom] of [["whole map, chart 42", worldOf(42), 1], ["close-up, chart 34", closeUp(ENVIRONS["34-close"]).world, ENVIRONS["34-close"].zoom]] as const) for (const d of ["brush", "pen"] as const) {
  const plan = planSheet(w, LOOKS.deep, { dress: DRESSES[d], key: "vellum", zoom });
  out.push(`${id}, ${d}: names by ruling 6's rule and all lines ${run(7, () => planSheet(w, LOOKS.deep, { dress: DRESSES[d], key: "vellum", zoom }))} ms; the same with names as they fall ${run(7, () => planSheet(w, LOOKS.deep, { dress: DRESSES[d], key: "vellum", zoom, rule: "fall" }))} ms; written out with its marks (painted once and kept after) ${run(7, () => sheetSvg(plan, ""))} ms, ${(sheetSvg(plan, "").length / 1000).toFixed(0)} kB without its paint; today's whole sheet ${run(7, () => renderMap(w, { style: "antique", arms: true, beasts: true, legend: true }))} ms`);
}
writeFileSync(`${OUT}/data/times-plan.txt`, `${out.join("\n")}\n`); console.log(out.join("\n"));
