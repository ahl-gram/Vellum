// Issue #1616, F: how many mountains, hills and trees the shipped painter finds room for on the close-ups of Toatauhe, chart 42, at each depth, when they grow in step with the towns and when they grow as round one drew them. node out/1616-second/probe/stamps.ts writes data/stamps.txt.
import { writeFileSync } from "node:fs";
import { OUT } from "../mock/out-root.ts";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { layPlanes } from "../../../src/render/paint/planes.ts";
import { seatStamps } from "../../../src/render/paint/seats.ts";
import { planSheet } from "../mock/sheet.ts";
import { LOOKS } from "../mock/looks.ts";
import { DRESSES } from "../mock/dress.ts";
import { landing } from "../mock/depths.ts";
import { closeUp } from "../mock/worlds.ts";
const lines: string[] = [];
for (const depth of [1, 2, 3, 4, 5]) for (const pace of ["step", "round-one"] as const) {
  const spot = landing(42, "Toatauhe", depth, pace), plan = planSheet(closeUp(spot).world, LOOKS.deep, { dress: DRESSES.brush, zoom: spot.zoom });
  const reading = readSheet({ world: plan.world, proj: plan.proj, coast: plan.coast, names: plan.names }), stamps = seatStamps(reading, layPlanes(reading, { scale: 1.5, zoom: plan.zoom }));
  const of = (kind: string): number => stamps.filter((q) => q.kind === kind).length;
  lines.push(`depth ${depth}, ${pace}: ${(plan.zoom ** 0.75).toFixed(2)} times as large as on the whole map; mountains ${of("peak")}, hills ${of("hill")}, trees ${of("tree")}`);
}
writeFileSync(`${OUT}/data/stamps.txt`, `${lines.join("\n")}\n`);
console.log(lines.join("\n"));
