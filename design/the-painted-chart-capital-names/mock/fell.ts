// Issue #1611, the "other face" arm: a realm's name in the plate's own capitals (src/prospect/letter/), drawn as outlines the way a prospect plate draws its words, so it names no font and is the same on every device. The engine draws no chart with it today.
import { layoutRun, runBox } from "../../../src/prospect/letter/letter.ts";
import { GRID } from "../../../src/prospect/letter/face.ts";
import { el, type SvgNode } from "../../../src/render/svg.ts";
export type FellRun = { readonly name: string; readonly transform: string; readonly k: number; readonly uses: ReadonlyArray<SvgNode>; readonly box: { readonly x: number; readonly y: number; readonly w: number; readonly h: number } };
const r = (v: number, by: number): number => Math.round(v * by) / by;
/** Each letter's outline is given once in a sheet's defs and used wherever it stands, as the plate does it. */
export function fellRun(name: string, x: number, y: number, size: number, spacing: number): FellRun {
  const text = name.toUpperCase(), spec = { text, x, y, size, anchor: "middle" as const, spacing, fill: "none" }, l = layoutRun(spec), b = runBox(spec);
  return { name, k: l.scale * GRID, transform: `translate(${r(l.x0, 100)} ${r(y, 100)}) scale(${r(l.scale * GRID, 1e6)})`, uses: l.glyphs.filter((g) => g.glyph[5] !== "").map((g) => el("use", { href: `#fell-${g.key}`, x: r(g.at / GRID, 10) })), box: { x: b.x0, y: b.top, w: b.x1 - b.x0, h: b.bottom - b.top } };
}
export function fellDefs(names: ReadonlyArray<string>): SvgNode[] {
  const l = layoutRun({ text: [...new Set(names.join("").toUpperCase().replaceAll(" ", ""))].sort().join(""), x: 0, y: 0, size: 10, fill: "none" });
  return l.glyphs.map((g) => el("path", { id: `fell-${g.key}`, d: g.glyph[5] }));
}
/** One pass of the pen over the run: an edge, or the letters. Widths are in sheet units. */
export const fellPass = (run: FellRun, attrs: Record<string, string | number>, stroke = 0): SvgNode => el("g", { ...attrs, ...(stroke ? { "stroke-width": r(stroke / run.k, 10), "stroke-linejoin": "round" } : {}), transform: run.transform }, run.uses);
/** The plate's face has one weight, and at a name's size on a plain screen its thin strokes are mostly half-tone, so the letters are thickened in their own ink by this much across the stroke. A value picked by eye and by the contrast it reaches (data/contrast.txt). */
export const FELL_BODY = 0.6;
