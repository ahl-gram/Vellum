// Issue #1616, second sitting, C: ruling 6's rule counted on the redrawn marks' own boxes. node out/1616-second/sweeps/names.ts 1 120
// Counted: the names of rivers, lakes and the named wood ("waters and woods") and of settlements ("places"). Realm, range and sea names are only checked for any that vanish. "On a mark" is a name whose letters' box meets another place's mark box by more than half of one percent of the smaller of the two.
import { polyBoxOverlapFraction } from "../../../src/render/geometry.ts";
import { layOut, renderMap } from "../../../src/render/map-renderer.ts";
import { namedForestBlob } from "../../../src/render/named-forest.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import type { World } from "../../../src/world/types.ts";
import { antiqueSheet } from "../mock/antique.ts";
import { DEEPEST } from "../mock/charts-list.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { corners, type Rule, type Seat, type SetName, type WaterName } from "../mock/names.ts";
import { KINDS, MARK_BOX } from "../mock/places.ts";
import { planSheet } from "../mock/sheet.ts";
import { closeUp, ENVIRONS } from "../mock/worlds.ts";

const [from, to] = process.argv.slice(2).map(Number) as [number, number];
const ARMS = ["fall", "seek", "stay"] as const satisfies ReadonlyArray<Rule>;
type Laid = { readonly seats: ReadonlyArray<Seat>; readonly placed: ReadonlyArray<SetName>; readonly waters: ReadonlyArray<WaterName>; readonly stayed: ReadonlyArray<WaterName> };
type Row = { places: number; placesSet: number; waters: number; watersSet: number; on: Array<{ name: string; kind: string; f: number }>; said: Set<string>; stayed: string[] };
const wantedOf = (w: World): string[] => [...[...w.names.rivers.values()].map((n) => `river ${n}`), ...w.names.lakes.map((l) => `lake ${l.name}`), ...(w.names.forest && namedForestBlob(w) ? [`wood ${w.names.forest}`] : [])];
const read = (world: World, l: Laid): Row => {
  const on = [...l.placed.map((p) => ({ name: p.seat.name, kind: p.seat.kind as string, ink: corners(p.box), own: p.seat.i })), ...l.waters.map((w) => ({ name: w.name, kind: w.kind as string, ink: w.ink, own: -1 }))]
    .map((n) => ({ name: n.name, kind: n.kind, f: Math.max(0, ...l.seats.filter((s) => s.i !== n.own).map((s) => polyBoxOverlapFraction(n.ink, s.box))) })).filter((n) => n.f > 0.005);
  return { places: world.settlements.length, placesSet: l.placed.length, waters: wantedOf(world).length, watersSet: l.waters.length, on, said: new Set([...l.placed.map((p) => `place ${p.seat.i}`), ...l.waters.map((w) => `${w.kind} ${w.name}`)]), stayed: l.stayed.map((s) => s.name) };
};
const decode = (s: string): string => s.replaceAll("&#39;", "'").replaceAll("&apos;", "'").replaceAll("&amp;", "&").toUpperCase();
const engine = (w: World): { places: number; placesSet: number; waters: number; watersSet: number; said: Set<string> } => {
  const said = new Set([...renderMap(w, { style: "antique" }).matchAll(/<text[^>]*>(?:<tspan[^>]*>)?([^<]*)</g)].map((m) => decode(m[1]!))), wanted = wantedOf(w).map((n) => n.slice(n.indexOf(" ") + 1).toUpperCase());
  return { places: w.settlements.length, placesSet: w.settlements.filter((s) => said.has(s.name.toUpperCase())).length, waters: wanted.length, watersSet: wanted.filter((n) => said.has(n)).length, said };
};
const lostFromToday: string[] = [];
const pct = (f: number): string => `${(f * 100).toFixed(0)}%`;
const onText = (r: Row): string => (r.on.length ? r.on.sort((a, b) => b.f - a.f).map((o) => `${o.name} (${o.kind}) ${pct(o.f)}`).join(", ") : "none");
const line = (arm: string, r: Row): string => `  ${arm.padEnd(16)} places named ${r.placesSet} of ${r.places}; waters and woods named ${r.watersSet} of ${r.waters}; names on another place's mark ${r.on.length}: ${onText(r)}${r.stayed.length ? `; stayed where today's rule puts it: ${r.stayed.join(", ")}` : ""}`;

