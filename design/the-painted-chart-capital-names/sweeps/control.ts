// Issue #1611: the capital's name beside its realm's, on charts as they stand. node out/1611-capital-names/sweeps/control.ts 1 120 : writes data/words-control.json, which probe/widths.html then measures in the chart's own face.
import { mkdirSync, writeFileSync } from "node:fs";
import { layOut } from "../../../src/render/map-renderer.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT } from "../mock/out-root.ts";
import { planSheet } from "../mock/sheet.ts";
import { paintedWords, todaysWords } from "../mock/words.ts";
import { worldOf } from "../mock/worlds.ts";
const [from, to] = process.argv.slice(2).map(Number) as [number, number];
const rows = [];
for (let seed = from; seed <= to; seed++) {
  const world = worldOf(seed), plan = planSheet(world, LOOKS.deep, { dress: DRESSES.brush, key: "vellum", panels: "move" });
  const { labelled } = layOut(world, { style: "antique" });
  rows.push({ seed, realms: world.names.realms.length, seats: world.realms.seats, ruined: world.realms.seats.map((s) => !!world.settlements[s]!.ruined), painted: paintedWords(plan), today: todaysWords(world, labelled.settlements, labelled.featureLabels.node) });
}
mkdirSync(`${OUT}/data`, { recursive: true });
writeFileSync(`${OUT}/data/words-control.json`, JSON.stringify(rows));
console.log(rows.length, "charts");
for (const surface of ["painted", "today"] as const) {
  const caps = rows.flatMap((r) => { const c = r[surface].find((w) => w.kind === "capital"), q = c && r[surface].find((w) => w.kind === "realm" && w.realm === c.realm); return [{ seed: r.seed, c, q }]; });
  console.log(surface, "capitals", caps.filter((x) => x.c).length, "with a realm's name", caps.filter((x) => x.q).length, "no realm name on", caps.filter((x) => !x.q).map((x) => x.seed).join(","));
  const by = new Map<string, number[]>(); for (const x of caps) if (x.q) { const key = `${x.q.fs}`; by.set(key, [...(by.get(key) ?? []), x.seed]); }
  for (const [k, v] of [...by].sort((a, b) => +a[0] - +b[0])) console.log(`  realm at ${k}: ${v.length} ${v.slice(0, 12).join(",")}`);
}
