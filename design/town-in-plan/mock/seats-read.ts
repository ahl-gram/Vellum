// Issue #1492 round: reads the seats rows (seats.ts): sea names over land, and how much of the town the key covers at each frame. Run from the tree: node out/1492/mock/seats-read.ts
import { readFileSync, writeFileSync } from "node:fs";
import { OUT_ROOT } from "./root.ts";

type Row = { seed: number; index: number; name: string; kind: string; marks: number; named: boolean; overLand: number; covered: Record<string, number> };
const read = (f: string): Row[] => readFileSync(`${OUT_ROOT}measure/${f}`, "utf8").trim().split("\n").map((l) => JSON.parse(l) as Row);
const out: string[] = [];
const say = (s: string): void => {
  out.push(s);
  console.log(s);
};
for (const [label, rows] of [["seeds 1 to 40 and 42", [...read("seats-a1.jsonl"), ...read("seats-a.jsonl")]], ["capitals of seeds 43 to 300", read("seats-c.jsonl")]] as const) {
  const named = rows.filter((r) => r.named);
  say(`## ${label}: ${rows.length} places; sea named at ${named.length}, of which over land at ${named.filter((r) => r.overLand > 0).length}`);
  for (const country of ["1.2", "2.4", "3.6"]) {
    const withKey = rows.filter((r) => r.covered[country] !== undefined);
    const c = withKey.map((r) => r.covered[country]!);
    const none = c.filter((n) => n === 0).length;
    const few = c.filter((n) => n > 0 && n < 10).length;
    const some = c.filter((n) => n >= 10 && n < 50).length;
    const many = c.filter((n) => n >= 50).length;
    const kinds = ["capital", "seat", "town", "village"].map((k) => `${k} ${withKey.filter((r) => r.kind === k && r.covered[country]! >= 10).length}/${withKey.filter((r) => r.kind === k).length}`).join(", ");
    say(`country ${country} cells: of ${withKey.length} plates with a key, the key covers none of the town at ${none}, 1 to 9 marks at ${few}, 10 to 49 at ${some}, 50 or more at ${many}; 10 or more by kind: ${kinds}`);
  }
}
writeFileSync(`${OUT_ROOT}measure/seats-summary.txt`, out.join("\n") + "\n");
