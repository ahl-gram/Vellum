// Issue #1616, ruling 6: every word on the map, today's sheet against the new one, chart by chart. node out/1616-second/probe/words.ts <from> <to> [> part.jsonl] ; then: words.ts sum data/words.jsonl , which writes data/words.txt and data/words.json.
// A word is a line of lettering inside the map group: a place, a river, a lake, a wood, a range, a realm, a sea or a beast. Numbers and the compass's N are not. It is counted off the finished sheet's own SVG, so nothing here takes the name rule's word for what it drew. "Lost" is a name that today's sheet prints and the new one does not, or prints wholly or partly under one of its panels.
// Today's sheet is the shipped renderer's: with its key on and arms and beasts off, as the Explorer opens; and again with beasts on.
import { readFileSync, writeFileSync } from "node:fs";
import { boxesOverlap, polyBoxOverlapFraction, type Box } from "../../../src/render/geometry.ts";
import { renderMap } from "../../../src/render/map-renderer.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import type { World } from "../../../src/world/types.ts";
import { antiqueSheet } from "../mock/antique.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { corners, recordingOf, seatsOf, todaysSheet } from "../mock/names.ts";
import { OUT } from "../mock/out-root.ts";
import { covered } from "../mock/panels.ts";
import { contextOf, planSheet, sheetSvg, type SheetPlan } from "../mock/sheet.ts";

const plain = (s: string): string => s.replace(/<title>[\s\S]*?<\/title>/g, "").replace(/<[^>]+>/g, "").replaceAll("&#39;", "'").replaceAll("&apos;", "'").replaceAll("&amp;", "&").trim().toUpperCase();
/** Every word in the map group, and how often. A letter's soft dark edge is a second copy of it, marked aria-hidden, and is not counted. */
export function wordsOf(svg: string): Map<string, number> {
  const body = svg.slice(svg.indexOf('<g id="map"'), svg.indexOf('<g id="furniture"')), out = new Map<string, number>();
  for (const m of body.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) { const t = plain(m[2]!); if (/aria-hidden="true"/.test(m[1]!) || !t || /^[\d\s.,]+$/.test(t) || t === "N") continue; out.set(t, (out.get(t) ?? 0) + 1); }
  return out;
}
/** A beast that has gained its byname has not lost its name. */
const fuller = (t: string, now: Map<string, number>): boolean => [...now.keys()].some((q) => q.startsWith(`${t}, `));
const lostOf = (was: Map<string, number>, now: Map<string, number>): string[] => [...was].filter(([t, n]) => (now.get(t) ?? 0) < n && !fuller(t, now)).map(([t]) => t);
const total = (m: Map<string, number>): number => [...m.values()].reduce((a, b) => a + b, 0);
/** Names laid under a panel of their own sheet, where they are drawn and cannot be read. A beast's is not looked at, so this could count one too few; it is set only in room the panels have left. */
export const under = (p: Laid & { readonly panels: ReadonlyArray<Box>; readonly sea?: Box | null }): string[] => [...p.placed.map((q) => [q.seat.name, [q.box]] as const), ...p.waters.map((q) => [q.name, q.foot] as const), ...p.loose.map((q) => [q.name, q.foot] as const), ...p.realms.map((q, i) => [`realm ${i}`, [q]] as const), ...(p.sea ? [["the sea", [p.sea]] as const] : [])].filter(([, foot]) => foot.some((f) => p.panels.some((b) => boxesOverlap(f, b, 0)))).map(([n]) => n.toUpperCase());

