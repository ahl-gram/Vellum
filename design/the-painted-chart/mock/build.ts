// Issue #1611 round. node out/1611/mock/build.ts : draws every chart and writes every sheet page. Then: node scripts/design/shoot.ts <OUT_ROOT>/shots.json --site /Users/ahl/CodeProjects/Vellum
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { prospectPlates } from "../../../src/atlas/compose.ts";
import { renderMap } from "../../../src/render/map-renderer.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionDetailLevel, regionTitle, type RegionSpec } from "../../../src/world/region.ts";
import type { World } from "../../../src/world/types.ts";
import { CLOSE } from "./closeups.ts";
import { jpegJs } from "./encoders.ts";
import { HAND } from "./hand-example.ts";
import { handDefs, STAMPS, withHand } from "./hand.ts";
import { LOOKS, type Look } from "./looks.ts";
import { OUT_ROOT } from "./out-root.ts";
import { fig, page, type Fig } from "./page.ts";
import { base64 } from "./png.ts";
import { autumn, winter } from "./seasons.ts";
import { paintPlan, planSheet, sheetSvg, type SheetPlan } from "./sheet.ts";
import type { Stamp } from "./stamps.ts";
import { vectorDefs, vectorGround } from "./vector.ts";
import { el, renderSvg } from "../../../src/render/svg.ts";

for (const d of ["charts", "sheets", "stills", "data"]) mkdirSync(join(OUT_ROOT, d), { recursive: true });
const chart = (name: string, svg: string): void => writeFileSync(join(OUT_ROOT, "charts", `${name}.svg`), svg);
/** The arm the round recommends and prices in arms.ts, so a still never shows better paint than a build would ship. */
const BAKE = { scale: 1.5, quality: 80 } as const;
const bake = (plan: SheetPlan, zoom = 1): string => `data:image/jpeg;base64,${base64(jpegJs(paintPlan(plan, BAKE.scale, { zoom }), BAKE.quality))}`;

const worlds = new Map<string, World>();
const worldOf = (seed: number, over: Parameters<typeof defaultRecipe>[1] = {}): World => {
  const key = `${seed}${JSON.stringify(over)}`;
  if (!worlds.has(key)) worlds.set(key, generateWorld(defaultRecipe(seed, over)));
  return worlds.get(key)!;
};
const painted = (name: string, world: World, look: Look, zoom = 1, dress = (p: SheetPlan): SheetPlan => p): void => {
  const plan = planSheet(world, look);
  chart(name, sheetSvg(dress(plan), bake(plan, zoom)));
};

for (const seed of [42, 61, 47, 34]) {
  for (const style of ["antique", "topographic"] as const) chart(`today-${seed}-${style}`, renderMap(worldOf(seed), { style, arms: true, beasts: true }));
  for (const look of seed === 42 ? (["bright", "deep", "limned"] as const) : (["bright", "deep"] as const)) painted(`${seed}-${look}`, worldOf(seed), LOOKS[look]);
}
const plan42 = planSheet(worldOf(42), LOOKS.bright);
let stamps: ReadonlyArray<Stamp> = [];
paintPlan(plan42, 1, { onStamps: (s) => { stamps = s; } });
for (const filters of [false, true]) {
  const p = { ...plan42, defs: [...plan42.defs, ...vectorDefs(plan42, filters)] };
  chart(filters ? "42-vector-filtered" : "42-storybook", sheetSvg(p, null, vectorGround(p, stamps, filters)));
}
chart("42-laid-plain-sheet", sheetSvg(plan42, null));
painted("42-autumn", worldOf(42), autumn(LOOKS.bright));
painted("42-winter", worldOf(42), winter(LOOKS.bright));
painted("42-hand", worldOf(42), LOOKS.bright, 1, (p) => withHand(p, HAND));
for (const band of ["tropical", "polar"] as const) painted(`42-${band}`, worldOf(42, { band }), LOOKS.bright);

