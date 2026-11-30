// Issue #1492 round: reads the census rows (census.ts) into the figures notes.md quotes, per population, direction and dress. Run from the tree: node out/1492/mock/census-read.ts
import { readFileSync, writeFileSync } from "node:fs";
import { OUT_ROOT } from "./root.ts";

type Cell = { bytes: number; bare: number; ms: number; corner: string | null; crowd: number; br: number; named: boolean; era: string };
type Row = { seed: number; index: number; name: string; kind: string; harbor: boolean; houses: number; sea: boolean } & Record<string, unknown>;
const read = (f: string): Row[] => readFileSync(`${OUT_ROOT}measure/${f}`, "utf8").trim().split("\n").map((l) => JSON.parse(l) as Row);
const first = [...read("census-a1.jsonl"), ...read("census-a.jsonl")];
const caps = read("census-c.jsonl");
const kb = (n: number): string => (n / 1024).toFixed(1);
const out: string[] = [];
const say = (s: string): void => {
  out.push(s);
  console.log(s);
};
for (const [label, rows] of [["seeds 1 to 40 and 42, every place", first], ["capitals of seeds 43 to 300", caps]] as const) {
  say(`## ${label}: ${rows.length} places`);
  for (const d of ["a", "b"])
    for (const dress of ["antique", "ink"]) {
      const cells = rows.map((r) => ({ r, c: r[`${d}-${dress}`] as Cell }));
      const heavy = cells.reduce((a, b) => (b.c.bytes > a.c.bytes ? b : a));
      const bare = cells.reduce((a, b) => (b.c.bare > a.c.bare ? b : a));
      const slow = cells.reduce((a, b) => (b.c.ms > a.c.ms ? b : a));
      const covered = cells.filter((x) => x.c.crowd > 0).length;
      const moved = cells.filter((x) => x.c.corner !== null && x.c.corner !== "bottom-right").length;
      const brCovered = cells.filter((x) => x.c.br > 0).length;
      const seaAsked = cells.filter((x) => x.r.sea);
      const named = seaAsked.filter((x) => x.c.named).length;
      const mean = cells.reduce((n, x) => n + x.c.bytes, 0) / cells.length;
      say(`${d.toUpperCase()} ${dress}: heaviest ${kb(heavy.c.bytes)} KB (seed ${heavy.r.seed} index ${heavy.r.index}, ${heavy.r.name}, ${heavy.r.kind}); mean ${kb(mean)} KB; heaviest with no house standing ${kb(bare.c.bare)} KB (seed ${bare.r.seed} index ${bare.r.index}, ${bare.r.name}); slowest ${slow.c.ms} ms (seed ${slow.r.seed} index ${slow.r.index}); key moved off the bird's-eye's corner at ${moved}; key over any of the plan's marks at ${covered} (at the bird's-eye's corner it would be ${brCovered}); sea named on water at ${named} of ${seaAsked.length} harbour places`);
    }
  if (label.startsWith("capitals")) {
    for (const dress of ["antique", "ink"]) {
      const thin = rows.filter((r) => (r[`bird-${dress}`] as { share: number }).share < 1);
      say(`bird's-eye ${dress}: thins its houses at ${thin.length} of ${rows.length} capitals (${thin.map((r) => `seed ${r.seed} share ${(r[`bird-${dress}`] as { share: number }).share}`).join(", ")})`);
    }
  }
}
const byKind = new Map<string, number[]>();
for (const r of first) for (const k of ["a-antique", "a-ink", "b-antique", "b-ink"]) {
  const list = byKind.get(`${r.kind} ${k}`) ?? [];
  list.push((r[k] as Cell).ms);
  byKind.set(`${r.kind} ${k}`, list);
}
for (const [k, list] of [...byKind].sort()) {
  const s = [...list].sort((a, b) => a - b);
  say(`time ${k}: median ${s[Math.floor(s.length / 2)]} ms, max ${s[s.length - 1]} ms over ${s.length}`);
}
writeFileSync(`${OUT_ROOT}measure/census-summary.txt`, out.join("\n") + "\n");
