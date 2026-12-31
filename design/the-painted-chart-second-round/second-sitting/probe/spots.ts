// Issue #1616, ruling 6: is a name that stays on a mark where today's own sheet prints it? node out/1616-second/probe/spots.ts > data/spots.txt
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOOKS } from "../mock/looks.ts";
import { DRESSES } from "../mock/dress.ts";
import { recordingOf, seatsOf, todaysSheet } from "../mock/names.ts";
import { contextOf, planSheet } from "../mock/sheet.ts";
import { polyBoxOverlapFraction } from "../../../src/render/geometry.ts";
type Row = { seed: number; name: string; on: number; off: number };
const ARMS = [["panels moved off", "vellum", "move"], ["key where it stands", "vellum", "home"], ["no key", null, "home"]] as const, rows = new Map<string, Row[]>(ARMS.map(([say]) => [say, []]));
for (let seed = 1; seed <= 120; seed++) {
  const w = generateWorld(defaultRecipe(seed));
  for (const [say, key, panels] of ARMS) {
    const ctx = contextOf(w, LOOKS.deep), seats = seatsOf(ctx, DRESSES.brush), was = todaysSheet({ ...ctx, labels: recordingOf() }, seats, key !== null), p = planSheet(w, LOOKS.deep, { key, panels });
    for (const n of p.waters) { const on = Math.max(0, ...p.seats.map((s) => polyBoxOverlapFraction(n.ink, s.box))), q = was.waters.find((x) => x.name === n.name); if (on > 0.005) rows.get(say)!.push({ seed, name: n.name, on: Math.round(on * 100), off: q ? Math.hypot(q.foot[0]!.x - n.foot[0]!.x, q.foot[0]!.y - n.foot[0]!.y) : -1 }); }
  }
}
for (const [say, v] of rows) { const say1 = (l: Row[]): string => l.map((r) => `chart ${r.seed} ${r.name} (${r.on} in 100 of the smaller on a mark${r.off > 0 ? `, ${r.off.toFixed(0)} units off` : ""})`).join("; ") || "none"; console.log(`${say}: ${v.length} rivers, lakes and woods on a mark, ${v.filter((r) => r.off === 0).length} of them exactly where today's sheet prints them; moved off a panel: ${say1(v.filter((r) => r.off > 0))}; not on today's sheet at all: ${say1(v.filter((r) => r.off < 0))}`); }
