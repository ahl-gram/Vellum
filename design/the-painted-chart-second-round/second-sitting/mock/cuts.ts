// Issue #1616, second sitting: parts of a sheet as a screen itself draws them, dot for dot, for the pages to show enlarged and unsmoothed. node out/1616-second/mock/cuts.ts : writes cuts/<id>.png and data/cuts.json, which says what each is.
import { mkdirSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { HEIGHT } from "../probe/shots.ts";
import { OUT, SITE } from "./out-root.ts";
/** A sheet is 806 page dots across in the Explorer at 1440 by 900, and twice that on a sharp screen. The Glass enlarges a sheet by at most the square root of two and an eighth more (BOUNDARIES and HYSTERESIS in src/world/lod.ts) before it draws the next one. */
export const PLAIN = 806, SHARP = 1612, MOST = Math.round(1612 * Math.SQRT2 * 1.12);
export type Cut = { readonly id: string; readonly chart: string; readonly across: number; readonly at: readonly [x: number, y: number]; readonly dots: readonly [w: number, h: number] };
const cuts: Cut[] = [];
const cut = (name: string, chart: string, across: number, at: readonly [number, number], dots: readonly [number, number]): void => { cuts.push({ id: `${chart}-${name}`, chart, across, at, dots }); };
for (const c of ["42-deep", "42-deep-pen", "42-deep-first"]) { cut("plain", c, PLAIN, [832, 657], [183, 105]); cut("sharp", c, SHARP, [832, 657], [366, 210]); }
for (const c of ["42-deepest", "42-deepest-pen", "42-deepest-first"]) { cut("plain", c, PLAIN, [128, 78], [179, 144]); cut("sharp", c, SHARP, [128, 78], [358, 288]); }
for (const c of ["84-antique", "84-antique-pictures", "84-antique-dots"]) cut("plain", c, PLAIN, [690, 650], [183, 96]);
const PRESS = ["", "-fine-1", "-fine-2", "-quality-70", "-quality-90", "-colour-full", "-colour-half"];
/** Where halving the colour moves the picture most (data/fineness.json): on the deep sea, and on the bright. */
for (const a of PRESS) { cut("press", `42-deep${a}`, MOST, [806, 488], [549, 366]); cut("press", `42-bright${a}`, MOST, [467, 667], [549, 366]); }
if (process.argv[1]?.endsWith("cuts.ts")) {
  mkdirSync(`${OUT}/cuts`, { recursive: true });
  const res = await shootAll(cuts.map((c) => ({ url: `/out/1616-second/probe/inline.html#/out/1616-second/charts/${c.chart}.svg,${c.across}`, width: c.across, height: Math.ceil((c.across * HEIGHT) / 1500), mobile: false, waitMs: 900, clip: { x: Math.round((c.at[0] * c.across) / 1500), y: Math.round((c.at[1] * c.across) / 1500), width: c.dots[0], height: c.dots[1] }, out: `${OUT}/cuts/${c.id}.png` })), { site: SITE });
  if (res.some((r) => r.http4xx.length || r.consoleErrors.length)) throw new Error("a cut failed");
  writeFileSync(`${OUT}/data/cuts.json`, JSON.stringify(Object.fromEntries(cuts.map((c) => [c.id, c]))));
  console.log(`${cuts.length} cuts, the largest sheet ${MOST} dots across`);
}
