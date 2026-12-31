// Issue #1616, second sitting: every figure the pages print, read from data/ and never typed.
import { readFileSync, statSync } from "node:fs";
import { TODAY, WHEN } from "./when.ts";
import { OUT } from "./out-root.ts";
const text = (f: string): string => readFileSync(`${OUT}/data/${f}`, "utf8"), n = (v: number): string => v.toLocaleString("en-US");
const must = (m: RegExpExecArray | null, what: string): RegExpExecArray => { if (!m) throw new Error(`no figure for ${what}`); return m; };

type Painted = { words: number; lost: string[]; lostBeasts: string[]; lostBare: string[]; veiled: string[]; hidden: string[]; on: string[] };
type OnToday = { words: number; gained: number; lost: string[]; under: string[]; on: string[] };
const words = JSON.parse(text("words.json")) as { charts: number; todayBeasts: number; painted: Record<"home" | "move" | "none", Painted>; antique: Record<"fall" | "stay" | "fall-key" | "stay-key", OnToday> };
const chartsOf = (l: ReadonlyArray<string>): number => new Set(l.map((q) => q.split(" ")[0])).size;
/** Every word on the map over charts 1 to 120, against today's map (probe/words.ts). "lost" is today's names with its key and its beasts on that this sheet does not print. */
export const painted = (way: "home" | "move" | "none"): { lost: ReadonlyArray<string>; hidden: number; hiddenCharts: number; on: number; onCharts: number } => { const p = words.painted[way]; return { lost: [...new Set([...p.lost, ...p.lostBeasts, ...p.veiled])], hidden: p.hidden.length, hiddenCharts: chartsOf(p.hidden), on: p.on.length, onCharts: chartsOf(p.on) }; };
/** Beasts whose line is shorter, or gone, with a key on than with none; today's sheet and this one alike when `lost` is empty. */
export const shortBeasts = words.painted.move.lostBare.filter((n) => n.includes(", ")).map((n) => Number(n.split(" ")[0]));
export const onToday = (rule: "fall" | "stay" | "fall-key" | "stay-key"): { lost: number; lostCharts: number; gained: number; on: number } => { const a = words.antique[rule]; return { lost: new Set([...a.lost, ...a.under]).size, lostCharts: chartsOf([...a.lost, ...a.under]), gained: a.gained, on: a.on.length }; };
type Clear = { sheets: number; gone: string[]; whole: string[]; most: string[]; over: string[]; blot: string[]; moves: string[]; moveSheets: number };
const clearly = JSON.parse(text("clear.json")) as Record<string, Clear>;
/** Read off the letters themselves, whole maps and close-ups by one rule (probe/clear.ts), against what today's map prints clear. `lost` is not printed, or every letter of it half or more under a panel; `over` has a letter or more half covered by another name, and `blot` half its letters or more; `moves` is the sheets where a new panel, where it stands, half covers a place's picture or its name. */
export const legible = (kind: "world" | "close" | "antique", way: "home" | "move" | "none" | "stay" | "fall"): { lost: number; unprinted: number; whole: number; partly: number; over: number; blot: string[]; moves: string[]; moveSheets: number } => { const c = clearly[`${kind} ${way}`]!; return { lost: c.gone.length + c.whole.length, unprinted: c.gone.length, whole: c.whole.length, partly: c.most.length, over: c.over.length, blot: c.blot, moves: c.moves, moveSheets: c.moveSheets }; };

type Mark = { name: string; kind: string; at15: number };
const seen = JSON.parse(text("seen.json")) as { map: Record<string, Mark[]>; deepest: Record<string, Mark[]>; villages: Record<string, Record<string, Mark[]>>; reeds: Record<string, { each: number }>; seatTown: Record<string, number>; under: Array<{ name: string; share: number; covered: number }>; naimnaa: number; standing: Record<string, number> };
export const SETS = ["painterly", "inked", "first sitting's"] as const;
/** Dots of the middling mark of a kind that stand 1.5 to 1 or more off the land beneath them, at the Explorer's size on a plain screen (probe/seen.ts). */
export const clear = (where: "map" | "deepest", kind: string): string[] => SETS.map((d) => { const v = seen[where][d]!.filter((m) => m.kind === kind).map((m) => m.at15).sort((a, b) => a - b); return String(v[v.length >> 1]); });
export const faintest = (where: "map" | "deepest", kind: string): string[] => SETS.map((d) => String(Math.min(...seen[where][d]!.filter((m) => m.kind === kind).map((m) => m.at15))));
export const faintestVillage = ["painterly", "inked"].map((d) => String(Math.min(...Object.values(seen.villages[d]!).flat().map((m) => m.at15))));
/** The same with the panels where they stand, a village wholly under one counted as none. */
export const faintestStanding = ["painterly", "inked"].map((d) => String(seen.standing[d]!));
export const reedsClear = SETS.map((d) => String(Math.round(seen.reeds[d]!.each))), seatTown = SETS.map((d) => String(seen.seatTown[d]!));
export const through = (name: string): { share: number; covered: number } => seen.under.find((u) => u.name === name)!;
export const naimnaa = seen.naimnaa;

