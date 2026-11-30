// Issue #1492 round, second pass: reads the key census (key-census.ts) into the figures notes.md quotes. Run from the tree: node out/1492/mock/key-census-read.ts
import { readFileSync, writeFileSync } from "node:fs";
import { OUT_ROOT } from "./root.ts";

type Arm = { corner?: string | null; houses: number; numerals: number; named: boolean };
type Row = { seed: number; index: number; kind: string; houses: number; drawn: Arm; clear: Arm; br: Arm; clashNorthEast: number; clashSeated: number; underBand: number };
const read = (f: string): Row[] => readFileSync(`${OUT_ROOT}measure/${f}`, "utf8").trim().split("\n").map((l) => JSON.parse(l) as Row);
const out: string[] = [];
const say = (s: string): void => {
  out.push(s);
  console.log(s);
};
for (const [label, rows] of [["seeds 1 to 40 and 42", [...read("key-census-a1.jsonl"), ...read("key-census-a.jsonl")]], ["capitals of seeds 43 to 300", read("key-census-c.jsonl")]] as const) {
  const keyed = rows.filter((r) => r.drawn.corner !== null);
  say(`## ${label}: ${rows.length} places, ${keyed.length} with a key`);
  for (const [name, arm] of [["first pass (key first, by plan marks)", (r: Row) => r.drawn], ["redraw, clearest corner", (r: Row) => r.clear], ["redraw, bottom right", (r: Row) => r.br]] as const) {
    const a = keyed.map(arm);
    const h = a.filter((x) => x.houses > 0).length;
    const h10 = a.filter((x) => x.houses >= 10).length;
    const n = a.filter((x) => x.numerals > 0).length;
    const sum = a.reduce((s, x) => s + x.houses, 0);
    const named = a.filter((x) => x.named).length;
    say(`${name}: covers a house at ${h}, 10 or more at ${h10}, ${sum} houses in all; covers a key number at ${n}; the sea named at ${named}`);
  }
  const moved = keyed.filter((r) => r.clear.corner !== "bottom-right").length;
  const better = keyed.filter((r) => r.clear.houses + r.clear.numerals < r.br.houses + r.br.numerals).length;
  const worse = keyed.filter((r) => r.clear.houses + r.clear.numerals > r.br.houses + r.br.numerals).length;
  say(`redraw: the clearest corner is not bottom right at ${moved}; it covers fewer houses and numbers than bottom right at ${better}, more at ${worse}`);
  say(`key numbers meeting another's haloed box: at ${rows.filter((r) => r.clashNorthEast > 0).length} plates seated north-east alone (${rows.reduce((s, r) => s + r.clashNorthEast, 0)} pairs), at ${rows.filter((r) => r.clashSeated > 0).length} seated by the redraw's rule (${rows.reduce((s, r) => s + r.clashSeated, 0)} pairs)`);
  const band = rows.filter((r) => r.underBand > 0);
  say(`houses under the drawer's band (plate y past 297.6, the one-sheet drawer, the full width): at ${band.length} of ${rows.length} plates; at most ${Math.max(0, ...rows.map((r) => r.underBand))} houses, at most ${Math.max(0, ...rows.map((r) => (r.houses ? r.underBand / r.houses : 0))).toFixed(3)} of a plate's houses`);
}
writeFileSync(`${OUT_ROOT}measure/key-census-summary.txt`, out.join("\n") + "\n");
