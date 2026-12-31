// Issue #1616: every figure the sheets and the decision pages print, read from data/ and never typed.
import { readFileSync } from "node:fs";
import { BENEATH } from "./charts-list.ts";
import { OUT } from "./out-root.ts";

type Read = { t: string; layer: string; edge: number | null; on: number; ink: number };
type Row = { w: number; mask: Read[]; once: Read[] };
const text = (f: string): string => readFileSync(`${OUT}/data/${f}`, "utf8");
const letters: Record<string, { rows: Row[] }> = Object.assign({}, ...["worlds", "closeups", "winter", "strength", "names", "themes", "keys", "dots", "inked"].map((s) => JSON.parse(text(`letters-${s}.json`)) as object));
const mapNames = (r: Read[]): Read[] => r.filter((n) => !/cartouche|scalebar|legend|compass|frame/.test(n.layer));
const at = (id: string, w: number): Row => { const r = letters[id]?.rows.find((x) => x.w === w); if (!r) throw new Error(`${id} was not read at ${w}`); return r; };
export const under = (id: string, w: number): number => mapNames(at(id, w).mask).filter((n) => n.edge !== null && n.edge < 4.5).length;
export const total = (id: string): number => mapNames(at(id, 1500).mask).length;
/** Every name with any dot of its body on a mark. */
export const onMarks = (id: string): string[] => at(id, 1500).mask.filter((n) => n.on > 0).map((n) => n.t);
/** Of a name's own dots, how many in a hundred lie on a mark. */
export const shareOn = (id: string, name: string): number => { const n = at(id, 1500).mask.find((x) => x.t === name)!; return Math.round((100 * n.on) / n.ink); };
export const hard = (id: string): string => `${under(id, 1500)} of ${total(id)} names too faint at full size, ${under(id, 1612)} and ${under(id, 806)} at the Explorer's size on a sharp and a plain screen.`;

export const LAND: Readonly<Record<number, string>> = { 42: "Chart 42, a temperate island", 61: "Chart 61, a temperate mainland", 47: "Chart 47, a tropical archipelago", 34: "Chart 34, a polar mainland" };
export const SEA: Readonly<Record<string, string>> = { bright: "Bright sea", deep: "Deep sea", limned: "Limned sea" };
export const RULES = [["fall", "Names as they fall"], ["keep", "Names keep out, or go"], ["seek", "Names look harder"]] as const;
export const ruleId = (s: number, r: string): string => (r === "seek" ? `${s}-bright` : `${s}-bright-names-${r}`);
export const EDGES_DRAWN = [["-edge-one", "Round one's edge"], ["", "Firm"], ["-edge-strong", "Strong"]] as const;
/** Today's whole sheets here are the site's plain ones. Round one's control had both lit, and chart 42's read one name more, faint too: 26 of 42 (data/probe-validation.txt). */
export const PLAIN = "Today's sheets carry no arms and no named sea beast here; the painted ones carry both.";
export const PLAIN_COUNTED = `${PLAIN} Round one's sheet of chart 42 had both, and read 26 of 42 names too faint where this one reads 25 of 41.`;
/** The ring a name is read in at full size is one to two sheet units out, and the firm edge's narrow stroke reaches 1.9. */
export const OWN_EDGE = "With the firm edge and the strong one, the full-size count reads each letter against its own edge, not against the land behind it.";

const last = text("names.txt").split("together").at(-1)!;
const commas = (n: string): string => Number(n).toLocaleString("en-US");
/** The sweep's own last lines (sweeps/names.ts over charts 1 to 120). */
export function swept(rule: string): { readonly named: string; readonly of: string; readonly on: string } {
  const m = new RegExp(`\\n  ${rule} +places named \\d+ of \\d+; waters and woods named (\\d+) of (\\d+); names on another place's mark (\\d+)`).exec(last)!;
  return { named: commas(m[1]!), of: commas(m[2]!), on: m[3]! };
}
export const sweptToday = ((m) => ({ named: commas(m[1]!), of: commas(m[2]!) }))(/today's antique: places named \d+ of \d+; waters and woods named (\d+) of (\d+)/.exec(last)!);
/** Of all the land, how many cells in a hundred look closest to another of the key's colours than the one they look closest to with the paint stepped aside (probe/themes.ts). */
export const muddied = (theme: string): string => new RegExp(`bright, ${theme}, the theme at ${BENEATH * 100}% over the paint: (\\d+)%`).exec(text("themes.txt"))![1]!;

/** How many colours a theme lays on the land, and how many of its colours the key shows (probe/field-colours.ts). */
export const laid = (theme: string): { readonly land: string; readonly key: string } => { const m = new RegExp(`${theme}: (\\d+) colours on the painted sheet, .*, the same ones; (\\d+) in the key`).exec(text("field-colours.txt"))!; return { land: m[1]!, key: m[2]! }; };
export const MORE_THAN_THE_KEY = `As on today's map, the land wears more colours than the key shows: ${laid("vegetation").land} against ${laid("vegetation").key} for vegetation, ${laid("climate").land} for climate and ${laid("moisture").land} for rainfall.`;

type Named = { readonly t: string; readonly layer: string; readonly fs: number; readonly box: readonly [number, number, number, number]; readonly full: number | null; readonly plain: number | null };
/** Where each name stands on a chart (probe/boxes.ts). */
export const boxes = JSON.parse(text("name-boxes.json")) as Readonly<Record<string, { readonly names: ReadonlyArray<Named> }>>;
