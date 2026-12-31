// Issue #1616, second sitting, D and G: each way of waiting, run from start to end as one piece of work, with the names by ruling 6's rule and the painterly marks on it as the pictures show. node out/1616-second/timing/sequence.ts ; writes data/times-sequence.json and .txt.
// Every run is a fresh process, so nothing is warm: five of each, the middle one kept, moment by moment. The survey, the paint and the press are the shipped code; the laying-out and the marks are this round's, written to be drawn from and not to be quick. Node and a browser's page agree on the shipped parts (data/times-node.txt, data/times-page.txt); the marks are packed by Node here, and what a page would take to pack them is not known.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { encodeJpeg } from "../../../src/render/paint/jpeg.ts";
import { layPlanes } from "../../../src/render/paint/planes.ts";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { seatStamps } from "../../../src/render/paint/seats.ts";
import { DEEPEST } from "../mock/charts-list.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT } from "../mock/out-root.ts";
import { FINENESS, paintWith, QUALITY } from "../mock/picture.ts";
import { extraOf, planSheet, sheetSvg } from "../mock/sheet.ts";
import { closeUp, ENVIRONS, worldOf } from "../mock/worlds.ts";
export const WHERE = { world: null, close: ENVIRONS["34-close"], deepest: DEEPEST } as const;
type Where = keyof typeof WHERE;
export type Moments = { lines: number; painted: number };
export type RoughMoments = { lines: number; rough: number; painted: number };
function run(where: Where, rough: boolean): Record<string, number> {
  const place = WHERE[where];
  /** A close-up is cut from a world the page already holds, so making that world is not counted. */
  if (place) worldOf(place.seed);
  const t0 = performance.now(), at = (): number => performance.now() - t0, out: Record<string, number> = {};
  const world = place ? closeUp(place).world : worldOf(42), zoom = place?.zoom ?? 1, look = LOOKS.deep;
  const plan = planSheet(world, look, { dress: DRESSES.brush, key: "vellum", zoom, panels: "move" });
  sheetSvg(plan, ""); out["lines"] = at();
  const reading = readSheet({ world, proj: plan.proj, coast: plan.coast, names: plan.names }), more = extraOf(plan);
  if (rough) { const seats = seatStamps(reading, layPlanes(reading, { scale: FINENESS, zoom })); encodeJpeg(paintWith(reading, look, { scale: 0.5, zoom }, { ...more, seats }), QUALITY); out["rough"] = at(); }
  encodeJpeg(paintWith(reading, look, { scale: FINENESS, zoom }, more), QUALITY); out["painted"] = at();
  return out;
}
const [where, way] = process.argv.slice(2) as [Where | undefined, string | undefined];
if (where) console.log(JSON.stringify(run(where, way === "rough")));
else {
  const mid = (a: number[]): number => Math.round([...a].sort((x, y) => x - y)[a.length >> 1]!), all: Record<string, Record<string, number>> = {}, told: string[] = [];
  for (const w of Object.keys(WHERE) as Where[]) for (const r of ["plain", "rough"] as const) {
    const runs = Array.from({ length: 5 }, () => JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), w, r], { encoding: "utf8" })) as Record<string, number>);
    all[`${w}-${r}`] = Object.fromEntries(Object.keys(runs[0]!).map((k) => [k, mid(runs.map((q) => q[k]!))]));
    told.push(`${w}, ${r === "rough" ? "a rough painting first" : "one painting"}: ${Object.keys(runs[0]!).map((k) => `${k} by ${all[`${w}-${r}`]![k]} ms (${runs.map((q) => Math.round(q[k]!)).sort((a, b) => a - b).join(", ")})`).join("; ")}`);
    console.log(told.at(-1));
  }
  writeFileSync(`${OUT}/data/times-sequence.json`, JSON.stringify(all, null, 1));
  writeFileSync(`${OUT}/data/times-sequence.txt`, `Node ${process.version}, on this Mac. Five fresh runs of each; the middle one, and all five in brackets.\n${told.join("\n")}\n`);
}
