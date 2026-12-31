// Item 4 again, ungated: every land cell of chart 42's grid, as the designer sampled (nearest swatch by CIE76), and how much of the aside sheet's land sits on a swatch at all.
import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { worldOf } from "../../1616/mock/worlds.ts";
import { createProjection, marginFor } from "../../../src/render/transform.ts";
const D = "/Users/ahl/CodeProjects/Vellum/out/1616-plates/data", PX = "/private/tmp/claude-501/s/966721801775/scratchpad/1616-plates-px";
const world = worldOf(42), proj = createProjection(world.elev.w, world.elev.h, 1500, marginFor(1500));
type Lab = [number, number, number];
const lab = (r: number, g: number, b: number): Lab => { const [R, G, B] = [r, g, b].map((v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }) as Lab; const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116); const X = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047), Y = f(0.2126 * R + 0.7152 * G + 0.0722 * B), Z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
const de = (a: Lab, b: Lab) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
import { readFileSync } from "node:fs";
const prior = readFileSync(`${D}/themes.txt`, "utf8");
const out = ["", "ALL LAND CELLS, aside beside today antique"];
for (const t of ["vegetation", "climate", "moisture", "population"]) for (const l of ["bright", "deep"]) {
  const sw = [...new RegExp(`${l} ${t}: \\d+ pixels, swatches \\d+ \\(([^)]*)\\)`).exec(prior)![1]!.matchAll(/(#[0-9a-f]{6})/g)].map((m) => { const n = parseInt(m[1]!.slice(1), 16); return lab(n >> 16, (n >> 8) & 255, n & 255); });
  const raw = (id: string) => execFileSync("magick", [`${PX}/th-${id}.png`, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
  const A = raw(`42-${l}-${t}-aside`), B = raw(`42-antique-${t}`);
  const near = (c: Lab) => sw.reduce((m, s, i) => (de(c, s) < de(c, sw[m]!) ? i : m), 0);
  let land = 0, wrong = 0, on = 0; const moved: number[] = []; const dA: number[] = [], dB: number[] = [];
  for (let gy = 0; gy < world.elev.h; gy++) for (let gx = 0; gx < world.elev.w; gx++) {
    if (world.elev.data[gx + gy * world.elev.w]! <= world.seaLevel) continue;
    const i = (Math.round(proj.py(gy)) * 1500 + Math.round(proj.px(gx))) * 3;
    const p = lab(A[i]!, A[i + 1]!, A[i + 2]!), q = lab(B[i]!, B[i + 1]!, B[i + 2]!);
    land++; if (de(p, sw[near(p)]!) < 2) on++; if (near(p) !== near(q)) wrong++; moved.push(de(p, q)); dA.push(de(p, sw[near(p)]!)); dB.push(de(q, sw[near(p)]!));
  }
  moved.sort((a, b) => a - b);
  dA.sort((a,b)=>a-b);dB.sort((a,b)=>a-b);out.push(`${l} ${t}: distance from the aside cell s nearest swatch, median/90th CIE76: aside ${dA[dA.length>>1]!.toFixed(1)}/${dA[Math.floor(dA.length*.9)]!.toFixed(1)}; antique ${dB[dB.length>>1]!.toFixed(1)}/${dB[Math.floor(dB.length*.9)]!.toFixed(1)}; antique reads as another swatch ${((100*wrong)/land).toFixed(0)}%`);
}
appendFileSync(`${D}/themes.txt`, out.join("\n") + "\n");
console.log(out.join("\n"));
