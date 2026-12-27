import { readFileSync } from "node:fs";
const rows = readFileSync("/private/tmp/claude-501/s/983160137280/scratchpad/1611-defects-1-12.jsonl", "utf8").trim().split("\n").map((l) => JSON.parse(l));
for (const band of [0, 1, 2]) {
  const s = rows.filter((r) => r.band === band);
  const named = s.filter((r) => r.seaLand >= 0);
  const over = (t: number) => named.filter((r) => r.seaLand / r.seaCells >= t).length;
  const cap = s.filter((r) => r.spaced > r.cap);
  console.log({ band, sheets: s.length, seaNamed: named.length, land5pct: over(0.05), land10pct: over(0.1), land25pct: over(0.25), land50pct: over(0.5), capBites: cap.length, overTwice: cap.filter((r) => r.spaced > 2 * r.cap).length, seedsCapped: [...new Set(cap.map((r) => r.seed))].join(",") });
}
