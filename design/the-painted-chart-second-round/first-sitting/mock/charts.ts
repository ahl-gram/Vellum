// Issue #1616: every chart of the round, as one SVG each, and a list of what each holds. node out/1616/mock/charts.ts [part of a name ...] : with names, only the charts whose name holds one of them are drawn again.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { boxesOverlap } from "../../../src/render/geometry.ts";
import { ribbonResultFor } from "../../../src/site/explorer/ribbon-job.ts";
import type { World } from "../../../src/world/types.ts";
import { EDGES } from "./lettering.ts";
import { lookOf, LOOKS, ONE, type Look } from "./looks.ts";
import { OUT } from "./out-root.ts";
import { winter } from "./seasons.ts";
import { frameWords, pictureFor, planSheet, sheetSvg, type SheetOptions, type SheetPlan } from "./sheet.ts";
import { BENEATH, DEEPEST, LOOK_IDS, SEEDS, THEMES } from "./charts-list.ts";
import { DRESS_INK, today, todayClose, withInkedMarks } from "./today.ts";
import { closeUp, ENVIRONS, worldOf } from "./worlds.ts";

const DEEP_KEY = "42-deepest";

type Entry = { readonly bytes: number; readonly under?: ReadonlyArray<string>; readonly key?: string; readonly places?: string; readonly waters?: number };
const LIST = `${OUT}/data/charts.json`;
const list: Record<string, Entry> = existsSync(LIST) ? JSON.parse(readFileSync(LIST, "utf8")) : {};
const only = process.argv.slice(2);
const wanted = (id: string): boolean => only.length === 0 || only.some((o) => id.includes(o));
function put(id: string, svg: () => string): void {
  if (!wanted(id)) return;
  const s = svg();
  writeFileSync(`${OUT}/charts/${id}.svg`, s);
  list[id] = { ...list[id], bytes: Buffer.byteLength(s) };
}
/** Every place whose painted mark lies wholly or partly under the drawn key. */
const underKey = (p: SheetPlan): string[] => (p.key ? p.seats.filter((s) => boxesOverlap(s.box, p.key!.box, 0)).map((s) => `${s.name} (${s.kind})`) : []);
function paint(id: string, world: () => World, look: Look, opts: SheetOptions = {}): void {
  if (!wanted(id)) return;
  const p = planSheet(world(), look, opts);
  put(id, () => sheetSvg(p, pictureFor(p)));
  list[id] = { ...list[id]!, waters: p.waters.length, places: `${p.placed.length} of ${p.seats.length}`, ...(p.key ? { under: underKey(p), key: `${p.key.box.w.toFixed(0)} by ${p.key.box.h.toFixed(0)}` } : {}) };
}

for (const seed of SEEDS) {
  put(`${seed}-antique`, () => today(worldOf(seed)));
  for (const l of LOOK_IDS) paint(`${seed}-${l}`, () => worldOf(seed), LOOKS[l]);
}
for (const [id, place] of Object.entries(ENVIRONS)) {
  put(`${id}-antique`, () => todayClose(place));
  for (const l of LOOK_IDS) paint(`${id}-${l}`, () => closeUp(place).world, LOOKS[l], { zoom: place.zoom });
}
for (const l of LOOK_IDS) paint(`42-${l}-winter`, () => worldOf(42), lookOf(winter(ONE[l])));
for (const l of ["bright", "deep"] as const) paint(`61-${l}-winter`, () => worldOf(61), lookOf(winter(ONE[l])));

const asOne: Look = { ...LOOKS.limned, land: { fill: "#3a2412", edge: "#fbf1d3" } };
for (const l of LOOK_IDS) { paint(`42-${l}-edge-one`, () => worldOf(42), l === "limned" ? asOne : LOOKS[l], { edge: EDGES.one }); paint(`42-${l}-edge-strong`, () => worldOf(42), LOOKS[l], { edge: EDGES.strong }); }

for (const rule of ["fall", "keep"] as const) for (const seed of SEEDS) paint(`${seed}-bright-names-${rule}`, () => worldOf(seed), LOOKS.bright, { rule });

for (const seed of SEEDS) put(`${seed}-antique-key`, () => today(worldOf(seed), "antique", { legend: true }));
for (const l of LOOK_IDS) { paint(`42-${l}-key`, () => worldOf(42), LOOKS[l], { key: "vellum" }); paint(`42-${l}-key-night`, () => worldOf(42), LOOKS[l], { key: "night" }); }
for (const seed of [61, 47, 34] as const) paint(`${seed}-bright-key`, () => worldOf(seed), LOOKS.bright, { key: "vellum" });
for (const l of ["bright", "deep"] as const) paint(`42-${l}-dots`, () => worldOf(42), LOOKS[l], { dots: true });
paint("42-bright-no-reeds", () => worldOf(42), LOOKS.bright, { reeds: false });

put(`${DEEP_KEY}-antique`, () => todayClose(DEEPEST));
for (const l of LOOK_IDS) paint(`${DEEP_KEY}-${l}`, () => closeUp(DEEPEST).world, LOOKS[l], { zoom: DEEPEST.zoom });
paint(`${DEEP_KEY}-bright-key`, () => closeUp(DEEPEST).world, LOOKS.bright, { zoom: DEEPEST.zoom, key: "vellum" });
put("42-antique-inked", () => withInkedMarks(today(worldOf(42)), worldOf(42), DRESS_INK.antique, "antique"));

for (const t of THEMES) {
  put(`42-antique-${t}`, () => today(worldOf(42), "antique", { legend: true, theme: t }));
  for (const l of ["bright", "deep"] as const) {
    paint(`42-${l}-${t}-aside`, () => worldOf(42), LOOKS[l], { theme: { name: t, over: 1 }, key: "vellum" });
    paint(`42-${l}-${t}-beneath`, () => worldOf(42), LOOKS[l], { theme: { name: t, over: BENEATH }, key: "vellum" });
  }
}

for (const [id, look, extra] of [["42-bright-words-sea", LOOKS.bright, ", BRIGHT SEA"], ["42-deep-words-sea", LOOKS.deep, ", DEEP SEA"], ["42-limned-words-sea", LOOKS.limned, ", LIMNED SEA"]] as const) paint(id, () => worldOf(42), look, { words: frameWords(42, extra) });

put("42-ribbon", () => { const r = ribbonResultFor(worldOf(42), { from: null, to: null, dress: "antique" }); console.log("ribbon", Object.keys(r).join(" ")); return (r as { svg: string }).svg ?? (r as unknown as { data: { svg: string } }).data.svg; });
writeFileSync(LIST, JSON.stringify(list, null, 1));
console.log(`${Object.keys(list).length} charts listed`);