console.log(`the marks' own boxes, in sheet units, the same for the painterly and the inked: ${KINDS.map((k) => `${k} ${MARK_BOX[k].w}x${MARK_BOX[k].h}`).join(", ")}`);
type Sum = { places: number; placesSet: number; waters: number; watersSet: number; on: number; worst: string; worstF: number; charts: number; list: string[]; gone: string[]; stayed: string[] };
const zero = (): Sum => ({ places: 0, placesSet: 0, waters: 0, watersSet: 0, on: 0, worst: "", worstF: 0, charts: 0, list: [], gone: [], stayed: [] });
const sums = new Map<string, Sum>(), named = { places: 0, placesSet: 0, waters: 0, watersSet: 0 };
let same = 0, differs = 0;
const add = (arm: string, seed: number, r: Row, base: Row): void => {
  const s = sums.get(arm) ?? zero(); sums.set(arm, s);
  s.places += r.places; s.placesSet += r.placesSet; s.waters += r.waters; s.watersSet += r.watersSet; s.on += r.on.length; if (r.on.length) { s.charts++; s.list.push(`chart ${seed}: ${onText(r)}`); }
  for (const o of r.on) if (o.f > s.worstF) { s.worstF = o.f; s.worst = `${o.name} on chart ${seed}, ${pct(o.f)}`; }
  for (const n of base.said) if (!r.said.has(n)) s.gone.push(`chart ${seed} ${n}`);
  s.stayed.push(...r.stayed.map((n) => `chart ${seed} ${n}`));
};
const spots = (l: Laid): string => JSON.stringify([l.placed.map((p) => p.box), l.waters.map((w) => w.ink)]);
const show = new Set([42, 61, 47, 34]);
for (let seed = from; seed <= to; seed++) {
  const w = generateWorld(defaultRecipe(seed)), c = engine(w);
  for (const q of ["places", "placesSet", "waters", "watersSet"] as const) named[q] += c[q];
  const painted = Object.fromEntries(ARMS.map((rule) => [rule, planSheet(w, LOOKS.deep, { rule, dress: DRESSES.brush, beasts: false, arms: false })])) as Record<(typeof ARMS)[number], ReturnType<typeof planSheet>>;
  spots(planSheet(w, LOOKS.deep, { rule: "stay", dress: DRESSES.pen, beasts: false, arms: false })) === spots(painted.stay) ? same++ : differs++;
  const rows = Object.fromEntries(ARMS.map((a) => [a, read(w, painted[a])])) as Record<(typeof ARMS)[number], Row>;
  for (const a of ARMS) add(`painted, ${a}`, seed, rows[a], rows.fall);
  const other = Object.fromEntries((["fall", "stay"] as const).map((rule) => [rule, read(w, antiqueSheet(w, { marks: "pictures", rule }))])) as Record<"fall" | "stay", Row>;
  for (const a of ["fall", "stay"] as const) add(`antique, ${a}`, seed, other[a], other.fall);
  { const now = new Set([...painted.stay.placed.map((p) => p.seat.name.toUpperCase()), ...painted.stay.waters.map((n) => n.name.toUpperCase())]); for (const n of [...w.settlements.map((s) => s.name), ...wantedOf(w).map((n) => n.slice(n.indexOf(" ") + 1))]) if (c.said.has(n.toUpperCase()) && !now.has(n.toUpperCase())) lostFromToday.push(`chart ${seed} ${n}`); }
  const realms = layOut(w, { style: "antique" }).labelled.featureLabels.realmAnchors.length;
  if (realms !== w.realms.seats.length && show.has(seed)) console.log(`  chart ${seed}: ${realms} realm names of ${w.realms.seats.length} realms`);
  if (show.has(seed)) { console.log(`chart ${seed}\n  today's antique  places named ${c.placesSet} of ${c.places}; waters and woods named ${c.watersSet} of ${c.waters}`); for (const a of ARMS) console.log(line(`painted, ${a}`, rows[a])); for (const a of ["fall", "stay"] as const) console.log(line(`antique, ${a}`, other[a])); }
}
for (const [id, place] of [...Object.entries(ENVIRONS), ["42-deepest", DEEPEST] as const]) { const { world } = closeUp(place); console.log(`close-up ${id}, ${world.title.title}`); for (const rule of ARMS) console.log(line(`painted, ${rule}`, read(world, planSheet(world, LOOKS.deep, { rule, beasts: false, arms: false })))); }
console.log(`charts ${from} to ${to} together\n  today's antique, today's marks: places named ${named.placesSet} of ${named.places}; waters and woods named ${named.watersSet} of ${named.waters}`);
for (const [arm, s] of sums) console.log(`  ${arm.padEnd(16)} places named ${s.placesSet} of ${s.places}; waters and woods named ${s.watersSet} of ${s.waters}; names on another place's mark ${s.on} on ${s.charts} charts, the worst ${s.worst || "none"}; drawn by "fall" and not here: ${s.gone.length}${s.gone.length ? ` (${s.gone.slice(0, 8).join("; ")})` : ""}`);
for (const arm of ["painted, seek", "painted, stay", "antique, stay"]) console.log(`  still on a mark, ${arm}: ${sums.get(arm)!.list.join("; ") || "none"}`);
console.log(`  stayed where today's rule puts it, painted: ${sums.get("painted, stay")!.stayed.join("; ") || "none"}`);
console.log(`  painterly and inked laid out alike on ${same} charts, differently on ${differs}`);
console.log(`  on today's antique sheet and not on a painted sheet under "stay": ${lostFromToday.join("; ") || "none"}`);