for (const c of CLOSE) {
  const whole = worldOf(c.seed);
  const window = lodWindowFor(c.cx, c.cy, LOD_BANDS[2]!.sizeUV);
  const spec: RegionSpec = { window, gridW: 320, gridH: 240, title: regionTitle(whole, window), detail: true };
  const region = generateRegionWorld(whole, spec);
  chart(`today-${c.seed}-close`, renderMap(region, { style: "antique", regionRecipe: { window, worldGridW: whole.recipe.gridW, detail: regionDetailLevel(spec) } }));
  painted(`${c.seed}-close-${c.look}`, region, LOOKS[c.look], 2.6);
}
const plates = prospectPlates(worldOf(42), "antique", 1500);
chart("today-42-prospect", plates[0]!.svg);
chart("today-42-birdseye", plates[1]!.svg);
chart("stamps", renderSvg(el("svg", { xmlns: "http://www.w3.org/2000/svg", width: 1100, height: 500, viewBox: "0 0 1100 500" }, [el("defs", {}, handDefs()), ...Object.keys(STAMPS).map((id, i) => el("use", { href: `#hs-${id}`, transform: `translate(${110 + (i % 5) * 220} ${190 + Math.floor(i / 5) * 230}) scale(3)` }))])));

const W = 1000;
const pair = (figs: Fig[], w = W): string => `<div class="grid">${figs.map((f) => fig(f, w)).join("")}</div>`;
page("world-42", 2120, "The Isle of Rahai, Chart № 42", "One world, six dresses: every name, town, road, border and coast is the engine’s own in all of them. The two at the head are what ships today.", pair([
  { src: "today-42-antique", head: "antique", note: "the default dress, arms and beasts lit", control: true },
  { src: "today-42-topographic", head: "topographic", note: "the nearest kin among today’s four", control: true },
  { src: "42-bright", head: "A. The bright sea", note: "after the bright world reference: turquoise shallows, green and gold land, a wide rose worn into the water" },
  { src: "42-deep", head: "B. The deep sea", note: "after the dark world reference: slate water, a narrow glow at the shore, olive land, a dark frame" },
  { src: "42-limned", head: "C. The limner’s sea", note: "the designer’s own, not in the references: the same painter on vellum, so the sheet still sits in this house" },
  { src: "42-storybook", head: "D. The storybook", note: "the designer’s own: no paint at all, flat shapes only, which is as far as a sheet with no pixels goes without filters" },
]));
const others: Array<[number, string, string]> = [
  [61, "The Gilded Reaches of Mai, Chart № 61", "A temperate continent. Of the 21 temperate continents in seeds 1 to 120 it carries the largest single mass of mountain (sweep.ts)."],
  [47, "The Mongo Archipelago, Chart № 47", "A tropical archipelago. Of the 9 in seeds 1 to 120 it is the most wooded (sweep.ts), and it tests the shallows."],
  [34, "The Realm of Googdush, Chart № 34", "A polar continent, the only one in seeds 1 to 120 (sweep.ts): it tests snow, tundra and pale ground."],
];
for (const [seed, title, lede] of others) page(`world-${seed}`, 2120, title, lede, pair([
  { src: `today-${seed}-antique`, head: "antique", note: "the default dress", control: true },
  { src: `today-${seed}-topographic`, head: "topographic", note: "the nearest kin", control: true },
  { src: `${seed}-bright`, head: "A. The bright sea", note: "" }, { src: `${seed}-deep`, head: "B. The deep sea", note: "" },
]));
page("close-up", 2120, "The close-up", "Two quarter-width surveys chosen by sweep-closeups.ts for mountain, river and towns, each built by the engine’s own finer survey (generateRegionWorld, detail on). Left, what the Explorer’s Glass draws there today, in antique. Right, the same survey painted. The Glass refuses to redraw in any dress but antique, so a painted chart would show no such sheet until that gate is opened.", pair([
  { src: "today-34-close", head: "The Environs of Seishgan, Chart № 34", note: "the antique redraft", control: true },
  { src: "34-close-deep", head: "The same survey, the deep sea", note: "mountains, woods and rivers at 2.6 times the world sheet’s size: a value the designer picked" },
  { src: "today-61-close", head: "The Environs of Mam, Chart № 61", note: "the antique redraft", control: true },
  { src: "61-close-bright", head: "The same survey, the bright sea", note: "" },
]));
page("dress-choices", 2120, "Dress choices, and two of today’s own dials", "Above, the seasons: new colours on the same sheet, so the world does not change and the choice could ride in the link. Below, two of today’s own dials, climate set to tropical and to polar: those change the world, and still print Chart № 42.", pair([
  { src: "42-bright", head: "High summer", note: "the bright sea as drawn" }, { src: "42-autumn", head: "Autumn", note: "broadleaf woods turn, pines stay green" },
  { src: "42-winter", head: "Midwinter", note: "snow comes down the mountains and lies on the fields" }, { src: "42-limned", head: "The sea’s mood", note: "bright, deep or limned is a choice of the same kind" },
  { src: "42-tropical", head: "Chart № 42 with its climate set to tropical", note: "a dial the Broadside already has" }, { src: "42-polar", head: "Chart № 42 with its climate set to polar", note: "the same dial" },
]));
const sizes = [734, 435, 363, 120];
page("small", 2120, "At the sizes a chart is shown small", "The widths the site gives a chart in a 1440 pixel window: 734 on the Seed of the Day, 435 in the Gallery, 363 on the home page’s cards. The last, 120, is the designer’s own test of an icon.", ["today-42-antique", "42-bright", "42-deep", "42-limned", "42-storybook"].map((n) => `<div class="row"><b>${n.replace("today-42-", "Today: ").replace("42-", "")}</b>${sizes.map((s) => `<img src="../charts/${n}.svg" width="${s}" alt="">`).join("")}</div>`).join(""), ".row{display:flex;align-items:flex-end;gap:40px;margin-bottom:34px}.row b{width:180px;font:400 25px/1.2 'IM Fell English SC',serif;color:#fdf3d8}.row img{box-shadow:0 6px 20px #0008}");
page("stamps", 1180, "The hand’s case (concept)", "Ten stamps, each drawn by the designer for this round. Not ruled: neither the set nor any one of them.", `<div style="background:#a9b85a url(../charts/stamps.svg) no-repeat;width:1100px;height:500px;border-radius:4px"></div>`);
writeFileSync(join(OUT_ROOT, "sheets", "plate.html"), `<!doctype html><html lang="en"><meta charset="utf-8"><title>plate</title><link rel="icon" href="data:,"><style>body{margin:0;background:#1a120b}img{display:block;width:100vw}</style><img alt=""><script>document.querySelector("img").src="../charts/"+location.hash.slice(1)+".svg"</script></html>`);

