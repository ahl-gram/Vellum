// Issue #1351 round: the scripts-off twins (every script cut out of the page) held against the same pages with scripts truly disabled in the browser, room by room, on every figure this round quotes with scripts off.
// node out/1351/mock/off-check.ts > measure/off-check.txt
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { findBrowser } from "../../../src/cli/raster.ts";
import { cleanup, start } from "../../../e2e/harness.ts";
import { freePorts } from "../../../scripts/shared/free-port.ts";
import { MEASURE, SITES } from "./paths.ts";
import { PROBE } from "./probe.ts";
import { ROOM_IDS, ROOMS } from "./rooms.ts";

const id = process.argv[2] ?? "today";
const [PORT, DPORT] = await freePorts();
const { evaluate, send, sleep } = await start({ browser: findBrowser()!, SITE: join(SITES, id), OUT: join(MEASURE, "hands"), PORT, DPORT, PAGE: `http://127.0.0.1:${PORT}/faq/`, results: [], consoleErrors: [], http4xx: [], skippedGroups: [], skippedChecks: [] });
await send("Emulation.setDeviceMetricsOverride", { width: 1024, height: 768, deviceScaleFactor: 1, mobile: false });
await send("Emulation.setScriptExecutionDisabled", { value: true });
type Read = { navRight: number; gap: number | null; namesGap: number | null; corner: unknown; underCorner: unknown; headBox: unknown };
const twins = JSON.parse(readFileSync(join(MEASURE, `shut-off-${id}.json`), "utf8")) as (Read & { out: string })[];
let differ = 0;
for (const r of ROOM_IDS) {
  await send("Page.navigate", { url: "about:blank" });
  await sleep(100, "pace: the old page leaves");
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}${ROOMS[r]}` });
  await sleep(900, "pace: the page lays out");
  const real = JSON.parse((await evaluate(PROBE)) as string) as Read;
  const twin = twins.find((t) => t.out.includes(`/${r}-1024-`))!;
  const same = (["navRight", "gap", "corner", "underCorner", "headBox"] as const).filter((k) => JSON.stringify(real[k]) !== JSON.stringify(twin[k]));
  if (same.length > 0) differ++;
  console.log(`${same.length === 0 ? "same  " : "DIFFER"} ${r.padEnd(10)} gap ${real.namesGap}  under the corner ${JSON.stringify(real.underCorner)}${same.map((k) => `  ${k}: real ${JSON.stringify(real[k])}, twin ${JSON.stringify(twin[k])}`).join("")}`);
}
console.log(`${differ} of ${ROOM_IDS.length} rooms differ`);
cleanup();
