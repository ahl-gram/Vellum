// Issue #1616, item 1: is there one place with every kind of settlement in view? node out/1616/sweeps/kinds.ts 1 60 : a farmstead or a mill is drawn on the deepest close-up alone, so every deepest window holding two or more of the world's own places is counted, and the best of them built.
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor, quantizeCenter } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import type { World } from "../../../src/world/types.ts";

const [from, to] = process.argv.slice(2).map(Number) as [number, number];
const size = LOD_BANDS[5]!.sizeUV;
const kindsIn = (w: World): string[] => {
  const seats = new Set(w.realms.seats);
  return w.settlements.map((s, i) => (s.ruined ? "ruin" : s.kind === "capital" ? "capital" : seats.has(i) ? "seat" : s.kind));
};
const count = (l: string[]): Record<string, number> => l.reduce<Record<string, number>>((m, k) => ({ ...m, [k]: (m[k] ?? 0) + 1 }), {});
type Spot = { seed: number; cx: number; cy: number; parents: string[] };
const spots: Spot[] = [];
const worldKinds = new Set<string>();
for (let seed = from; seed <= to; seed++) {
  const w = generateWorld(defaultRecipe(seed));
  const kinds = kindsIn(w);
  kinds.forEach((k) => worldKinds.add(k));
  const seen = new Set<string>();
  const step = size / 8;
  for (const s of w.settlements) for (let dx = -4; dx <= 4; dx++) for (let dy = -4; dy <= 4; dy++) {
    const at = quantizeCenter(s.x / (w.elev.w - 1) + dx * step, s.y / (w.elev.h - 1) + dy * step, size);
    const win = lodWindowFor(at.cx, at.cy, size);
    const key = `${win.u0} ${win.v0}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const inside = kinds.filter((_, i) => { const p = w.settlements[i]!, u = p.x / (w.elev.w - 1), v = p.y / (w.elev.h - 1), m = size * 0.06; return u > win.u0 + m && u < win.u1 - m && v > win.v0 + m && v < win.v1 - m; });
    if (inside.length >= 2) spots.push({ seed, cx: at.cx, cy: at.cy, parents: inside });
  }
}
console.log(`seeds ${from} to ${to}: kinds on a world sheet: ${[...worldKinds].sort().join(", ")}`);
const best = new Map<string, Spot>();
for (const s of spots.sort((a, b) => new Set(b.parents).size - new Set(a.parents).size || b.parents.length - a.parents.length)) { const k = `${s.seed} ${[...s.parents].sort().join()}`; const n = [...best.keys()].filter((x) => x.startsWith(k)).length; if (n < 4) best.set(`${k} ${n}`, s); }
console.log(`${spots.length} deepest windows hold two or more of the world's own places`);
const rows = [...best.values()].slice(0, 90).map((s) => {
  const whole = generateWorld(defaultRecipe(s.seed)), window = lodWindowFor(s.cx, s.cy, size);
  const r = generateRegionWorld(whole, { window, gridW: 320, gridH: 240, title: regionTitle(whole, window), detail: true });
  const inFrame = kindsIn(r).filter((_, i) => { const p = r.settlements[i]!; return p.x > 6 && p.y > 8 && p.x < 313 && p.y < 233; });
  return { seed: s.seed, cx: s.cx, cy: s.cy, title: r.title.title, kinds: new Set(inFrame).size, count: count(inFrame) };
}).sort((a, b) => b.kinds - a.kinds || Object.values(b.count).reduce((x, y) => x + y, 0) - Object.values(a.count).reduce((x, y) => x + y, 0));
for (const r of rows.slice(0, 24)) console.log(JSON.stringify(r));
