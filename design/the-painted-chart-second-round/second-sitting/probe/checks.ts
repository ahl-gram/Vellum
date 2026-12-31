// Issue #1616. The checks on the round's own drawing code. node out/1616-second/probe/checks.ts : the picture written out again must be the shipped picture byte for byte when nothing is added, and the antique composer must be renderMap's own sheet when nothing is changed.
import { createHash } from "node:crypto";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { paint } from "../../../src/render/paint/paint.ts";
import { LOOKS } from "../mock/looks.ts";
import { paintWith } from "../mock/picture.ts";
import { planSheet } from "../mock/sheet.ts";
import { worldOf } from "../mock/worlds.ts";
const sum = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex").slice(0, 16);
for (const id of ["bright", "deep", "limned"] as const) {
  const plan = planSheet(worldOf(42), LOOKS[id]), reading = readSheet({ world: plan.world, proj: plan.proj, coast: plan.coast, names: plan.names }), view = { scale: 1.5, zoom: 1 };
  const a = sum(paint(reading, plan.look.paint, view).rgb), b = sum(paintWith(reading, plan.look, view, {}).rgb);
  console.log(`chart 42, ${id}: shipped ${a}, written out ${b}, ${a === b ? "the same" : "DIFFERENT"}`);
  if (a !== b) process.exitCode = 1;
}
const { antiqueSheet } = await import("../mock/antique.ts");
const { renderMap } = await import("../../../src/render/map-renderer.ts");
const { closeUp, ENVIRONS } = await import("../mock/worlds.ts");
const { DEEPEST } = await import("../mock/charts-list.ts");
const say = (id: string, own: string, engine: string): void => { const same = own === engine; let i = 0; while (!same && own[i] === engine[i]) i++; console.log(`antique, ${id}: ${same ? "renderMap's own sheet, byte for byte" : `DIFFERENT from character ${i}: ${own.slice(i - 60, i + 80)} | ${engine.slice(i - 60, i + 80)}`}`); if (!same) process.exitCode = 1; };
for (const seed of [42, 75, 84, 34, 61, 47]) say(`chart ${seed}`, antiqueSheet(worldOf(seed)).svg, renderMap(worldOf(seed), { style: "antique", arms: true, beasts: true }));
say("chart 42 with its key", antiqueSheet(worldOf(42), { legend: true }).svg, renderMap(worldOf(42), { style: "antique", arms: true, beasts: true, legend: true }));
for (const [id, place] of [["34-close", ENVIRONS["34-close"]], ["42-deepest", DEEPEST]] as const) { const { world, recipe } = closeUp(place); say(id, antiqueSheet(world, { recipe }).svg, renderMap(world, { style: "antique", arms: true, beasts: true, regionRecipe: recipe })); }
const { planted } = await import("../mock/lone-trees.ts");
const { layPlanes } = await import("../../../src/render/paint/planes.ts");
const { seatStamps } = await import("../../../src/render/paint/seats.ts");
for (const [id, w, zoom] of [["chart 42", worldOf(42), 1], ["chart 34", worldOf(34), 1], ["42-deepest", closeUp(DEEPEST).world, 3.6]] as const) {
  const plan = planSheet(w, LOOKS.deep, { zoom }), reading = readSheet({ world: plan.world, proj: plan.proj, coast: plan.coast, names: plan.names }), view = { scale: 1.5, zoom };
  const own = planted(reading, view, "paint-stamps"), theirs = seatStamps(reading, layPlanes(reading, view)).filter((s) => s.kind === "tree"), key = (t: { x: number; y: number }): string => `${t.x} ${t.y}`, set = new Set(theirs.map(key));
  const same = own.length === theirs.length && own.every((t) => set.has(key(t)));
  console.log(`trees, ${id}: ${own.length} here, ${theirs.length} by the shipped planter, ${same ? "the same places" : "DIFFERENT"}; ${own.filter((t) => t.lone).length} of them stand outside the woods`);
  if (!same) process.exitCode = 1;
}
