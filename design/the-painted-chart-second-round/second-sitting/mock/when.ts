// Issue #1616, second sitting, D and G: when each thing is ready, in milliseconds, from runs of each whole sequence (timing/sequence.ts), and today's sheet from a browser's page (timing/in-page.ts).
import { readFileSync } from "node:fs";
import { OUT } from "./out-root.ts";
type Moments = { readonly lines: number; readonly painted: number; readonly rough: number; readonly afterRough: number };
const ran = JSON.parse(readFileSync(`${OUT}/data/times-sequence.json`, "utf8")) as Record<string, { lines: number; painted: number; rough?: number }>;
const of = (w: string): Moments => { const one = ran[`${w}-plain`]!, two = ran[`${w}-rough`]!; return { lines: one.lines, painted: one.painted, rough: two.rough!, afterRough: two.painted }; };
export const WHEN = { world: of("world"), close: of("close"), deepest: of("deepest") } as const;
const page = /^whole map, chart 42: survey (\d+) first.*?lines and names (\d+) first/m.exec(readFileSync(`${OUT}/data/times-page.txt`, "utf8"))!;
/** Today's antique, whole map: surveyed and drawn. */
export const TODAY = +page[1]! + +page[2]!;
