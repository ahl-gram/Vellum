// Issue #1611 spike. The bench for looking: node out/1611/mock/try.ts 42:bright,61:deep [scale] writes one sheet to out/1611/bench/ in this tree.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import { LOOKS, type LookId } from "./looks.ts";
import { autumn, winter } from "./seasons.ts";
import { base64, encodePng } from "./png.ts";
import { paintPlan, planSheet, sheetSvg } from "./sheet.ts";

const [list = "42:bright", scale = "1"] = process.argv.slice(2);
const dir = join(dirname(fileURLToPath(import.meta.url)), "../bench");
mkdirSync(dir, { recursive: true });
const shots: unknown[] = [];
for (const item of list.split(",")) {
const [seed, look, cx, cy, z] = item.split(":") as [string, LookId & string, string?, string?, string?];
const whole = generateWorld(defaultRecipe(Number(seed)));
const win = cx ? lodWindowFor(Number(cx), Number(cy), LOD_BANDS[2]!.sizeUV) : null;
const world = win ? generateRegionWorld(whole, { window: win, gridW: 320, gridH: 240, title: regionTitle(whole, win), detail: true }) : whole;
const name = `${seed}-${look}${win ? "-close" : ""}`;
const plan = planSheet(world, (look.endsWith('+a') ? autumn(LOOKS[look.slice(0, -2) as LookId]) : look.endsWith('+w') ? winter(LOOKS[look.slice(0, -2) as LookId]) : LOOKS[look]));
const timings: Record<string, number> = {};
const raster = paintPlan(plan, Number(scale), { timings, zoom: win ? Number(z ?? 2.6) : 1 });
const t = performance.now();
const png = encodePng(raster.rgb, raster.w, raster.h, (b) => deflateSync(b));
console.log(world.title.title, raster.w, raster.h, Object.fromEntries(Object.entries(timings).map(([k, v]) => [k, Math.round(v)])), "png", png.length, Math.round(performance.now() - t));
writeFileSync(join(dir, `${name}.svg`), sheetSvg(plan, `data:image/png;base64,${base64(png)}`));
writeFileSync(join(dir, `${name}.html`), `<!doctype html><meta charset="utf-8"><title>bench</title><link rel="icon" href="data:,"><style>body{margin:0;background:#111}img{display:block}</style><img src="${name}.svg">`);
shots.push({ url: `/${name}.html`, width: 1500, height: 1158, mobile: false, out: join(dir, `${name}.png`) });
}
writeFileSync(join(dir, "shots.json"), JSON.stringify(shots));
