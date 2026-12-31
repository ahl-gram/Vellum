// Issue #1616, A: can two marks be told apart in the Explorer on a plain screen, 806 dots wide, by their shape alone? node out/1616-second/probe/pairs.ts ; writes data/pairs.txt. Each mark is drawn alone in greys (its colours taken away) at that size, on antique's paper or on a flat field of the painted land's middling colour; then one of a pair is slid over the other to where they agree best, and what is counted is how much of the two still differs: 0 is the same shape, 100 is no dot in common. Outline counts a dot as in or out; tone weighs each dot by how dark it is, so the gap between two cottages counts too.
import { writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { renderSvg, el, type SvgNode } from "../../../src/render/svg.ts";
import { STYLES } from "../../../src/render/style.ts";
import { ANTIQUE_FAR, ANTIQUE_NEAR } from "../mock/antique.ts";
import { DRESSES, penDress, type Dress } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT, PX } from "../mock/out-root.ts";
import type { Kind } from "../mock/places.ts";
import { pixels } from "./pixels.ts";
const K = 806 / 1500, DEEP = 2 ** (5 / 3), PAIRS: ReadonlyArray<readonly [Kind, Kind, number, string]> = [["village", "ruin", 1, "on the whole map"], ["hamlet", "farmstead", DEEP, "at the deepest"], ["hamlet", "mill", DEEP, "at the deepest"], ["farmstead", "mill", DEEP, "at the deepest"], ["village", "hamlet", 2, "at the third depth"], ["seat", "town", 1, "on the whole map"]];
const paper = STYLES.antique.paper, CELL = 80;
const dressAt = (set: string, g: number): Dress => (set.startsWith("first") ? DRESSES.first : set === "brush" ? DRESSES.brush : set === "pen-painted" ? DRESSES.pen : penDress(g === 1 ? ANTIQUE_FAR : ANTIQUE_NEAR));
/** Each set on what it stands on: antique's paper, or the middling colour of the land round the marks of chart 42's own sheets (whole map, and deepest). */
const SETS = ["first-paper", "pen", "first", "pen-painted", "brush"] as const, groundOf = (set: string, g: number): string => (set === "pen" || set === "first-paper" ? paper : g === 1 ? "#5f7452" : "#7f7b4a");
const cells = SETS.flatMap((set) => PAIRS.flatMap(([a, b, g]) => [a, b].map((kind) => ({ set, kind, g }))));
const body: SvgNode[] = [], defs: SvgNode[] = [];
const names = new Set<string>();
cells.forEach(({ set, kind, g }, i) => { const d = dressAt(set, g), b = d.box[kind], x = (i % 8) * CELL + CELL / 2, y = Math.floor(i / 8) * CELL + CELL / 2, k = g * K, tag = `${set}-${g.toFixed(2)}`.replace(".", "_"); if (!names.has(tag)) { names.add(tag); defs.push(...d.defs(g).filter((q) => q.attrs["id"]).map((q) => ({ ...q, attrs: { ...q.attrs, id: `${tag}-${q.attrs["id"]}` } }))); } body.push(el("rect", { x: x - CELL / 2, y: y - CELL / 2, width: CELL, height: CELL, fill: groundOf(set, g) }), ...d.on(kind, { x: x - (b.x + b.w / 2) * k, y: y - (b.y + b.h / 2) * k, k }, g, "#888888", LOOKS.deep).map((n) => (n.tag === "use" ? { ...n, attrs: { ...n.attrs, href: `#${tag}-${String(n.attrs["href"]).slice(1)}` } } : n))); });
const w = 8 * CELL, h = Math.ceil(cells.length / 8) * CELL;
writeFileSync(`${PX}/pairs.html`, `<!doctype html><meta charset="utf-8"><title>p</title><link rel="icon" href="data:,"><style>html,body{margin:0;background:${paper}}svg{display:block;filter:grayscale(1)}</style>${renderSvg(el("svg", { xmlns: "http://www.w3.org/2000/svg", width: w, height: h, viewBox: `0 0 ${w} ${h}` }, [el("defs", {}, defs), el("rect", { width: w, height: h, fill: paper }), ...body]))}`);
const [r] = await shootAll([{ url: "/pairs.html", width: w, height: h, mobile: false, waitMs: 700, out: `${PX}/pairs.png` }], { site: PX });
if (r!.http4xx.length || r!.consoleErrors.length) throw new Error(JSON.stringify(r));
const pixel = pixels(`${PX}/pairs.png`), pic = { at: (x: number, y: number): number => pixel.at(x, y)[0] }, blankOf = (i: number): number => pic.at((i % 8) * CELL + 2, Math.floor(i / 8) * CELL + 2);
const shape = (i: number): { dots: number[][]; tone: number[][]; n: number; size: string } => { const x0 = (i % 8) * CELL, y0 = Math.floor(i / 8) * CELL, dots = Array.from({ length: CELL }, (_, y) => Array.from({ length: CELL }, (_, x) => (Math.abs(pic.at(x0 + x, y0 + y) - blankOf(i)) > 28 ? 1 : 0))); const xs: number[] = [], ys: number[] = []; dots.forEach((r, y) => r.forEach((v, x) => { if (v) { xs.push(x); ys.push(y); } })); const tone = dots.map((r, y) => r.map((_, x) => Math.abs(pic.at(x0 + x, y0 + y) - blankOf(i)))), sum = tone.flat().reduce((m, v) => m + v, 0), n = xs.length; return { dots, tone: tone.map((r) => r.map((v) => (v * n) / sum)), n, size: `${Math.max(...xs) - Math.min(...xs) + 1} by ${Math.max(...ys) - Math.min(...ys) + 1}` }; };
const differ = (a: number[][], b: number[][]): number => { let best = 1; for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) { let both = 0, any = 0; for (let y = 8; y < CELL - 8; y++) for (let x = 8; x < CELL - 8; x++) { const p = a[y]![x]!, q = b[y + dy]![x + dx]!; both += p & q; any += p | q; } best = Math.min(best, 1 - both / any); } return Math.round(best * 100); };
/** The same slide, weighing darkness, each mark brought to the same darkness first. */
const tones = (a: number[][], b: number[][]): number => { let best = 1; for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) { let lo = 0, hi = 0; for (let y = 8; y < CELL - 8; y++) for (let x = 8; x < CELL - 8; x++) { const p = a[y]![x]!, q = b[y + dy]![x + dx]!; lo += Math.min(p, q); hi += Math.max(p, q); } best = Math.min(best, 1 - lo / hi); } return Math.round(best * 100); };
const lines = PAIRS.map(([a, b, , where], i) => { const one = (set: number): string => { const j = set * PAIRS.length * 2 + i * 2, p = shape(j), q = shape(j + 1); return `${a} ${p.size}, ${b} ${q.size} dots, outline ${differ(p.dots, q.dots)}, tone ${tones(p.tone, q.tone)} parts in 100 differ`; }; return `${a} and ${b}, ${where}: on paper, the first sitting's: ${one(0)}; on paper, inked in antique's ink: ${one(1)}; on the land, the first sitting's: ${one(2)}; on the land, inked: ${one(3)}; on the land, painterly: ${one(4)}`; });
writeFileSync(`${OUT}/data/pairs.txt`, `At 806 dots across a whole sheet, colour taken away.\n${lines.join("\n")}\n`);
console.log(lines.join("\n"));
