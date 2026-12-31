// Item 4: the colours the field layer lays on each "steps aside" sheet beside the colours its key names; then one table over every land cell, antique, aside and beneath against one truth (the key swatch nearest the aside pixel, CIE76).
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { worldOf } from "../../1616/mock/worlds.ts";
import { createProjection, marginFor } from "../../../src/render/transform.ts";
const D = "/Users/ahl/CodeProjects/Vellum/out/1616-plates/data", CH = "/Users/ahl/CodeProjects/Vellum/out/1616/charts", PX = "/private/tmp/claude-501/s/966721801775/scratchpad/1616-plates-px";
const world = worldOf(42), proj = createProjection(world.elev.w, world.elev.h, 1500, marginFor(1500));
type Lab = [number, number, number];
const lab = (r: number, g: number, b: number): Lab => { const [R, G, B] = [r, g, b].map((v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }) as Lab; const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116); const X = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047), Y = f(0.2126 * R + 0.7152 * G + 0.0722 * B), Z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
const de = (a: Lab, b: Lab) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const prior = readFileSync(`${D}/themes.txt`, "utf8").split("\nKEY AGAINST FIELD")[0]!;
const out = ["", "KEY AGAINST FIELD: distinct fills in #layer-field of each aside sheet, and how many of them the key shows"];
const raw = (id: string) => execFileSync("magick", [`${PX}/th-${id}.png`, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
const table = ["", "ONE TABLE, every land cell of the grid: distance from the truth swatch (median/90th CIE76) and share nearer another swatch"];
for (const t of ["vegetation", "climate", "moisture", "population"]) for (const l of ["bright", "deep"]) {
  const hexes = [...new RegExp(`${l} ${t}: \\d+ pixels, swatches \\d+ \\(([^)]*)\\)`).exec(prior)![1]!.matchAll(/(#[0-9a-f]{6})/g)].map((m) => m[1]!);
  const svg = readFileSync(`${CH}/42-${l}-${t}-aside.svg`, "utf8");
  const field = /<g id="layer-field"[\s\S]*?<\/g>\s*<\/g>/.exec(svg)?.[0] ?? /<g id="layer-field"[\s\S]*?<\/g>/.exec(svg)![0];
  const fills = [...new Set([...field.matchAll(/<rect [^>]*fill="(#[0-9a-f]{6})"/g)].map((m) => m[1]!))];
  out.push(`${l} ${t}: field fills ${fills.length} (${fills.join(" ")}); key swatches ${hexes.length} (${hexes.join(" ")}); field fills the key does not show: ${fills.filter((f) => !hexes.includes(f)).length}`);
  const sw = hexes.map((h) => { const n = parseInt(h.slice(1), 16); return lab(n >> 16, (n >> 8) & 255, n & 255); });
  const near = (c: Lab) => sw.reduce((m, s, i) => (de(c, s) < de(c, sw[m]!) ? i : m), 0);
  const imgs = { antique: raw(`42-antique-${t}`), aside: raw(`42-${l}-${t}-aside`), beneath: raw(`42-${l}-${t}-beneath`) };
  const dist: Record<string, number[]> = { antique: [], aside: [], beneath: [] }, wrong: Record<string, number> = { antique: 0, aside: 0, beneath: 0 };
  let land = 0;
  for (let gy = 0; gy < world.elev.h; gy++) for (let gx = 0; gx < world.elev.w; gx++) {
    if (world.elev.data[gx + gy * world.elev.w]! <= world.seaLevel) continue;
    const i = (Math.round(proj.py(gy)) * 1500 + Math.round(proj.px(gx))) * 3;
    const truth = near(lab(imgs.aside[i]!, imgs.aside[i + 1]!, imgs.aside[i + 2]!)); land++;
    for (const [k, b] of Object.entries(imgs)) { const c = lab(b[i]!, b[i + 1]!, b[i + 2]!); dist[k]!.push(de(c, sw[truth]!)); if (near(c) !== truth) wrong[k]!++; }
  }
  table.push(`${l} ${t} | ${Object.keys(imgs).map((k) => { const s = dist[k]!.sort((a, b) => a - b); return `${k} ${s[s.length >> 1]!.toFixed(1)}/${s[Math.floor(s.length * 0.9)]!.toFixed(1)}, ${((100 * wrong[k]!) / land).toFixed(0)}%`; }).join(" | ")}`);
}
writeFileSync(`${D}/themes.txt`, prior + "\n" + out.join("\n") + "\n" + table.join("\n") + "\n");
console.log(out.join("\n") + table.join("\n"));
