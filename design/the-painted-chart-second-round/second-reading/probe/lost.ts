import { writeFileSync } from "node:fs";
import { renderMap } from "../../src/render/map-renderer.ts";
import { generateWorld, defaultRecipe } from "../../src/world/generate.ts";
import { pictureFor, planSheet, sheetSvg } from "../1616-second/mock/sheet.ts";
import { LOOKS } from "../1616-second/mock/looks.ts";
import { shootAll } from "../../scripts/design/shoot.ts";
const D = `${process.cwd()}/lost`, O = "/Users/ahl/CodeProjects/Vellum/out/1616-second-plates/stills";
const shots = [] as any[];
for (const [seed, name] of [[16, "Loralelae"], [45, "Matlua"]] as const) {
  const w = generateWorld(defaultRecipe(seed)), t = renderMap(w, { style: "antique", legend: true }), p = planSheet(w, LOOKS.deep, { key: "vellum" });
  writeFileSync(`${D}/${seed}-today.svg`, t); writeFileSync(`${D}/${seed}-painted.svg`, sheetSvg(p, pictureFor(p)));
  const m = [...t.matchAll(/<text([^>]*)>(?:<tspan[^>]*>)?([^<]*)</g)].find((q) => q[2]!.toUpperCase().includes(name.toUpperCase()))!;
  const x = Number(/ x="([^"]*)"/.exec(m[1]!)![1]), y = Number(/ y="([^"]*)"/.exec(m[1]!)![1]);
  console.log(seed, m[2], x, y);
  for (const v of ["today", "painted"]) shots.push({ url: `/${seed}-${v}.svg`, width: 1500, height: 1158, mobile: false, waitMs: 900, clip: { x: Math.max(0, x - 160), y: Math.max(0, y - 90), width: 320, height: 180 }, out: `${D}/${seed}-${v}.png` });
}
await shootAll(shots, { site: D });
