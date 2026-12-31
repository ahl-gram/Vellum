// Issue #1616, A: how far each mark stands out from the land round it in the Explorer, painterly, inked and the first sitting's. node out/1616-second/probe/stand-out.ts ; writes data/stand-out.txt. On each sheet, for every mark: the contrast ratio between the lightest tenth of the dots in its keep-out box and the middling dot of the ring round it (names are left out of the ring by taking the middle one), and the share of its box that differs from that middling land by 1.5 to 1 or more.
import { readFileSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { OUT, PX, SITE } from "../mock/out-root.ts";
import { pixels } from "./pixels.ts";
import { HEIGHT } from "./shots.ts";
const SETS = [["painterly", ""], ["inked", "-pen"], ["the first sitting's", "-first"]] as const, SHEETS = ["42-deep", "42-deepest"] as const, WIDTHS = [806, 1612] as const;
type Seat = { name: string; kind: string; box: [number, number, number, number] };
const lin = (v: number): number => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const ratio = (a: number, b: number): number => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), mid = (v: number[]): number => [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)]!;
const jobs = SHEETS.flatMap((s) => SETS.flatMap(([, d]) => WIDTHS.map((w) => ({ id: `${s}${d}`, w }))));
const res = await shootAll(jobs.map((j) => ({ url: `/out/1616-second/probe/inline.html#/out/1616-second/charts/${j.id}.svg,${j.w}`, width: j.w, height: Math.ceil((j.w * HEIGHT) / 1500), mobile: false, waitMs: 900, out: `${PX}/so-${j.id}-${j.w}.png` })), { site: SITE });
if (res.some((r) => r.http4xx.length || r.consoleErrors.length)) throw new Error("a sheet failed");
const lines: string[] = [];
for (const s of SHEETS) for (const w of WIDTHS) for (const [name, d] of SETS) {
  const pic = pixels(`${PX}/so-${s}${d}-${w}.png`), k = w / 1500, lum = (x: number, y: number): number => { const [r, g, b] = pic.at(x, y); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); };
  const seats = (JSON.parse(readFileSync(`${OUT}/data/charts/${s}${d}.json`, "utf8")) as { seats: Seat[] }).seats, by = new Map<string, Array<[number, number]>>();
  for (const q of seats) {
    const [bx, by0, bw, bh] = q.box.map((v) => v * k) as [number, number, number, number], x0 = Math.round(bx), y0 = Math.round(by0), x1 = Math.round(bx + bw), y1 = Math.round(by0 + bh), inside: number[] = [], ring: number[] = [], pad = Math.max(3, Math.round(4 * k));
    for (let y = Math.max(0, y0 - pad); y < Math.min(pic.h, y1 + pad); y++) for (let x = Math.max(0, x0 - pad); x < Math.min(pic.w, x1 + pad); x++) (x >= x0 && x < x1 && y >= y0 && y < y1 ? inside : ring).push(lum(x, y));
    const land = mid(ring), light = inside.sort((a, b) => b - a)[Math.floor(inside.length / 10)]!;
    by.set(q.kind, [...(by.get(q.kind) ?? []), [ratio(light, land), (100 * inside.filter((v) => ratio(v, land) >= 1.5).length) / inside.length]]);
  }
  lines.push(`${s}, ${w} dots, ${name}: ${[...by].map(([kind, v]) => `${kind} (${v.length}) ${mid(v.map((q) => q[0])).toFixed(1)} to 1, ${Math.round(mid(v.map((q) => q[1])))} in 100`).join("; ")}`);
}
writeFileSync(`${OUT}/data/stand-out.txt`, `For each kind, the middling mark: its light parts against the land round it, and how much of its box stands off that land.\n${lines.join("\n")}\n`);
console.log(lines.join("\n"));
