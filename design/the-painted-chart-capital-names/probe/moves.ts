// Issue #1611, after the independent read: where D puts each realm's name, and how near it then stands to its capital's. node out/1611-capital-names/probe/moves.ts : reads data/arms-sweep.json, measures every pair's letters in the browser the way sweeps/near.ts does, writes data/moves.json and data/moves.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { OUT, PX, SITE } from "../mock/out-root.ts";
import type { Word } from "../mock/words.ts";
type Row = { seed: number; arm: string; surface: string; words: Word[] };
type Box = { x: number; y: number; w: number; h: number };
const rows = (JSON.parse(readFileSync(`${OUT}/data/arms-sweep.json`, "utf8")) as Row[]).filter((r) => r.arm === "as-ruled" || r.arm === "size");
const SURFACES = ["painted", "antique", "topographic", "ink", "nautical"] as const, keyOf = (w: Word): string => JSON.stringify([w.face, w.fs, w.ls, w.weight, w.text]);
const list = [...new Map(rows.flatMap((r) => r.words).map((w) => [keyOf(w), w] as const)).entries()];
mkdirSync(PX, { recursive: true });
writeFileSync(`${PX}/moves-in.json`, JSON.stringify(list.map(([, w]) => w)));
writeFileSync(`${PX}/moves.html`, `<!doctype html><html lang="en"><meta charset="utf-8"><title>widths</title><link rel="icon" href="data:,"><body><script type="module">
const list=await (await fetch("moves-in.json")).json();const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");document.body.append(svg);const cx=document.createElement("canvas").getContext("2d");
window.sizes=JSON.stringify(list.map(w=>{const t=document.createElementNS("http://www.w3.org/2000/svg","text");for(const [k,v] of Object.entries({x:0,y:0,"font-family":w.face,"font-size":w.fs*10,"font-weight":w.weight,"letter-spacing":w.ls*10}))t.setAttribute(k,v);t.textContent=w.text;svg.append(t);const full=t.getComputedTextLength()/10;t.remove();cx.font=w.weight+" "+w.fs*10+"px "+w.face;return[full,cx.measureText(w.text).actualBoundingBoxAscent/10]}));
</script></body></html>`);
const [r] = await shootAll([{ url: `/${PX.slice(SITE.length + 1)}/moves.html`, width: 300, height: 200, mobile: false, waitMs: 4000, probe: "window.sizes", out: `${PX}/moves.png` }], { site: SITE });
if (r!.http4xx.length || r!.consoleErrors.length || !r!.probe) throw new Error(JSON.stringify(r));
const sizes = JSON.parse(String(r!.probe)) as Array<[number, number]>, size = new Map(list.map(([k], i) => [k, sizes[i]!] as const));
const boxOf = (w: Word): Box => { const [full, up] = size.get(keyOf(w))!; return { x: w.anchor === "start" ? w.x : w.anchor === "end" ? w.x - full : w.x - full / 2, y: w.y - up, w: full - w.ls, h: up }; };
const gap = (p: Box, q: Box): number => Math.hypot(Math.max(0, q.x - p.x - p.w, p.x - q.x - q.w), Math.max(0, q.y - p.y - p.h, p.y - q.y - q.h));
const med = (a: number[]): number => { const s = [...a].sort((x, y) => x - y); return s.length ? s.length % 2 ? s[s.length >> 1]! : (s[s.length / 2 - 1]! + s[s.length / 2]!) / 2 : NaN; };
const out: string[] = [], facts: Record<string, unknown> = {}, say = (s: string): void => { out.push(s); };
for (const surface of SURFACES) {
  const of = (seed: number, arm: string): Row => rows.find((q) => q.seed === seed && q.surface === surface && q.arm === arm)!, seeds = [...new Set(rows.map((q) => q.seed))];
  const moved = seeds.flatMap((seed) => of(seed, "as-ruled").words.filter((w) => w.kind === "realm").flatMap((w) => { const n = of(seed, "size").words.find((q) => q.kind === "realm" && q.realm === w.realm); if (!n) throw new Error(`${seed} ${w.text} is gone`); const by = Math.hypot(n.x - w.x, n.y - w.y); return by > 0.01 || n.anchor !== w.anchor ? [{ seed, realm: w.text, own: w.realm === of(seed, "as-ruled").words.find((q) => q.kind === "capital")?.realm, by: +by.toFixed(1), dx: +(n.x - w.x).toFixed(1), dy: +(n.y - w.y).toFixed(1) }] : []; }));
  const pairs = seeds.flatMap((seed) => { const at = (arm: string): { gap: number; c: number; r: number } | null => { const ws = of(seed, arm).words, c = ws.find((w) => w.kind === "capital"), q = c && ws.find((w) => w.kind === "realm" && w.realm === c.realm); return c && q ? { gap: gap(boxOf(c), boxOf(q)), c: c.fs, r: q.fs } : null; }; const was = at("as-ruled"), is = at("size"); return was && is ? [{ seed, was, is }] : []; });
  const near = pairs.find((p) => p.seed === 42)!.was.gap + 1e-6, before = pairs.filter((p) => p.was.gap <= near), after = pairs.filter((p) => p.is.gap <= near), made = after.filter((p) => p.was.gap > near), cured = before.filter((p) => p.is.gap > near), closer = pairs.filter((p) => p.is.gap < p.was.gap - 0.05), further = pairs.filter((p) => p.is.gap > p.was.gap + 0.05), show = (l: typeof pairs): string => l.map((p) => `${p.seed} (${p.was.gap.toFixed(1)} to ${p.is.gap.toFixed(1)}, realm ${p.is.r})`).join(", ") || "none";
  say(`${surface}: under D ${moved.length} realms' names stand somewhere else, on ${new Set(moved.map((m) => m.seed)).size} of ${seeds.length} charts; ${moved.filter((m) => m.own).length} of them the capital's own realm; ${moved.filter((m) => m.by > 16.5).length} by more than 16.5 units, median ${med(moved.map((m) => m.by)).toFixed(1)}, the most ${moved.length ? [...moved].sort((a, b) => b.by - a.by).slice(0, 3).map((m) => `${m.by} on chart ${m.seed} (${m.realm}, ${m.dx} across, ${m.dy} down)`).join("; ") : "none"}`);
  say(`  pairs ${pairs.length}; as near as chart 42's own pair now (${near.toFixed(1)}) or nearer: ${before.length} now, ${after.length} under D; near now and not under D ${cured.length}: ${show(cured)}; near under D and not now ${made.length}: ${show(made)}`);
  say(`  closer under D ${closer.length}, by a median of ${med(closer.map((p) => p.was.gap - p.is.gap)).toFixed(1)}, the most ${Math.max(...closer.map((p) => p.was.gap - p.is.gap)).toFixed(1)}; further apart ${further.length}; closer by more than half a unit ${pairs.filter((p) => p.is.gap < p.was.gap - 0.5).length}, of median ${med(pairs.filter((p) => p.is.gap < p.was.gap - 0.5).map((p) => p.was.gap - p.is.gap)).toFixed(1)}`);
  say(`  charts 29, 42, 59, 68, 87: ${pairs.filter((p) => [29, 42, 59, 68, 87].includes(p.seed)).map((p) => `${p.seed} ${p.was.gap.toFixed(1)} (realm ${p.was.r}) to ${p.is.gap.toFixed(1)} (realm ${p.is.r})`).join("; ")}`);
  say(`  nearest now: ${[...pairs].sort((a, b) => a.was.gap - b.was.gap).slice(0, 8).map((p) => `${p.seed} ${p.was.gap.toFixed(1)} realm ${p.was.r}`).join(", ")}; nearest under D: ${[...pairs].sort((a, b) => a.is.gap - b.is.gap).slice(0, 6).map((p) => `${p.seed} ${p.is.gap.toFixed(1)} realm ${p.is.r}`).join(", ")}`);
  facts[surface] = { moved, pairs };
}
writeFileSync(`${OUT}/data/moves.json`, JSON.stringify(facts)); writeFileSync(`${OUT}/data/moves.txt`, `${out.join("\n")}\n`);
console.log(out.join("\n"));
