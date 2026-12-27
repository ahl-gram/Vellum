// The plate reader's own edge-width reading (soft.ts), run again on its stills.
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
const D = "/Users/ahl/CodeProjects/Vellum/out/1611-plates/stills/";
const shots = readdirSync(D).filter((f) => /^zoom-(coast|mountain|name)-[124]x-(full|paint)\.png$/.test(f)).map((f) => ({ out: D + f }));
const gray = (p: string) => { const [w, h] = execFileSync("magick", ["identify", "-format", "%w %h", p]).toString().split(" ").map(Number) as [number, number]; return { w, h, d: execFileSync("magick", [p, "-alpha", "off", "-colorspace", "gray", "-depth", "8", "gray:-"], { maxBuffer: 1 << 28 }) }; };
function widths(p: string, minAmp: number) { const { w, h, d } = gray(p); const out: number[] = []; const amps: number[] = [];
  for (const [n, m, at] of [[w, h, (i: number, j: number) => d[j * w + i]!], [h, w, (i: number, j: number) => d[i * w + j]!]] as const) for (let j = 0; j < m; j++) { let i = 0; while (i < n - 1) { const dir = Math.sign(at(i + 1, j) - at(i, j)); if (!dir) { i++; continue; } let e = i + 1; while (e < n - 1 && Math.sign(at(e + 1, j) - at(e, j)) === dir) e++; const a = at(i, j), amp = Math.abs(at(e, j) - a); if (amp >= minAmp) { const cross = (f: number) => { const t = a + dir * amp * f; for (let k = i; k < e; k++) { const u = at(k, j), v = at(k + 1, j); if ((t - u) * (t - v) <= 0 && u !== v) return k + (t - u) / (v - u); } return e; }; out.push(cross(0.9) - cross(0.1)); amps.push(amp); } i = e; } }
  out.sort((a, b) => a - b); return { n: out.length, p10: +(out[Math.floor(out.length * 0.1)] ?? 0).toFixed(2), median: +(out[out.length >> 1] ?? 0).toFixed(2), p90: +(out[Math.floor(out.length * 0.9)] ?? 0).toFixed(2) }; }
for (const s of shots) console.log(s.out.split("/").pop(), "amp>=60", JSON.stringify(widths(s.out, 60)), "amp>=120", JSON.stringify(widths(s.out, 120)));
