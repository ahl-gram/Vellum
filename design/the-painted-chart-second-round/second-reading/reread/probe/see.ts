// Draw chosen close-ups as today prints them and as painted with panels standing and moved, and cut each at a named spot.
import { mkdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { renderMap } from "../../../src/render/map-renderer.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { pictureFor, planSheet, sheetSvg } from "../mock/sheet.ts";
const D = "/private/tmp/claude-501/s/966721801775/scratchpad/rr/see", OUT = process.argv[2]!;
mkdirSync(D, { recursive: true }); mkdirSync(OUT, { recursive: true });
const cases: Array<[string, number, number, number, number, number, number]> = [["soskin", 2, 1, 0.3125, 0.4375, 0, 0], ["len", 14, 1, 0.5625, 0.75, 0, 0], ["gweiglade", 16, 1, 0.3125, 0.3125, 0, 0], ["naxa", 20, 1, 0.1875, 0.4375, 0, 0]];
const shots = [];
for (const [name, seed, band, cx, cy] of cases) {
  const whole = generateWorld(defaultRecipe(seed)), size = LOD_BANDS[band]!.sizeUV, win = lodWindowFor(cx, cy, size);
  const w = generateRegionWorld(whole, { window: win, gridW: LOD_BANDS[band]!.gridW, gridH: LOD_BANDS[band]!.gridH, title: regionTitle(whole, win), detail: true });
  writeFileSync(`${D}/${name}-today.svg`, renderMap(w, { style: "antique", legend: true }));
  for (const panels of ["home", "move"] as const) { const p = planSheet(w, LOOKS.deep, { dress: DRESSES.brush, key: "vellum", panels }); writeFileSync(`${D}/${name}-${panels}.svg`, sheetSvg(p, pictureFor(p))); }
  for (const k of ["today", "home", "move"]) shots.push({ url: `/${name}-${k}.svg`, width: 1500, height: 1158, mobile: false, waitMs: 400, out: `${D}/${name}-${k}.png` });
}
await shootAll(shots, { site: D });
const rows = JSON.parse(JSON.stringify(cases));
for (const [name, seed, band, cx, cy] of rows) {
  const r = execFileSync("grep", ["-h", `"seed":${seed},"band":${band},"at":"${cx} ${cy}"`, ...["1", "7", "13", "19"].map((n) => `${D}/../close-${n}.jsonl`)], { maxBuffer: 1 << 28 }).toString().split("\n")[0]!;
  const at = JSON.parse(r).today.names.find((n: any) => n.t === name.toUpperCase()).at;
  const crop = `300x140+${Math.round(at[0] - 150)}+${Math.round(at[1] - 80)}`;
  const args = ["today", "home", "move"].flatMap((k) => ["(", `${D}/${name}-${k}.png`, "-crop", crop, "+repage", "-resize", "200%", "-bordercolor", "#ff00ff", "-border", "4", ")"]);
  execFileSync("magick", [...args, "+append", `${OUT}/veiled-${name}-today-standing-moved.png`]);
}
