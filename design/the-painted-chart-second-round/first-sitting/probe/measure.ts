// Issue #1616: every sheet's names, read by round one's probe. node out/1616/probe/measure.ts <set> ... writes data/letters-<set>.json and .txt
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { LOOK_IDS, SEEDS, THEMES } from "../mock/charts-list.ts";
import { OUT } from "../mock/out-root.ts";
import { onMap, readLetters, under, type Read } from "./read.ts";
import { shootLetters } from "./shots.ts";

const all = ["antique", ...LOOK_IDS];
const SETS: Record<string, { ids: string[]; widths: number[] }> = {
  worlds: { ids: SEEDS.flatMap((s) => all.map((l) => `${s}-${l}`)), widths: [1500, 1612, 806] },
  closeups: { ids: ["34-close", "61-close", "42-deepest"].flatMap((s) => all.map((l) => `${s}-${l}`)), widths: [1500, 1612, 806] },
  winter: { ids: [...LOOK_IDS.map((l) => `42-${l}-winter`), "61-bright-winter", "61-deep-winter"], widths: [1500, 1612, 806] },
  strength: { ids: LOOK_IDS.flatMap((l) => [`42-${l}-edge-one`, `42-${l}-edge-strong`]), widths: [1500, 1612, 806] },
  names: { ids: SEEDS.flatMap((s) => [`${s}-bright-names-fall`, `${s}-bright-names-keep`]), widths: [1500] },
  inked: { ids: ["42-antique-inked"], widths: [1500] },
  dots: { ids: ["42-bright-dots", "42-deep-dots"], widths: [1500, 1612, 806] },
  themes: { ids: THEMES.flatMap((t) => [`42-antique-${t}`, ...["bright", "deep"].flatMap((l) => [`42-${l}-${t}-aside`, `42-${l}-${t}-beneath`])]), widths: [1500, 806] },
  keys: { ids: [...LOOK_IDS.flatMap((l) => [`42-${l}-key`, `42-${l}-key-night`]), "42-antique-key", "61-bright-key", "47-bright-key", "34-bright-key"], widths: [1500] },
};
const show = (r: Read[]): string => r.map((x) => `${x.t} ${x.edge}`).join(", ") || "none";
/** What is already read is kept, and read again only when its chart was drawn again since. */
type Kept = Record<string, { drawn: number; rows: Array<{ w: number; mask: Read[]; once: Read[] }> }>;
const drawn = (id: string): number => Math.round(statSync(`${OUT}/charts/${id}.svg`).mtimeMs);
for (const set of process.argv.slice(2)) {
  const { ids, widths } = SETS[set]!, file = `${OUT}/data/letters-${set}.json`;
  const kept: Kept = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  const due = ids.filter((id) => kept[id]?.drawn !== drawn(id));
  for (let i = 0; i < due.length; i += 3) {
    const part = due.slice(i, i + 3);
    const geo = await shootLetters(part.map((id) => ({ id, url: `/out/1616/charts/${id}.svg` })), widths);
    for (const id of part) kept[id] = { drawn: drawn(id), rows: widths.map((w) => ({ w, mask: readLetters(id, geo[id], w), once: readLetters(id, geo[id], w, "once") })) };
    writeFileSync(file, JSON.stringify(kept));
  }
  const out = [`${set}: names on the map under 4.5 to 1, as round one read them / with each letter drawn once.`];
  for (const id of ids) {
    const { rows } = kept[id]!, first = rows[0]!, on = first.mask.filter((n) => n.on > 0), panel = first.mask.filter((n) => !onMap(n));
    out.push(`${id}, ${first.mask.filter(onMap).length} names on the map: ${rows.map((r) => `${r.w}: ${under(r.mask.filter(onMap)).length} / ${under(r.once.filter(onMap)).length}, lowest ${Math.min(...r.mask.filter(onMap).map((x) => x.edge ?? 99))}`).join("   ")}`);
    out.push(`   under at 1500: ${show(under(first.mask.filter(onMap)))}`);
    out.push(`   words in the panels and frame under at 1500: ${show(under(panel))}; at ${rows.at(-1)!.w}: ${show(under(rows.at(-1)!.mask.filter((n) => !onMap(n))))}`);
    out.push(`   letters on a mark: ${on.map((n) => `${n.t} ${n.on} of ${n.ink} (${Object.entries(n.hits).map(([k, v]) => `${k} ${v}`).join("; ")})`).join(", ") || "none"}`);
  }
  writeFileSync(`${OUT}/data/letters-${set}.txt`, `${out.join("\n")}\n`);
  console.log(`${set}: read ${due.length} of ${ids.length}`);
}
