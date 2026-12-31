import { writeFileSync } from "node:fs";
import { renderMap } from "../../src/render/map-renderer.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { DRESSES } from "../1616-second/mock/dress.ts";
import { LOOKS } from "../1616-second/mock/looks.ts";
import { planSheet, sheetSvg, pictureFor } from "../1616-second/mock/sheet.ts";
const cases: Array<[number, string]> = [[16, "Loralelae"], [45, "Matlua"], [33, "Svo Reka"], [100, "Demargya"], [46, "Kro"], [46, "Steva"], [6, "Fenen"], [34, "Duugbalik"], [61, "Nairza"], [84, "Casso"], [97, "Cainean"], [46, "Brikditsa"]];
for (const [seed, n] of cases) {
  const w = generateWorld(defaultRecipe(seed));
  const has = (s: string): number => (s.match(new RegExp(`>(<tspan[^>]*>)?[^<]*${n}[^<]*<`, "gi")) ?? []).length;
  const row = ["home", "move"].map((panels) => has(sheetSvg(planSheet(w, LOOKS.deep, { dress: DRESSES.brush, key: "vellum", panels: panels as "home" }), "")));
  console.log(seed, n, "today bare", has(renderMap(w, { style: "antique" })), "today with key", has(renderMap(w, { style: "antique", legend: true })), "painted key home", row[0], "key moved", row[1]);
}
for (const seed of [32, 42, 52, 72, 81, 90, 98, 104, 115]) {
  const w = generateWorld(defaultRecipe(seed));
  const b = (s: string): string[] => [...s.slice(s.indexOf('id="layer-bestiary"')).matchAll(/<text[^>]*>([^<]+)<\/text>/g)].slice(0, 1).map((m) => m[1]!);
  console.log("beast", seed, b(renderMap(w, { style: "antique", beasts: true, arms: true })), b(sheetSvg(planSheet(w, LOOKS.deep, { dress: DRESSES.brush, key: "vellum" }), "")));
}
