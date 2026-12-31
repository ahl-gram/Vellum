// Issue #1616: which names today's antique has on round one's sheet of chart 42 and not on this round's, and how each reads. node out/1616/probe/today-names.ts, after probe/measure.ts worlds. Writes data/today-names.txt.
import { readFileSync, writeFileSync } from "node:fs";
import { OUT, ROUND_ONE } from "../mock/out-root.ts";
import { onMap, readLetters, under, type Read } from "./read.ts";
import { shootLetters } from "./shots.ts";

const id = "r1-today-42-antique", geo = await shootLetters([{ id, url: `${ROUND_ONE}/today-42-antique.svg` }], [1500]);
const theirs = readLetters(id, geo[id], 1500).filter(onMap);
const ours = (JSON.parse(readFileSync(`${OUT}/data/letters-worlds.json`, "utf8")) as Record<string, { rows: Array<{ mask: Read[] }> }>)["42-antique"]!.rows[0]!.mask.filter(onMap);
const less = (a: Read[], b: Read[]): string => a.filter((n) => !b.some((m) => m.t === n.t)).map((n) => `${n.t}, ${n.edge} to 1, in ${n.layer}`).join("; ") || "none";
const line = `Chart 42, today's antique at full size.\nround one's sheet: ${under(theirs).length} of ${theirs.length} names under 4.5; this round's: ${under(ours).length} of ${ours.length}\nonly on round one's: ${less(theirs, ours)}\nonly on this round's: ${less(ours, theirs)}\n`;
writeFileSync(`${OUT}/data/today-names.txt`, line);
console.log(line);
