// Issue #1611: how near a capital's name stands to its realm's, in the letters' own boxes. node out/1611-capital-names/sweeps/near.ts : reads data/words-control.json, writes data/near-control.json.
import { readFileSync, writeFileSync } from "node:fs";
import { inkOf, type Inked } from "../mock/widths.ts";
import { OUT } from "../mock/out-root.ts";
import type { Word } from "../mock/words.ts";
type Row = { seed: number; realms: number; painted: Word[]; today: Word[] };
const rows = JSON.parse(readFileSync(`${OUT}/data/words-control.json`, "utf8")) as Row[];
const flat = rows.flatMap((r) => (["painted", "today"] as const).flatMap((s) => r[s].map((w) => ({ seed: r.seed, s, w }))));
const inked = await inkOf(flat.map((f) => f.w));
export type Pair = { seed: number; surface: string; kind: string; place: Inked; realm: Inked; dx: number; dy: number; gap: number };
const all = flat.map((f, i) => ({ ...f, w: inked[i]! })), pairs: Pair[] = [];
for (const a of all) if (a.w.kind !== "realm") { const q = all.find((b) => b.seed === a.seed && b.s === a.s && b.w.kind === "realm" && b.w.realm === a.w.realm); if (!q) continue; const p = a.w.box, r = q.w.box, dx = Math.max(0, r.x - p.x - p.w, p.x - r.x - r.w), dy = Math.max(0, r.y - p.y - p.h, p.y - r.y - r.h); pairs.push({ seed: a.seed, surface: a.s, kind: a.w.kind, place: a.w, realm: q.w, dx, dy, gap: Math.hypot(dx, dy) }); }
writeFileSync(`${OUT}/data/near-control.json`, JSON.stringify(pairs));
for (const s of ["painted", "today"]) for (const k of ["capital", "seat"]) {
  const l = pairs.filter((p) => p.surface === s && p.kind === k).sort((a, b) => a.gap - b.gap);
  console.log(s, k, l.length, "gap quartiles", [0, .1, .25, .5, .75, .9, 1].map((q) => l[Math.min(l.length - 1, Math.floor(q * l.length))]!.gap.toFixed(0)).join(" "));
  for (const t of [20, 30, 44, 60, 80, 110, 150]) console.log(`  within ${t}: ${l.filter((p) => p.gap <= t).length}; of those realm as large or larger ${l.filter((p) => p.gap <= t && p.realm.fs >= p.place.fs).length}, the very same size ${l.filter((p) => p.gap <= t && p.realm.fs === p.place.fs).length}`);
  console.log("  nearest:", l.slice(0, 14).map((p) => `${p.seed} ${p.place.text}/${p.realm.text} ${p.realm.fs} gap ${p.gap.toFixed(0)} dx${p.dx.toFixed(0)} dy${p.dy.toFixed(0)}`).join("; "));
}
