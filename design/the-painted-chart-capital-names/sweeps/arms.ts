// Issue #1611: what each arm does to every other name on a sheet. node out/1611-capital-names/sweeps/arms.ts 1 120 : each chart laid out painted and in today's four styles, as it stands and under each arm. Writes data/arms-sweep.json; sweeps/report.ts turns it into words.
import { mkdirSync, writeFileSync } from "node:fs";
import type { SvgNode } from "../../../src/render/svg.ts";
import { ARMS, under, type ArmId } from "../mock/arms.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT } from "../mock/out-root.ts";
import { planSheet } from "../mock/sheet.ts";
import { layOut } from "../mock/today/map-renderer.ts";
import { every, paintedWords, todaysWords, type Word } from "../mock/words.ts";
import { worldOf } from "../mock/worlds.ts";
/** Every name a sheet prints, by its words whatever their case, with where it stands. */
export type Printed = { readonly t: string; readonly at: string };
const textOf = (n: SvgNode): string => n.children.map((c) => (typeof c === "string" ? c : textOf(c))).join("");
const printed = (nodes: ReadonlyArray<SvgNode>): Printed[] => nodes.flatMap(every).filter((n) => (n.tag === "text" && n.attrs["aria-hidden"] !== "true") || n.attrs["class"] === "fell-name").map((n) => n.tag === "text" ? { t: textOf(n).toUpperCase(), at: `${n.attrs["x"] ?? "arc"} ${n.attrs["y"] ?? ""} ${n.attrs["text-anchor"] ?? ""} ${n.attrs["transform"] ?? ""}` } : { t: String(n.attrs["data-name"]).toUpperCase(), at: String((n.children[0] as SvgNode).attrs["transform"]) });
const [from, to] = process.argv.slice(2).map(Number) as [number, number];
const rows: Array<{ seed: number; arm: ArmId; surface: string; names: Printed[]; words: Word[]; stayed: string[] }> = [];
for (let seed = from; seed <= to; seed++) for (const arm of ["as-ruled", "small", "sans", "ink", "size"] as const satisfies ReadonlyArray<ArmId>) under(arm, () => {
  const world = worldOf(seed), plan = planSheet(world, LOOKS.deep, { dress: DRESSES.brush, key: "vellum", panels: "move" });
  rows.push({ seed, arm, surface: "painted", names: printed(plan.over), words: paintedWords(plan), stayed: plan.stayed.map((n) => n.name) });
  for (const style of ["antique", "topographic", "ink", "nautical"] as const) { const { labelled: l } = layOut(world, { style, arms: true, beasts: true });
  rows.push({ seed, arm, surface: style, names: printed([l.settlements, l.featureLabels.node, ...(l.bestiary ? [l.bestiary] : []), ...(l.seaDecor ? [l.seaDecor] : [])]), words: todaysWords(world, l.settlements, l.featureLabels.node), stayed: [] }); }
});
mkdirSync(`${OUT}/data`, { recursive: true });
writeFileSync(`${OUT}/data/arms-sweep.json`, JSON.stringify(rows));
console.log(`${rows.length} sheets laid out, ${Object.keys(ARMS).length} arms known`);
