// Issue #1616, items 1 and 7: what each rule for names against marks costs, on the layout alone. node out/1616/sweeps/names.ts 1 120
import { polyBoxOverlapFraction } from "../../../src/render/geometry.ts";
import { namedForestBlob } from "../../../src/render/named-forest.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOOKS } from "../mock/looks.ts";
import { corners, type Rule } from "../mock/names.ts";
import { planSheet } from "../mock/sheet.ts";
import { closeUp, ENVIRONS } from "../mock/worlds.ts";
import type { World } from "../../../src/world/types.ts";
import { renderMap } from "../../../src/render/map-renderer.ts";

const [from, to] = process.argv.slice(2).map(Number) as [number, number];
const RULES: ReadonlyArray<Rule> = ["fall", "keep", "seek"];
type Row = { places: number; placesSet: number; waters: number; watersSet: number; on: number; worst: number; lost: string[]; grazed: string[] };
function read(world: World, rule: Rule): Row {
  const plan = planSheet(world, LOOKS.bright, { rule, beasts: false, arms: false });
  const wanted = [...world.names.rivers.values(), ...world.names.lakes.map((l) => l.name), ...(namedForestBlob(world) ? [world.names.forest!] : [])];
  const on = [...plan.placed.map((p) => ({ name: p.seat.name, ink: corners(p.box), own: p.seat.i })), ...plan.waters.map((w) => ({ name: w.name, ink: w.ink, own: -1 }))]
    .map((n) => ({ name: n.name, f: Math.max(0, ...plan.seats.filter((s) => s.i !== n.own).map((s) => polyBoxOverlapFraction(n.ink, s.box))) })).filter((n) => n.f > 0.005);
  return { places: world.settlements.length, placesSet: plan.placed.length, waters: wanted.length, watersSet: plan.waters.length, on: on.length, worst: Math.max(0, ...on.map((o) => o.f)), lost: [...wanted.filter((n) => !plan.waters.some((w) => w.name === n)), ...world.settlements.filter((_, i) => !plan.placed.some((p) => p.seat.i === i)).map((s) => s.name)], grazed: on.map((o) => `${o.name} ${(o.f * 100).toFixed(0)}%`) };
}
const line = (id: string, r: Row): string => `  ${id.padEnd(5)} places named ${r.placesSet} of ${r.places}; waters and woods named ${r.watersSet} of ${r.waters}; names on another place's mark ${r.on}${r.on ? `, the worst by ${(r.worst * 100).toFixed(0)}% of the smaller shape` : ""}`;
const today = { places: 0, placesSet: 0, waters: 0, watersSet: 0 };
/** Today's antique sheet, as the site draws it: which of the same names it prints. */
function control(world: World): { places: number; placesSet: number; waters: number; watersSet: number } {
  const said = new Set([...renderMap(world, { style: "antique" }).matchAll(/<text[^>]*>(?:<tspan[^>]*>)?([^<]*)</g)].map((m) => m[1]!.replaceAll("&#39;", "'").replaceAll("&apos;", "'").replaceAll("&amp;", "&").toUpperCase()));
  const wanted = [...world.names.rivers.values(), ...world.names.lakes.map((l) => l.name), ...(namedForestBlob(world) ? [world.names.forest!] : [])];
  return { places: world.settlements.length, placesSet: world.settlements.filter((s) => said.has(s.name.toUpperCase())).length, waters: wanted.length, watersSet: wanted.filter((n) => said.has(n.toUpperCase())).length };
}
const sum: Record<Rule, Row & { charts: number; charts2: number }> = Object.fromEntries(RULES.map((r) => [r, { places: 0, placesSet: 0, waters: 0, watersSet: 0, on: 0, worst: 0, lost: [], grazed: [], charts: 0, charts2: 0 }])) as never;
const detail = new Set([42, 61, 47, 34]);
for (let seed = from; seed <= to; seed++) {
  const w = generateWorld(defaultRecipe(seed));
  const rows = RULES.map((r) => [r, read(w, r)] as const);
  for (const [r, x] of rows) { const s = sum[r]; s.places += x.places; s.placesSet += x.placesSet; s.waters += x.waters; s.watersSet += x.watersSet; s.on += x.on; s.worst = Math.max(s.worst, x.worst); if (x.on) { s.charts++; if (r === "seek") s.grazed.push(`chart ${seed}: ${x.grazed.join(", ")}`); } if (x.watersSet < rows[0]![1].watersSet || x.placesSet < rows[0]![1].placesSet) s.charts2++; }
  const c = control(w);
  for (const q of ["places", "placesSet", "waters", "watersSet"] as const) today[q] += c[q];
  if (detail.has(seed)) { console.log(`chart ${seed}\n  today's antique: places named ${c.placesSet} of ${c.places}; waters and woods named ${c.watersSet} of ${c.waters}`); for (const [r, x] of rows) console.log(`${line(r, x)}\n        not named: ${x.lost.join(", ") || "none"}\n        on a mark: ${x.grazed.join(", ") || "none"}`); }
}
for (const [id, place] of Object.entries(ENVIRONS)) { const { world } = closeUp(place); console.log(`close-up ${id}, ${world.title.title}`); for (const r of RULES) { const x = read(world, r); console.log(`${line(r, x)}\n        not named: ${x.lost.join(", ") || "none"}\n        on a mark: ${x.grazed.join(", ") || "none"}`); } }
console.log(`charts ${from} to ${to} together\n  today's antique: places named ${today.placesSet} of ${today.places}; waters and woods named ${today.watersSet} of ${today.waters}`);
for (const r of RULES) console.log(`${line(r, sum[r])}; charts with one on a mark ${sum[r].charts}; charts naming fewer than "fall" ${sum[r].charts2}`);
console.log(`  the names "seek" still leaves on a mark: ${sum.seek.grazed.join("; ") || "none"}`);
