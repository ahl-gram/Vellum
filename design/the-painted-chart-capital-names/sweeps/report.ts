// Issue #1611: the sweeps in words. node out/1611-capital-names/sweeps/report.ts : reads data/arms-sweep.json (sweeps/arms.ts) and data/near-control.json (sweeps/near.ts), writes data/counts.txt.
import { readFileSync, writeFileSync } from "node:fs";
import type { Word } from "../mock/words.ts";
import { OUT } from "../mock/out-root.ts";
import type { Printed } from "./arms.ts";
import type { Pair } from "./near.ts";
type Row = { seed: number; arm: string; surface: string; names: Printed[]; words: Word[]; stayed: string[] };
const rows = JSON.parse(readFileSync(`${OUT}/data/arms-sweep.json`, "utf8")) as Row[], pairs = JSON.parse(readFileSync(`${OUT}/data/near-control.json`, "utf8")) as Pair[], out: string[] = [];
const facts: Record<string, unknown> = {};
const seeds = [...new Set(rows.map((r) => r.seed))], say = (s: string): void => { out.push(s); };
say(`Charts ${Math.min(...seeds)} to ${Math.max(...seeds)}. Sizes are in sheet units, 1500 to a sheet's width; on a plain screen a sheet is 806 dots across, so 19 is 10.2 dots and 16.5 is 8.9.`);
const NEAR = { painted: pairs.find((p) => p.seed === 42 && p.kind === "capital" && p.surface === "painted")!.gap, today: pairs.find((p) => p.seed === 42 && p.kind === "capital" && p.surface === "today")!.gap };
for (const s of ["painted", "today"] as const) {
  const l = pairs.filter((p) => p.surface === s && p.kind === "capital"), near = l.filter((p) => p.gap <= NEAR[s] + 1e-6), n = (q: Pair[], f: (p: Pair) => boolean): number => q.filter(f).length;
  say(`\n${s === "painted" ? "PAINTED (as ruled)" : "TODAY (read off the antique; the other three set the same sizes)"}: ${l.length} charts print a capital and its realm's name; the other ${seeds.length - l.length} have one realm, which no sheet names.`);
  say(`  the realm's name larger than the capital's ${n(l, (p) => p.realm.fs > p.place.fs)}, the same size ${n(l, (p) => p.realm.fs === p.place.fs)}, smaller ${n(l, (p) => p.realm.fs < p.place.fs)}; so as large or larger on ${n(l, (p) => p.realm.fs >= p.place.fs)}; within a quarter of its size either way ${n(l, (p) => p.realm.fs < p.place.fs * 1.25 && p.place.fs < p.realm.fs * 1.25)}`);
  facts[s] = { both: l.length, one: seeds.length - l.length, larger: n(l, (p) => p.realm.fs > p.place.fs), same: n(l, (p) => p.realm.fs === p.place.fs), smaller: n(l, (p) => p.realm.fs < p.place.fs), near: near.length, nearLarger: n(near, (p) => p.realm.fs >= p.place.fs), nearSame: n(near, (p) => p.realm.fs === p.place.fs) };
  say(`  sizes: ${[...new Set(l.map((p) => p.realm.fs))].sort((a, b) => a - b).map((v) => `${v} on ${n(l, (p) => p.realm.fs === v)}`).join(", ")}; the capital's is ${l[0]!.place.fs} on every one`);
  say(`  near enough to be read together, which here means as near as chart 42's own pair (${NEAR[s].toFixed(1)} units, ${(NEAR[s] * 806 / 1500).toFixed(0)} dots) or nearer: ${near.length}; of those as large or larger ${n(near, (p) => p.realm.fs >= p.place.fs)}, the same size ${n(near, (p) => p.realm.fs === p.place.fs)}`);
  say(`  the same at other distances: ${[20, 30, 44, 60, 80, 110].map((d) => `within ${d}: ${n(l, (p) => p.gap <= d)}, as large or larger ${n(l, (p) => p.gap <= d && p.realm.fs >= p.place.fs)}, same size ${n(l, (p) => p.gap <= d && p.realm.fs === p.place.fs)}`).join("; ")}`);
  const same = near.filter((p) => p.realm.fs === p.place.fs || s === "today").sort((a, b) => a.gap - b.gap);
  say(`  ${s === "painted" ? "alike in size and nearest" : "nearest"}: ${same.slice(0, 8).map((p) => `chart ${p.seed} ${p.place.text} and ${p.realm.text}, ${p.gap.toFixed(1)}`).join("; ")}`);
}
const keyOf = (n: Printed): string => n.t, count = (l: Printed[]): Map<string, number> => { const m = new Map<string, number>(); for (const n of l) m.set(keyOf(n), (m.get(keyOf(n)) ?? 0) + 1); return m; };
for (const surface of ["painted", "antique", "topographic", "ink", "nautical"]) for (const arm of ["small", "sans", "ink", "size"]) {
  const lost: string[] = [], gained: string[] = [], moved: string[] = [], charts = new Set<number>(), sizes = { up: 0, down: 0, alike: 0 }; let all = 0;
  for (const seed of seeds) {
    const was = rows.find((r) => r.seed === seed && r.surface === surface && r.arm === "as-ruled")!, is = rows.find((r) => r.seed === seed && r.surface === surface && r.arm === arm)!, a = count(was.names), b = count(is.names); all += was.names.length;
    for (const [t, n] of a) if ((b.get(t) ?? 0) < n) lost.push(`chart ${seed} ${t}`);
    for (const [t, n] of b) if ((a.get(t) ?? 0) < n) gained.push(`chart ${seed} ${t}`);
    const own = new Set(was.words.map((w) => w.text.toUpperCase())), spots = new Set(was.names.map((n) => `${n.t} ${n.at}`));
    for (const n of is.names) if (!own.has(n.t) && !spots.has(`${n.t} ${n.at}`) && a.has(n.t)) { moved.push(`chart ${seed} ${n.t}`); charts.add(seed); }
    const c = is.words.find((w) => w.kind === "capital"), q = c && is.words.find((w) => w.kind === "realm" && w.realm === c.realm);
    if (c && q) q.fs >= c.fs * 1.25 ? sizes.up++ : c.fs >= q.fs * 1.25 ? sizes.down++ : sizes.alike++;
  }
  const shrunk = seeds.filter((seed) => { const f = (a: string): number | undefined => { const ws = rows.find((r) => r.seed === seed && r.surface === surface && r.arm === a)!.words, c = ws.find((w) => w.kind === "capital"); return ws.find((w) => w.kind === "realm" && w.realm === c?.realm)?.fs; }; const was = f("as-ruled"), is = f(arm); return was !== undefined && is !== undefined && is < was; }).length;
  facts[`${surface} ${arm}`] = { all, lost: lost.length, gained: gained.length, moved: moved.length, charts: charts.size, ...sizes, shrunk };
  say(`\n${surface}, ${arm}: of ${all} names printed, lost ${lost.length}${lost.length ? ` (${lost.join("; ")})` : ""}; gained ${gained.length}${gained.length ? ` (${gained.join("; ")})` : ""}; other names that stand somewhere else ${moved.length} on ${charts.size} charts${arm === "size" ? `; the realm's name at least a quarter larger on ${sizes.up}, the capital's at least a quarter larger on ${sizes.down}, neither on ${sizes.alike}; smaller than as ruled on ${shrunk}` : ""}`);
}
writeFileSync(`${OUT}/data/counts.json`, JSON.stringify(facts, null, 1));
writeFileSync(`${OUT}/data/counts.txt`, `${out.join("\n")}\n`);
console.log(out.join("\n"));
