// Issue #1611: with nothing changed, my copy of the renderer is the engine's own, byte for byte, in all four dresses. node out/1611-capital-names/probe/same.ts
import { renderMap } from "../../../src/render/map-renderer.ts";
import { STYLES, type StyleName } from "../../../src/render/style.ts";
import { renderMap as mine } from "../mock/today/map-renderer.ts";
import { closeUp, worldOf } from "../mock/worlds.ts";
import { landing } from "../mock/depths.ts";
let n = 0;
for (const seed of [42, 59, 3, 84]) for (const style of Object.keys(STYLES) as StyleName[]) for (const legend of [false, true]) { const o = { style, legend, arms: true, beasts: true }; if (renderMap(worldOf(seed), o) !== mine(worldOf(seed), o)) throw new Error(`${seed} ${style} differs`); n++; }
const c = closeUp(landing(42, "Laukuwelua", 2)), o = { style: "antique" as const, legend: true, regionRecipe: c.recipe };
if (renderMap(c.world, o) !== mine(c.world, o)) throw new Error("close-up differs");
console.log(`${n} whole maps and 1 close-up: the same, byte for byte`);
