// Issue #1611: parts of a sheet as a plain screen draws them, dot for dot, for the pages to show enlarged and unsmoothed. node out/1611-capital-names/mock/cuts.ts [part of a name ...] : writes cuts/<id>.png and data/cuts.json, which says what each is.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { ARMS, type ArmId } from "./arms.ts";
import { HERE, OUT, SITE } from "./out-root.ts";
/** A sheet is 806 page dots across in the Explorer at 1440 by 900 on a plain screen, and twice that on a sharp one. */
export const PLAIN = 806, SHARP = 1612, HEIGHT = 1157.9310344827586;
export type Cut = { readonly id: string; readonly chart: string; readonly across: number; readonly at: readonly [x: number, y: number]; readonly dots: readonly [w: number, h: number] };
/** Where on its sheet each pair stands: the top left corner, in sheet units. */
export const PAIRS = { "42-deep": [588, 380], "42-bright": [588, 380], "42-limned": [588, 380], "59-deep": [468, 406], "29-deep": [789, 447], "42-today": [624, 408], "87-today": [318, 342] } as const satisfies Record<string, readonly [number, number]>;
export const WIDE = 274, TALL = 46;
const cuts: Cut[] = [];
const add = (chart: string, where: keyof typeof PAIRS, across = PLAIN): void => { const k = across / PLAIN; cuts.push({ id: `${chart}${across === PLAIN ? "" : "-sharp"}`, chart, across, at: PAIRS[where], dots: [WIDE * k, TALL * k] }); };
for (const arm of Object.keys(ARMS) as ArmId[]) {
  if (arm === "as-ruled" || arm === "size") cuts.push({ id: `29-deep-${arm}`, chart: `29-deep-${arm}`, across: PLAIN, at: PAIRS["29-deep"], dots: [WIDE, TALL] });
  for (const p of ["42-deep", "59-deep", "42-bright", "42-limned"] as const) add(`${p}-${arm}`, p);
  for (const s of ["antique", "topographic", "ink", "nautical"]) add(`42-${s}-${arm}`, "42-today");
  add(`87-antique-${arm}`, "87-today"); add(`42-deep-${arm}`, "42-deep", SHARP); add(`42-antique-${arm}`, "42-today", SHARP);
}
if (process.argv[1]?.endsWith("cuts.ts")) {
  const only = process.argv.slice(2), take = cuts.filter((c) => existsSync(`${OUT}/charts/${c.chart}.svg`) && (only.length === 0 || only.some((o) => c.id.includes(o))));
  mkdirSync(`${OUT}/cuts`, { recursive: true });
  for (let i = 0; i < take.length; i += 12) {
    const part = take.slice(i, i + 12), res = await shootAll(part.map((c) => ({ url: `/out/${HERE}/probe/inline.html#/out/${HERE}/charts/${c.chart}.svg,${c.across}`, width: c.across, height: Math.ceil((c.across * HEIGHT) / 1500), mobile: false, waitMs: 900, clip: { x: Math.round((c.at[0] * c.across) / 1500), y: Math.round((c.at[1] * c.across) / 1500), width: c.dots[0], height: c.dots[1] }, out: `${OUT}/cuts/${c.id}.png` })), { site: SITE });
    if (res.some((r) => r.http4xx.length || r.consoleErrors.length)) throw new Error("a cut failed");
  }
  const LIST = `${OUT}/data/cuts.json`, was = existsSync(LIST) ? JSON.parse(readFileSync(LIST, "utf8")) as Record<string, Cut> : {};
  writeFileSync(LIST, JSON.stringify({ ...was, ...Object.fromEntries(take.map((c) => [c.id, c])) }));
  console.log(`${take.length} cuts`);
}
