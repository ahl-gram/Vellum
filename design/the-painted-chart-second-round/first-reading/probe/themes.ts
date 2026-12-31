// Item 4, from pixels alone. Truth for a pixel is the swatch the "steps aside" sheet shows there; then how far each arm's pixel stands from that swatch (CIEDE2000), and whether it stands nearer another.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", DIR = `${ROOT}/out/1616-plates`, PX = "/private/tmp/claude-501/s/966721801775/scratchpad/1616-plates-px";
const THEMES = ["vegetation", "climate", "moisture", "population"];
// shot with letters and marks hidden, so only land colour, lines and washes remain
const HIDE = `const c=document.createElement("style");c.textContent="svg text{visibility:hidden!important} #layer-settlements,#layer-roads,#layer-realm-borders,#layer-realm-bands,#layer-realms{display:none!important}";document.head.append(c)`;
const ids = THEMES.flatMap((t) => [`42-antique-${t}`, ...["bright", "deep"].flatMap((l) => [`42-${l}-${t}-aside`, `42-${l}-${t}-beneath`])]);
const res = await shootAll(ids.map((id) => ({ url: `/out/1616-plates/probe/inline.html#/out/1616/charts/${id}.svg,1500`, width: 1500, height: 1158, mobile: false, waitMs: 900, script: HIDE, scriptWaitMs: 250, probe: `JSON.stringify([...document.querySelectorAll("#layer-legend rect")].map(r=>({x:r.x.baseVal.value,y:r.y.baseVal.value,w:r.width.baseVal.value,h:r.height.baseVal.value,f:r.getAttribute("fill")})))`, out: `${PX}/th-${id}.png` })), { site: ROOT });
for (const r of res) if (r.http4xx.length || r.consoleErrors.length) console.log(r.url, r.http4xx, r.consoleErrors);
const raw = (id: string) => execFileSync("magick", [`${PX}/th-${id}.png`, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
type Lab = [number, number, number];
const lab = (r: number, g: number, b: number): Lab => { const [R, G, B] = [r, g, b].map((v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }) as Lab; const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116); const X = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047), Y = f(0.2126 * R + 0.7152 * G + 0.0722 * B), Z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
const de2000 = (a: Lab, b: Lab) => { const [L1, a1, b1] = a, [L2, a2, b2] = b; const rad = Math.PI / 180; const C = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2, G = 0.5 * (1 - Math.sqrt(C ** 7 / (C ** 7 + 25 ** 7))); const p1 = (1 + G) * a1, p2 = (1 + G) * a2, C1 = Math.hypot(p1, b1), C2 = Math.hypot(p2, b2); const h = (x: number, y: number) => ((Math.atan2(y, x) / rad) + 360) % 360; const h1 = h(p1, b1), h2 = h(p2, b2); let dh = h2 - h1; if (C1 * C2 === 0) dh = 0; else if (dh > 180) dh -= 360; else if (dh < -180) dh += 360; const dL = L2 - L1, dC = C2 - C1, dH = 2 * Math.sqrt(C1 * C2) * Math.sin((dh / 2) * rad); const Lm = (L1 + L2) / 2, Cm = (C1 + C2) / 2; let hm = h1 + h2; if (C1 * C2 !== 0) hm = Math.abs(h1 - h2) > 180 ? (h1 + h2 < 360 ? (h1 + h2 + 360) / 2 : (h1 + h2 - 360) / 2) : (h1 + h2) / 2; const T = 1 - 0.17 * Math.cos((hm - 30) * rad) + 0.24 * Math.cos(2 * hm * rad) + 0.32 * Math.cos((3 * hm + 6) * rad) - 0.2 * Math.cos((4 * hm - 63) * rad); const SL = 1 + (0.015 * (Lm - 50) ** 2) / Math.sqrt(20 + (Lm - 50) ** 2), SC = 1 + 0.045 * Cm, SH = 1 + 0.015 * Cm * T; const RT = -Math.sin(60 * Math.exp(-(((hm - 275) / 25) ** 2)) * rad) * 2 * Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)); return Math.sqrt((dL / SL) ** 2 + (dC / SC) ** 2 + (dH / SH) ** 2 + RT * (dC / SC) * (dH / SH)); };
const hex = (s: string): Lab | null => { const m = /^#([0-9a-f]{6})$/i.exec(s); if (!m) return null; const n = parseInt(m[1]!, 16); return lab(n >> 16, (n >> 8) & 255, n & 255); };
const out: string[] = ["chart 42, pure-fill pixels (aside within 2 of a key swatch, 5 by 5 flat, panels excluded). de = CIEDE2000 from the pixel's own swatch: median / 90th percentile; wrong = nearer another swatch of the key"];
const q = (a: number[], f: number) => a[Math.min(a.length - 1, Math.floor(a.length * f))]!;
for (const t of THEMES) for (const l of ["bright", "deep"]) {
  const aside = `42-${l}-${t}-aside`;
  const i0 = ids.indexOf(aside), rects = JSON.parse(res[i0]!.probe!) as any[];
  const sw = [...new Set(rects.filter((r) => r.w > 25 && r.w < 40 && r.h > 15 && r.h < 25 && /^#/.test(r.f ?? "")).map((r) => r.f as string))];
  const labs = sw.map((s) => hex(s)!);
  const A = raw(aside), B = raw(`42-${l}-${t}-beneath`), Ant = raw(`42-antique-${t}`);
  const W = 1500, H = 1158;
  const nearest = (c: Lab) => labs.reduce((m, s, i) => (de2000(c, s) < de2000(c, labs[m]!) ? i : m), 0);
  const stats = { aside: [] as number[], beneath: [] as number[], antique: [] as number[] }; const wrong = { aside: 0, beneath: 0, antique: 0 };
  const cache = new Map<number, [number, number]>();
  const truthOf = (i: number): number => { const key = (A[i]! << 16) | (A[i + 1]! << 8) | A[i + 2]!; let v = cache.get(key); if (!v) { const c = lab(A[i]!, A[i + 1]!, A[i + 2]!); const m = nearest(c); v = [m, de2000(c, labs[m]!)]; cache.set(key, v); } return v[1] < 2 ? v[0] : -1; };
  const boxes = rects.filter((r) => r.w > 100 && r.h > 100);
  let n = 0; const per = sw.map(() => 0);
  for (let y = 40; y < H - 40; y += 3) for (let x = 40; x < W - 40; x += 3) {
    if (boxes.some((r) => x >= r.x - 4 && x <= r.x + r.w + 4 && y >= r.y - 4 && y <= r.y + r.h + 4)) continue;
    const i = (y * W + x) * 3, truth = truthOf(i);
    if (truth < 0) continue;
    let flat = true; for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2], [-2, -2], [2, 2]]) if (truthOf(((y + dy!) * W + x + dx!) * 3) !== truth) { flat = false; break; }
    if (!flat) continue;
    n++; per[truth]!++;
    for (const [name, buf] of [["aside", A], ["beneath", B], ["antique", Ant]] as const) { const c = lab(buf[i]!, buf[i + 1]!, buf[i + 2]!); stats[name].push(de2000(c, labs[truth]!)); if (nearest(c) !== truth) wrong[name]++; }
  }
  out.push(`${l} ${t}: ${n} pixels, swatches ${sw.length} (${sw.map((s, i) => `${s}:${per[i]}`).join(" ")})`);
  for (const k of ["aside", "beneath", "antique"] as const) { const s = stats[k].sort((a, b) => a - b); out.push(`   ${k}: de ${q(s, 0.5).toFixed(1)} / ${q(s, 0.9).toFixed(1)}; wrong ${((100 * wrong[k]) / n).toFixed(1)}%`); }
}
writeFileSync(`${DIR}/data/themes.txt`, out.join("\n") + "\n");
console.log(out.join("\n"));