const s = (name: string): string => join(OUT_ROOT, "stills", `${name}.png`);
const url = (n: string): string => `/out/1611/sheets/${n}.html`;
const WIDTH = "document.documentElement.scrollWidth";
const sheet = (n: string, width: number): object => ({ url: url(n), width, height: 1400, mobile: false, full: true, waitMs: 6000, probe: WIDTH, out: s(`sheet-${n}`) });
const full = (n: string, h = 1158): object => ({ url: `${url("plate")}#${n}`, width: 1500, height: h, mobile: false, waitMs: 3200, probe: WIDTH, out: s(n) });
const crop = (n: string, as: string, x: number, y: number, w = 620, h = 480): object => ({ url: `${url("plate")}#${n}`, width: 1500, height: 1158, mobile: false, waitMs: 3200, clip: { x, y, width: w, height: h, scale: 2 }, probe: WIDTH, out: s(as) });
const shots = [
  ...["world-42", "world-61", "world-47", "world-34", "close-up", "dress-choices", "small"].map((n) => sheet(n, 2200)), { ...sheet("stamps", 1260), height: 700 },
  ...["42-bright", "42-deep", "42-limned", "42-storybook", "42-vector-filtered", "61-bright", "61-deep", "47-bright", "47-deep", "34-bright", "34-deep", "34-close-deep", "61-close-bright", "42-autumn", "42-winter", "42-hand"].map((n) => full(n)),
  crop("42-bright", "crop-42-bright", 640, 380), crop("42-deep", "crop-42-deep", 640, 380), crop("42-limned", "crop-42-limned", 640, 380), crop("42-storybook", "crop-42-storybook", 640, 380), crop("42-vector-filtered", "crop-42-vector-filtered", 640, 380),
  crop("today-42-antique", "crop-42-today-antique", 640, 380), crop("61-bright", "crop-61-bright", 90, 330), crop("47-bright", "crop-47-bright", 780, 520), crop("34-bright", "crop-34-bright", 640, 520),
  crop("34-close-deep", "crop-34-close-deep", 840, 200), crop("61-close-bright", "crop-61-close-bright", 80, 100), crop("42-hand", "crop-42-hand", 440, 640),
];
writeFileSync(join(OUT_ROOT, "shots.json"), JSON.stringify(shots, null, 1));
console.log("charts and sheets written;", shots.length, "shots listed");
