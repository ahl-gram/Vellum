// Issue #1616, second sitting, E (item 8): how often a panel lies over a place, today's seats against panels that move off. node out/1616-second/sweeps/panels.ts 1 4 > panels-1.jsonl writes one line a sheet, so a range can be split; node out/1616-second/sweeps/panels.ts sum <file ...> counts them.
// A place is "hidden" when half or more of its redrawn mark's box lies under one panel, and "touched" when any of it does. The windows are every close-up, at each of the Glass's five depths, that a reader lands on by going to a town, a realm seat or a capital (quantizeCenter), each counted once; and the whole maps. The key is the painted one, on vellum.
import { readFileSync } from "node:fs";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor, quantizeCenter } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import type { World } from "../../../src/world/types.ts";
import type { Box } from "../../../src/render/geometry.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { seatsOf } from "../mock/names.ts";
import { covered, isGreat, seatPanels, type PanelWay } from "../mock/panels.ts";
import { contextOf } from "../mock/sheet.ts";

const PANELS = ["title", "scale", "key"] as const, WAYS = ["home", "move"] as const satisfies ReadonlyArray<PanelWay>;
type Under = readonly [name: string, kind: string, great: boolean, panel: string, share: number];
type Row = { readonly seed: number; readonly band: number; readonly at: string; readonly places: number; readonly home: ReadonlyArray<Under>; readonly move: ReadonlyArray<Under>; readonly moved: ReadonlyArray<string> };
function look(world: World, seed: number, band: number, at: string): Row {
  const ctx = contextOf(world, LOOKS.deep), m = ctx.proj.margin, seats = seatsOf(ctx, DRESSES.brush), inside = seats.filter((s) => s.x >= m && s.y >= m && s.x <= ctx.proj.widthPx - m && s.y <= ctx.proj.heightPx - m);
  const [home, move] = WAYS.map((way) => { const p = seatPanels(ctx, seats, "vellum", DRESSES.brush, way); return { title: p.title.rect, scale: p.scaleBox, key: p.key!.box } as Record<string, Box>; }) as unknown as [Record<string, Box>, Record<string, Box>];
  const under = (b: Record<string, Box>): Under[] => inside.flatMap((s) => PANELS.flatMap((q): Under[] => { const c = covered(s, b[q]!); return c > 0 ? [[s.name, s.kind, isGreat(s), q, +c.toFixed(3)]] : []; }));
  return { seed, band, at, places: inside.length, home: under(home), move: under(move), moved: PANELS.filter((q) => home[q]!.x !== move[q]!.x || home[q]!.y !== move[q]!.y) };
}
if (process.argv[2] === "sum") sum(process.argv.slice(3).flatMap((f) => readFileSync(f, "utf8").trim().split("\n").map((l) => JSON.parse(l) as Row)));
else {
  const [from, to] = process.argv.slice(2).map(Number) as [number, number];
  for (let seed = from; seed <= to; seed++) {
    const whole = generateWorld(defaultRecipe(seed)), great = new Set(whole.realms.seats);
    console.log(JSON.stringify(look(whole, seed, 0, "whole")));
    for (let band = 1; band < LOD_BANDS.length; band++) {
      const seen = new Set<string>(), size = LOD_BANDS[band]!.sizeUV;
      whole.settlements.forEach((s, i) => {
        if (s.kind !== "capital" && s.kind !== "town" && !great.has(i)) return;
        const q = quantizeCenter(s.x / (whole.elev.w - 1), s.y / (whole.elev.h - 1), size), win = lodWindowFor(q.cx, q.cy, size), key = JSON.stringify(win);
        if (seen.has(key)) return;
        seen.add(key);
        console.log(JSON.stringify(look(generateRegionWorld(whole, { window: win, gridW: LOD_BANDS[band]!.gridW, gridH: LOD_BANDS[band]!.gridH, title: regionTitle(whole, win), detail: true }), seed, band, `${q.cx} ${q.cy}`)));
      });
    }
  }
}
function sum(rows: ReadonlyArray<Row>): void {
  const pc = (n: number, of: number): string => `${n} of ${of} (${((100 * n) / of).toFixed(0)}%)`, hid = (u: ReadonlyArray<Under>): Under[] => u.filter((q) => q[4] >= 0.5), seeds = [...new Set(rows.map((r) => r.seed))].sort((a, b) => a - b);
  console.log(`charts ${seeds[0]} to ${seeds[seeds.length - 1]} (${seeds.length} charts), ${rows.length} sheets; a place is hidden when half or more of its redrawn mark's box lies under one panel, and touched when any of it does`);
  const say = (head: string, of: ReadonlyArray<Row>): void => {
    const count = (way: "home" | "move", great: boolean): number => of.filter((r) => hid(r[way]).some((u) => !great || u[2])).length, by = (great: boolean): string => PANELS.map((q) => `the ${q} ${of.flatMap((r) => hid(r.home)).filter((u) => u[3] === q && (!great || u[2])).length}`).join(", ");
    console.log(`${head}: ${of.length} sheets\n  today's seats: ${pc(count("home", false), of.length)} hide a place, ${pc(count("home", true), of.length)} a town or greater; places hidden by ${by(false)}; towns or greater by ${by(true)}; touched on ${pc(of.filter((r) => r.home.length).length, of.length)}\n  moved off: ${pc(count("move", false), of.length)} still hide a place, ${pc(count("move", true), of.length)} a town or greater; touched on ${pc(of.filter((r) => r.move.length).length, of.length)}; a panel moved on ${pc(of.filter((r) => r.moved.length).length, of.length)}: ${PANELS.map((q) => `the ${q} on ${of.filter((r) => r.moved.includes(q)).length}`).join(", ")}`);
  };
  for (let band = 0; band < LOD_BANDS.length; band++) say(band === 0 ? "whole maps" : `depth ${band}`, rows.filter((r) => r.band === band));
  say("all five depths", rows.filter((r) => r.band > 0));
  console.log(`still under a moved panel, any part: ${rows.flatMap((r) => r.move.map((u) => `chart ${r.seed} depth ${r.band} at ${r.at}: ${u[0]} (${u[1]}) ${(u[4] * 100).toFixed(0)}% under the ${u[3]}`)).join("; ") || "none"}`);
}
