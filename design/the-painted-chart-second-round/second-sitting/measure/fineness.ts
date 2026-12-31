// Issue #1616, second sitting, F: fineness, compression and half colour, sizes and times. node out/1616-second/measure/fineness.ts : writes data/fineness.json and data/fineness.txt. Run it with nothing else running.
// A picture is read back by macOS's own decoder, which neither encoder wrote, and set against the paint before it was pressed (the method of design/the-painted-chart/measure/own-encoder/measure.ts). Distance is in dB: higher is nearer the paint. Bytes are the picture's own; "in the sheet" is what they come to written inside it.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { encodeJpeg as trial } from "../../../design/the-painted-chart/measure/own-encoder/encode.ts";
import { encodeJpeg as shipped } from "../../../src/render/paint/jpeg.ts";
import type { Painting } from "../../../src/render/paint/paint.ts";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { DEEPEST, LOOK_IDS } from "../mock/charts-list.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT } from "../mock/out-root.ts";
import { pictureOf } from "../mock/picture.ts";
import { extraOf, planSheet, type SheetPlan } from "../mock/sheet.ts";
import { closeUp, ENVIRONS, worldOf } from "../mock/worlds.ts";

const dir = mkdtempSync(join(tmpdir(), "1616-press-"));
export function decoded(jpg: Uint8Array, w: number, h: number): Uint8Array {
  const a = join(dir, "a.jpg"), b = join(dir, "a.bmp");
  writeFileSync(a, jpg);
  execFileSync("sips", ["-s", "format", "bmp", a, "--out", b], { stdio: "ignore" });
  const f = readFileSync(b), at = f.readUInt32LE(10), bw = f.readInt32LE(18), bh = f.readInt32LE(22), bpp = f.readUInt16LE(28) / 8, stride = Math.ceil((bw * bpp) / 4) * 4;
  if (bw !== w || Math.abs(bh) !== h) throw new Error(`decoded ${bw}x${bh}, wanted ${w}x${h}`);
  const out = new Uint8Array(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = at + (bh > 0 ? h - 1 - y : y) * stride + x * bpp, o = (y * w + x) * 3; out[o] = f[s + 2]!; out[o + 1] = f[s + 1]!; out[o + 2] = f[s]!; }
  return out;
}
const db = (a: ArrayLike<number>, b: ArrayLike<number>): number => { let sum = 0; for (let i = 0; i < a.length; i++) { const d = a[i]! - b[i]!; sum += d * d; } return +(10 * Math.log10((255 * 255 * a.length) / sum)).toFixed(2); };
const timed = <T>(n: number, f: () => T): [T, number] => { let r!: T; const all: number[] = []; for (let i = 0; i < n; i++) { const t = performance.now(); r = f(); all.push(performance.now() - t); } return [r, Math.round(all.sort((a, b) => a - b)[n >> 1]!)]; };
/** The window of a picture, in its own dots, where half colour moves it furthest from full colour. */
function worstWindow(a: Uint8Array, b: Uint8Array, w: number, h: number, ww: number, wh: number): { x: number; y: number; mean: number } {
  const step = 25, gw = Math.floor(w / step), gh = Math.floor(h / step), cell = new Float64Array(gw * gh);
  for (let y = 0; y < gh * step; y++) for (let x = 0; x < gw * step; x++) { const o = (y * w + x) * 3; cell[Math.floor(y / step) * gw + Math.floor(x / step)]! += Math.abs(a[o]! - b[o]!) + Math.abs(a[o + 1]! - b[o + 1]!) + Math.abs(a[o + 2]! - b[o + 2]!); }
  const cw = Math.round(ww / step), ch = Math.round(wh / step); let best = { x: 0, y: 0, mean: -1 };
  for (let y = 5; y + ch < gh - 5; y++) for (let x = 5; x + cw < gw - 5; x++) { let s = 0; for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) s += cell[(y + j) * gw + x + i]!; const mean = s / (cw * ch * step * step * 3); if (mean > best.mean) best = { x: x * step, y: y * step, mean: +mean.toFixed(2) }; }
  return best;
}
const SHEETS: ReadonlyArray<readonly [string, () => SheetPlan]> = [
  ...LOOK_IDS.map((l) => [`42-${l}`, () => planSheet(worldOf(42), LOOKS[l], { dress: DRESSES.brush, key: "vellum" })] as const),
  ...[61, 47, 34].map((s) => [`${s}-deep`, () => planSheet(worldOf(s), LOOKS.deep, { dress: DRESSES.brush, key: "vellum" })] as const),
  ["34-close", () => planSheet(closeUp(ENVIRONS["34-close"]).world, LOOKS.deep, { dress: DRESSES.brush, key: "vellum", zoom: ENVIRONS["34-close"].zoom })],
  ["42-deepest", () => planSheet(closeUp(DEEPEST).world, LOOKS.deep, { dress: DRESSES.brush, key: "vellum", zoom: DEEPEST.zoom })],
];
type Row = { sheet: string; arm: string; bytes: number; paint?: number; press: number; db: number };
const rows: Row[] = [], where: Record<string, unknown> = {};
for (const [id, make] of SHEETS) {
  const plan = make(), reading = readSheet({ world: plan.world, proj: plan.proj, coast: plan.coast, names: plan.names }), at = (scale: number, n: number): [Painting, number] => timed(n, () => pictureOf(reading, plan.look, plan.zoom, scale, extraOf(plan)));
  const measure = (arm: string, p: Painting, press: (p: Painting) => Uint8Array, paint?: number): Uint8Array => { const [jpg, ms] = timed(5, () => press(p)), back = decoded(jpg, p.w, p.h); rows.push({ sheet: id, arm, bytes: jpg.length, ...(paint === undefined ? {} : { paint }), press: ms, db: db(p.rgb, back) }); return back; };
  const [p, ms] = at(1.5, 3);
  measure("ours, 1.5 times, quality 80", p, (q) => shipped(q, 80), ms);
  for (const q of [70, 90]) measure(`ours, 1.5 times, quality ${q}`, p, (r) => shipped(r, q));
  const full = measure("trial, full colour, quality 80", p, (q) => trial(q, 80)), half = measure("trial, half colour, quality 80", p, (q) => trial(q, 80, true));
  where[id] = { px: [p.w, p.h], fullToHalf: db(full, half), worst: worstWindow(full, half, p.w, p.h, 275, 200) };
  for (const s of [1, 2]) { const [r, t] = at(s, 3); measure(`ours, ${s} times, quality 80`, r, (q) => shipped(q, 80), t); }
  console.log(id, JSON.stringify(where[id]));
}
writeFileSync(`${OUT}/data/fineness.json`, JSON.stringify({ rows, where }));
const arms = [...new Set(rows.map((r) => r.arm))];
const line = (r: Row): string => `  ${r.arm.padEnd(34)} ${(r.bytes / 1000).toFixed(0).padStart(5)} kB, ${((r.bytes * 4) / 3 / 1000).toFixed(0).padStart(5)} in the sheet, ${r.db.toFixed(2)} dB, ${r.paint === undefined ? "" : `paint ${r.paint} ms, `}press ${r.press} ms`;
writeFileSync(`${OUT}/data/fineness.txt`, [`Node ${process.version}. Times are the middle one of three for the paint and of five for the press.`, ...SHEETS.flatMap(([id]) => [`${id}, where half colour moves it most: ${JSON.stringify(where[id])}`, ...arms.map((a) => line(rows.find((r) => r.sheet === id && r.arm === a)!))]),
  "half colour against full, both by the trial encoder, over the eight sheets:", ...SHEETS.map(([id]) => { const f = rows.find((r) => r.sheet === id && r.arm.startsWith("trial, full"))!, h = rows.find((r) => r.sheet === id && r.arm.startsWith("trial, half"))!, o = rows.find((r) => r.sheet === id && r.arm === "ours, 1.5 times, quality 80")!; return `  ${id}: ${(100 - (100 * h.bytes) / f.bytes).toFixed(1)}% lighter, ${(f.db - h.db).toFixed(2)} dB further from the paint; the trial's full colour against the shipped encoder's: ${f.bytes - o.bytes >= 0 ? "+" : ""}${f.bytes - o.bytes} bytes, ${(f.db - o.db).toFixed(2)} dB`; }), ""].join("\n"));
