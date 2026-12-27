// Issue #1611 round. node out/1611/mock/legible.ts : how every name stands against what is actually behind it. Two shots per chart, one with the lettering turned magenta to find its pixels, then the contrast of each name's ink with two rings round it: the near one is the name's own soft edge where it has one, the far one is the bare ground past that edge.
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { OUT_ROOT } from "./out-root.ts";
const tmp = join(dirname(fileURLToPath(import.meta.url)), "../bench");
writeFileSync(join(OUT_ROOT, "sheets/inline.html"), `<!doctype html><html lang="en"><meta charset="utf-8"><title>inline</title><link rel="icon" href="data:,"><style>body{margin:0}svg{display:block;width:1500px;height:auto}</style><script type="module">document.body.innerHTML=await (await fetch("../charts/"+location.hash.slice(1)+".svg")).text()</script></html>`);
const W = 3000;
const lum = (r: number, g: number, b: number): number => { const f = (v: number): number => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a: number, b: number): number => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const charts = ["today-42-antique", "today-42-topographic", "42-bright", "42-deep", "42-limned", "42-storybook", "42-winter", "42-hand", "61-bright", "47-bright", "34-bright", "34-close-deep", "61-close-bright"];
const BOXES = `JSON.stringify([...document.querySelectorAll("svg text")].filter(t=>{const s=getComputedStyle(t);return s.fill!=="none"&&(s.stroke==="none"||true)}).map(t=>{const b=t.getBoundingClientRect();return{t:t.textContent.trim(),x:b.x,y:b.y,w:b.width,h:b.height,s:parseFloat(getComputedStyle(t).fontSize)}}))`;
const base = (n: string): object => ({ url: `/out/1611/sheets/inline.html#${n}`, width: 1500, height: 1158, mobile: false, waitMs: 3500, clip: { x: 0, y: 0, width: 1500, height: 1158, scale: 2 }, probe: BOXES });
const shots = charts.flatMap((n) => [{ ...base(n), out: join(tmp, `leg-${n}.png`) }, { ...base(n), script: `const s=document.createElement("style");s.textContent="svg text, svg textPath, svg tspan{fill:#f0f !important}";document.head.append(s)`, out: join(tmp, `leg-${n}-m.png`) }]);
const results = await shootAll(shots as never, { site: "/Users/ahl/CodeProjects/Vellum" });
const px = (p: string): Buffer => execFileSync("magick", [p, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
for (const [c, name] of charts.entries()) {
  const plain = px(join(tmp, `leg-${name}.png`)), mark = px(join(tmp, `leg-${name}-m.png`));
  const seen = new Map<string, { t: string; x: number; y: number; w: number; h: number; s: number }>();
  for (const b of JSON.parse(results[c * 2]!.probe!) as Array<{ t: string; x: number; y: number; w: number; h: number; s: number }>) if (b.t && b.w > 0) seen.set(`${b.t}@${Math.round(b.x / 4)},${Math.round(b.y / 4)}`, b);
  const inked = (i: number): boolean => mark[i]! > 225 && mark[i + 1]! < 40 && mark[i + 2]! > 225;
  const rows: Array<{ name: string; mean: number; bare: number }> = [];
  for (const b of seen.values()) {
    const x0 = Math.max(12, Math.floor(b.x * 2) - 11), x1 = Math.min(W - 13, Math.ceil((b.x + b.w) * 2) + 11), y0 = Math.max(12, Math.floor(b.y * 2) - 11), y1 = Math.min(2303, Math.ceil((b.y + b.h) * 2) + 11);
    const ink: number[] = [], ring: number[] = [], far: number[] = [];
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const i = (y * W + x) * 3;
      if (inked(i)) { ink.push(lum(plain[i]!, plain[i + 1]!, plain[i + 2]!)); continue; }
      let near = 99;
      for (let dy = -11; dy <= 11; dy++) for (let dx = -11; dx <= 11; dx++) if (inked(((y + dy) * W + x + dx) * 3)) near = Math.min(near, Math.max(Math.abs(dx), Math.abs(dy)));
      if (near >= 2 && near <= 4) ring.push(lum(plain[i]!, plain[i + 1]!, plain[i + 2]!));
      if (near >= 8 && near <= 11) far.push(lum(plain[i]!, plain[i + 1]!, plain[i + 2]!));
    }
    if (ink.length < 30 || ring.length < 30 || far.length < 30) continue;
    for (const list of [ink, ring, far]) list.sort((p, q) => p - q);
    const I = ink[ink.length >> 1]!;
    rows.push({ name: b.t, mean: ratio(I, ring[ring.length >> 1]!), bare: ratio(I, far[far.length >> 1]!) });
  }
  rows.sort((p, q) => p.mean - q.mean);
  const bare = [...rows].sort((p, q) => p.bare - q.bare);
  console.log(`${name.padEnd(22)} against the bare ground: under 4.5:1 ${bare.filter((r) => r.bare < 4.5).length}, under 3:1 ${bare.filter((r) => r.bare < 3).length}, faintest five ${bare.slice(0, 5).map((r) => `${r.name} ${r.bare.toFixed(1)}`).join(", ")}`);
  console.log(`${name.padEnd(22)} ${String(rows.length).padStart(3)} names against their edge; typical ${rows[rows.length >> 1]!.mean.toFixed(1)}:1, faintest ${rows[0]!.mean.toFixed(1)}:1; under 4.5:1 ${rows.filter((r) => r.mean < 4.5).length}; faintest five: ${rows.slice(0, 5).map((r) => `${r.name} ${r.mean.toFixed(1)}`).join(", ")}`);
}