type Read = { t: string; layer: string; edge: number | null; on: number; ink: number };
const letters: Record<string, { rows: Array<{ w: number; mask: Read[] }> }> = Object.assign({}, ...["worlds", "names", "antique", "closeups"].map((s) => JSON.parse(text(`letters-${s}.json`)) as object));
/** Of a name's own dots at full size, how many in a hundred lie on a mark (probe/measure.ts). */
export const shareOn = (id: string, name: string): number => { const q = letters[id]!.rows[0]!.mask.find((x) => x.t === name)!; return Math.round((100 * q.on) / q.ink); };
/** The bottom margin's line against the margin, on a plain screen. */
export const margin = (id: string): string => { const r = letters[id]!.rows.find((q) => q.w === 806)!.mask.find((x) => x.t.includes("CHART") && x.t.includes("PAINTED")); if (!r?.edge) throw new Error(`no margin line read on ${id}`); return r.edge.toFixed(1); };
/** Words in a sheet's panels that read under 4.5 to 1 at full size. */
export const faintInPanels = (id: string): number => letters[id]!.rows[0]!.mask.filter((x) => /cartouche|scalebar|legend/.test(x.layer) && x.edge !== null && x.edge < 4.5).length;

const panels = text("panels.txt").split("all five depths")[1]!;
export const hidden = ((m) => ({ sheets: n(+m[2]!), some: m[1]!, share: m[3]!, great: m[4]! }))(must(/today's seats: (\d+) of (\d+) \((\d+)%\) hide a place, (\d+) of/.exec(panels), "panels"));
export const movedOff = must(/moved off: (\d+) of \d+/.exec(panels), "moved")[1]!;

type Press = { sheet: string; arm: string; bytes: number; paint?: number; press: number; db: number };
const press = (JSON.parse(text("fineness.json")) as { rows: Press[] }).rows;
const row = (sheet: string, arm: string): Press => press.find((r) => r.sheet === sheet && r.arm.startsWith(arm))!;
export const kilo = (sheet: string, arm: string): string => `${n(Math.round((row(sheet, arm).bytes * 4) / 3 / 1000))} KB`;
export const secs = (sheet: string, arm: string): string => ((row(sheet, arm).paint ?? 0) / 1000).toFixed(1);
export const lighter = ((v) => `${Math.floor(Math.min(...v))} to ${Math.ceil(Math.max(...v))}`)([...new Set(press.map((r) => r.sheet))].map((s) => 100 - (100 * row(s, "trial, half").bytes) / row(s, "trial, full").bytes));

export const at = (ms: number): string => (ms / 1000).toFixed(1);
/** The same to a hundredth, for moments nearer than a tenth. */
export const finely = (ms: number): string => (ms / 1000).toFixed(2);
export const W = WHEN.world, C = WHEN.close;

/** Trees on a sheet, and how many of them stand outside the woods (probe/checks.ts, which counts them as the shipped planter plants them). */
export const trees = (sheet: string): { all: string; alone: string } => { const m = must(new RegExp(`trees, ${sheet}: (\\d+) here.*?; (\\d+) of them`).exec(text("checks.txt")), sheet); return { all: n(+m[1]!), alone: n(+m[2]!) }; };
/** Mountains the painter finds room for (probe/stamps.ts). */
export const mountains = (depth: number, pace: string): number => +must(new RegExp(`depth ${depth}, ${pace}: .*?mountains (\\d+)`).exec(text("stamps.txt")), "mountains")[1]!;
export const D = WHEN.deepest, T = TODAY;
/** A whole sheet's own file, paint and all. */
export const megabytes = (id: string): string => (statSync(`${OUT}/charts/${id}.svg`).size / 1e6).toFixed(1);
