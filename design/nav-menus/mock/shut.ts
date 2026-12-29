// Issue #1351 round: every room at rest with every menu shut, in every direction, at 1024 by 768 and 1280 by 800, scripts on, and at 1024 from the scripts-off twins.
// node out/1351/mock/shut.ts [direction ...]
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { shoot, type Batch } from "./camera.ts";
import { DIRECTIONS } from "./directions.ts";
import { MEASURE, SITES, STILLS } from "./paths.ts";
import { PROBE } from "./probe.ts";
import { ROOM_IDS, ROOMS, WIDTHS } from "./rooms.ts";

const only = process.argv.slice(2);
const asked = DIRECTIONS.filter((d) => only.length === 0 || only.includes(d.id));
const batches: Batch[] = asked.filter((d) => d.whole).flatMap((d) => [
  { name: `shut-${d.id}`, site: join(SITES, d.id), shots: WIDTHS.flatMap(([width, height]) => ROOM_IDS.map((r) => ({ url: ROOMS[r], width, height, mobile: false as const, out: join(STILLS, "shut", `${r}-${width}-${d.id}.png`), waitMs: 2600, probe: PROBE }))) },
  { name: `shut-off-${d.id}`, site: join(SITES, `${d.id}-off`), shots: ROOM_IDS.map((r) => ({ url: ROOMS[r], width: 1024, height: 768, mobile: false as const, out: join(STILLS, "scripts-off", `${r}-1024-${d.id}.png`), waitMs: 700, probe: PROBE })) },
]);
// The three leftover pairs are measured in two rooms, for the line's width, and not drawn whole.
for (const d of asked.filter((x) => !x.whole)) batches.push({ name: `shut-${d.id}`, site: join(SITES, d.id), shots: (["print", "ribbon"] as const).map((r) => ({ url: ROOMS[r], width: 1024, height: 768, mobile: false as const, out: join(MEASURE, "pairs", `${r}-1024-${d.id}.png`), waitMs: 2600, probe: PROBE })) });
const done = await shoot(batches);
for (const [name, rows] of done) writeFileSync(join(MEASURE, `${name}.json`), JSON.stringify(rows.map((r) => ({ out: r.out, url: r.url, ...(JSON.parse(r.probe!) as object) })), null, 1));
