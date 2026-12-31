import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { recordingOf, seatsOf, todaysSheet } from "../mock/names.ts";
import { covered, seatPanels } from "../mock/panels.ts";
import { contextOf } from "../mock/sheet.ts";
for (const [seed, cx, cy, name] of [[2, 0.3125, 0.4375, "Soskin"], [14, 0.5625, 0.75, "Len"], [16, 0.3125, 0.3125, "Gweiglade"], [20, 0.1875, 0.4375, "Naxa"]] as const) {
  const whole = generateWorld(defaultRecipe(seed)), win = lodWindowFor(cx, cy, LOD_BANDS[1]!.sizeUV), w = generateRegionWorld(whole, { window: win, gridW: LOD_BANDS[1]!.gridW, gridH: LOD_BANDS[1]!.gridH, title: regionTitle(whole, win), detail: true });
  const ctx = contextOf(w, LOOKS.deep), seats = seatsOf(ctx, DRESSES.brush), p = seatPanels(ctx, seats, "vellum", DRESSES.brush, "home"), today = todaysSheet({ ...ctx, labels: recordingOf() }, seats, true).panels.slice(0, 3), s = seats.find((q) => q.name === name)!;
  console.log(name, `chart ${seed}: under the painted panels ${Math.max(...[p.title.rect, p.scaleBox, p.key!.box].map((b) => covered(s, b))).toFixed(2)}, under today's ${Math.max(...today.map((b) => covered(s, b))).toFixed(2)}`);
}
