import { readFileSync } from "node:fs";
import { renderMap } from "../../src/render/map-renderer.ts";
import { closeUp, ENVIRONS, worldOf } from "../1616-second/mock/worlds.ts";
import { landing } from "../1616-second/mock/depths.ts";
const S = "/Users/ahl/CodeProjects/Vellum/out/1616-second/charts";
const cases = [["34-close-antique", ENVIRONS["34-close"]], ["42-deepest-antique", { seed: 42, cx: 0.53515625, cy: 0.6875, band: 5, zoom: 1 }], ["depth-5-antique", landing(42, "Toatauhe", 5)], ...[1, 3, 5].map((d) => [`84-depth-${d}-antique`, landing(84, "Leal", d)] as const)] as const;
for (const [id, p] of cases) { const { world, recipe } = closeUp(p); const own = readFileSync(`${S}/${id}.svg`, "utf8"); console.log(id, own === renderMap(world, { style: "antique", arms: true, beasts: true, regionRecipe: recipe }) ? "identical to renderMap" : "DIFFERS", "title:", world.title.title); }
console.log("depth1 step title", closeUp(landing(42, "Toatauhe", 1)).world.title.title);
