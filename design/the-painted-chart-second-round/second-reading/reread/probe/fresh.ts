import { readFileSync } from "node:fs";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { pictureFor, planSheet, sheetSvg } from "../mock/sheet.ts";
for (const [seed, panels, key] of [[46, "home", "46-home"], [46, "move", "46-move"], [42, "move", "42-move"], [34, "move", "34-move"], [119, "move", "119-move"]] as const) {
  const p = planSheet(generateWorld(defaultRecipe(seed)), LOOKS.deep, { dress: DRESSES.brush, key: "vellum", panels });
  const mine = sheetSvg(p, pictureFor(p)).replace(/href="data:[^"]*"/g, ""), theirs = readFileSync(`/Users/ahl/CodeProjects/Vellum/out/1616-second/charts/${key}.svg`, "utf8").replace(/href="data:[^"]*"/g, "");
  console.log(key, "fresh drawing equals the delivered one (picture bytes aside):", mine.trim() === theirs.trim(), mine.length, theirs.length);
}