export type Laid = Pick<SheetPlan, "seats" | "placed" | "waters" | "loose" | "realms">;
const polys = (p: Laid) => [...p.placed.map((q) => ({ name: q.seat.name, own: q.seat.i, ink: [corners(q.box)], foot: [q.box] })), ...p.waters.map((q) => ({ name: q.name, own: -1, ink: [q.ink], foot: q.foot })), ...p.loose.map((q) => ({ name: q.name, own: -1, ink: q.foot.map(corners), foot: q.foot }))];
/** Names whose letters' box meets another place's mark box by more than half of one part in a hundred of the smaller, and by how much at most. */
const onMarks = (p: Laid): string[] => polys(p).flatMap((n) => { const f = Math.max(0, ...p.seats.filter((s) => s.i !== n.own).flatMap((s) => n.ink.map((i) => polyBoxOverlapFraction(i, s.box)))); return f > 0.005 ? [`${n.name} ${Math.round(f * 100)}`] : []; });
/** Names the map's own edge cuts: more than one unit of their box outside the inner frame line. */
export const cutOff = (p: Laid): string[] => { const m = 68 - 1, x1 = 1500 - m, y1 = 1157.931 - m; return polys(p).filter((n) => n.foot.some((b) => b.x < m || b.y < m || b.x + b.w > x1 || b.y + b.h > y1)).map((n) => n.name); };
/** Pairs of names printed over one another by more than the engine lets a river's name graze another (15 in 100). */
const crossed = (p: Laid): string[] => { const all = [...polys(p), ...p.realms.map((b, i) => ({ name: `realm ${i}`, own: -1, ink: [corners(b)], foot: [b] }))]; return all.flatMap((a, i) => all.slice(i + 1).filter((b) => a.ink.some((q) => b.foot.some((f) => polyBoxOverlapFraction(q, f) > 0.15))).map((b) => `${a.name} / ${b.name}`)); };
type Row = { seed: number; today: number; todayBeasts: number; todayBare: number; arms: Record<string, { words: number; lost: string[]; lostBeasts: string[]; lostBare: string[]; under: string[]; veiled: string[]; hidden: string[]; on: string[]; crossed: string[]; cut: string[] }>; antique: Record<string, { words: number; lost: string[]; gained: number; on: string[]; crossed: string[]; cut: string[]; under: string[] }>; crossedToday: string[]; cutToday: string[] };
function count(seed: number): Row {
  const w: World = generateWorld(defaultRecipe(seed)), on = { style: "antique", arms: true, beasts: true } as const;
  const key = wordsOf(renderMap(w, { style: "antique", legend: true })), beasts = wordsOf(renderMap(w, { ...on, legend: true })), bare = wordsOf(renderMap(w, on));
  const now0 = todayLaid(w);
  const arm = (k: "vellum" | null, panels: "home" | "move") => { const p = planSheet(w, LOOKS.deep, { dress: DRESSES.brush, key: k, panels }), now = wordsOf(sheetSvg(p, "")), un = under(p), seen = new Map([...now].map(([t, n]) => [t, n - un.filter((u) => u === t).length] as const)); return { words: total(seen), lost: lostOf(key, seen), lostBeasts: lostOf(beasts, seen), lostBare: lostOf(bare, seen), under: un, veiled: veiled(p, key, now0), hidden: p.seats.filter((s) => p.panels.some((b) => covered(s, b) >= 0.5)).map((s) => s.name), on: onMarks(p), crossed: crossed(p), cut: cutOff(p) }; };
  const antique = (rule: "fall" | "stay", legend: boolean) => { const p = antiqueSheet(w, { marks: "pictures", rule, legend }), now = wordsOf(p.svg), was = legend ? beasts : bare; return { words: total(now), lost: lostOf(was, now), gained: [...now].filter(([t]) => !was.has(t)).length, on: onMarks(p), crossed: crossed(p), cut: cutOff(p), under: under(p) }; };
  return { seed, today: total(key), todayBeasts: total(beasts), todayBare: total(bare), arms: { home: arm("vellum", "home"), move: arm("vellum", "move"), none: arm(null, "home") }, antique: { fall: antique("fall", false), stay: antique("stay", false), "fall-key": antique("fall", true), "stay-key": antique("stay", true) }, crossedToday: crossed(todayLaid(w)), cutToday: cutOff(todayLaid(w)) };
}
/** Today's own names, for the same question asked of today's sheet. */
export function todayLaid(w: World): Laid & { readonly panels: ReadonlyArray<Box> } { const ctx = contextOf(w, LOOKS.deep), t = todaysSheet({ ...ctx, labels: recordingOf() }, seatsOf(ctx, DRESSES.brush), true); return { seats: [], placed: [...t.places.values()], waters: t.waters, loose: t.loose, realms: t.realms, panels: t.panels.slice(0, 3) }; }
/** Names a sheet prints that lie wholly or in part under one of its panels, where today's sheet prints them clear of its own. */
export const veiled = (p: Laid & { readonly panels: ReadonlyArray<Box>; readonly sea?: Box | null }, was: Map<string, number>, today: ReturnType<typeof todayLaid>): string[] => { const before = new Set(under(today)); return under(p).filter((n) => !before.has(n) && (was.has(n) || /^realm \d|^the sea$/i.test(n))); };
const [a, b] = process.argv.slice(2);
if (!process.argv[1]?.endsWith("probe/words.ts")) { /* read by another */ } else if (a !== "sum") for (let seed = +a!; seed <= +b!; seed++) console.log(JSON.stringify(count(seed)));
else {
  const rows = readFileSync(b!, "utf8").trim().split("\n").map((l) => JSON.parse(l) as Row).sort((p, q) => p.seed - q.seed), sum = (f: (r: Row) => number): number => rows.reduce((n, r) => n + f(r), 0), list = (f: (r: Row) => string[]): string => { const l = rows.flatMap((r) => f(r).map((n) => `chart ${r.seed} ${n}`)); return `${l.length}${l.length ? ` on ${rows.filter((r) => f(r).length).length} charts: ${l.join("; ")}` : ""}`; };
  const SAY = { home: "key where it stands", move: "panels moved off", none: "no key" } as const, out = [`Charts ${rows[0]!.seed} to ${rows.at(-1)!.seed}, ${rows.length} of them. Every word on the map, off the finished sheets.`, `today's sheet: ${sum((r) => r.today)} words with its key on, as the Explorer opens; ${sum((r) => r.todayBeasts)} with its key and its beasts; ${sum((r) => r.todayBare)} with beasts and no key`];
  for (const k of ["home", "move", "none"] as const) out.push(`painted, ${SAY[k]}: ${sum((r) => r.arms[k]!.words)} words, beasts among them`, `  today's with its key prints and this does not: ${list((r) => r.arms[k]!.lost)}`, `  the same with today's beasts on: ${list((r) => r.arms[k]!.lostBeasts)}`, `  today's with no key prints and this does not: ${list((r) => r.arms[k]!.lostBare)}`, `  names on another place's mark: ${list((r) => r.arms[k]!.on)}`, `  names printed over one another: ${list((r) => r.arms[k]!.crossed)}`, `  names the map's edge cuts: ${list((r) => r.arms[k]!.cut)}`, `  names lying under its own panels: ${list((r) => r.arms[k]!.under)}`, `  and of those, names that today's sheet with its key prints clear: ${list((r) => r.arms[k]!.veiled)}`, `  places half hidden or more under its own panels: ${list((r) => r.arms[k]!.hidden)}`);
  for (const [k, s] of [["fall", "names where they fall, no key"], ["stay", "names that move, no key"], ["fall-key", "names where they fall, today's key"], ["stay-key", "names that move, today's key"]] as const) out.push(`today's antique in the new pictures, ${s}: ${sum((r) => r.antique[k]!.words)} words; ${sum((r) => r.antique[k]!.gained)} today's does not print; today's prints and this does not: ${list((r) => r.antique[k]!.lost)}`, `  names on another place's mark: ${list((r) => r.antique[k]!.on)}`, `  names printed over one another: ${list((r) => r.antique[k]!.crossed)}`, `  names the map's edge cuts: ${list((r) => r.antique[k]!.cut)}`, `  names lying under its own panels: ${list((r) => r.antique[k]!.under)}`);
  out.push(`today's own sheet with its key, names printed over one another: ${list((r) => r.crossedToday)}`, `today's own sheet with its key, names the map's edge cuts: ${list((r) => r.cutToday)}`);
  writeFileSync(`${OUT}/data/words.txt`, `${out.join("\n")}\n`);
  const flat = (f: (r: Row) => string[]): string[] => rows.flatMap((r) => f(r).map((n) => `${r.seed} ${n}`));
  writeFileSync(`${OUT}/data/words.json`, JSON.stringify({ charts: rows.length, today: sum((r) => r.today), todayBeasts: sum((r) => r.todayBeasts), todayBare: sum((r) => r.todayBare), painted: Object.fromEntries(Object.keys(SAY).map((k) => [k, { words: sum((r) => r.arms[k]!.words), lost: flat((r) => r.arms[k]!.lost), lostBeasts: flat((r) => r.arms[k]!.lostBeasts), lostBare: flat((r) => r.arms[k]!.lostBare), veiled: flat((r) => r.arms[k]!.veiled), hidden: flat((r) => r.arms[k]!.hidden), on: flat((r) => r.arms[k]!.on) }])), antique: Object.fromEntries(["fall", "stay", "fall-key", "stay-key"].map((k) => [k, { words: sum((r) => r.antique[k]!.words), gained: sum((r) => r.antique[k]!.gained), lost: flat((r) => r.antique[k]!.lost), under: flat((r) => r.antique[k]!.under), on: flat((r) => r.antique[k]!.on) }])) }, null, 1));
  console.log(out.join("\n"));
}
