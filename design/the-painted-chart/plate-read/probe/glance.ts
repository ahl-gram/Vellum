import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { buildOgCard } from "../../../src/render/og-card.ts";
import { embeddedFaces } from "../../../scripts/build/build-og.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", OUT = ROOT + "/out/1611-plates";
const charts = ["today-42-antique", "42-bright", "42-deep", "42-limned", "42-storybook"], widths = [734, 435, 363, 120];
const COAST = `(()=>{const p=document.querySelector("#coast-line")||document.querySelector('path[id^="coast-"]');const L=p.getTotalLength(),o=[];for(let i=0;i<1500;i++){const s=L*(i+.5)/1500,a=p.getPointAtLength(s-1),b=p.getPointAtLength(s+1),m=p.getPointAtLength(s);const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;o.push([m.x,m.y,-dy/l,dx/l])}
const names=[...document.querySelectorAll("svg text")].filter(t=>t.getAttribute("aria-hidden")!=="true"&&t.textContent.trim()).map(t=>{const r=t.getBoundingClientRect();return{t:t.textContent.trim().replace(/\\s+/g," "),fs:parseFloat(getComputedStyle(t).fontSize),b:[r.left,r.top,r.right,r.bottom]}});return JSON.stringify({pts:o,names})})()`;
const hide = `const c=document.createElement("style");c.textContent="svg text{visibility:hidden!important}";document.head.append(c)`;
const mask = `const c=document.createElement("style");c.textContent="svg *{visibility:hidden!important} svg clipPath *, svg text,svg textPath,svg tspan{visibility:visible!important} svg text,svg textPath,svg tspan{fill:#fff!important;stroke:none!important;fill-opacity:1!important;opacity:1!important}";document.head.append(c)`;
const shots: any[] = [];
for (const c of charts) for (const w of widths) for (const [v, script] of [["plain", undefined], ["bg", hide], ["mask", mask]] as const) shots.push({ url: `/out/1611-plates/probe/inline.html#${c},${w}`, width: w, height: Math.ceil((w * 1157.931) / 1500), mobile: false, waitMs: 1500, ...(script ? { script, scriptWaitMs: 400 } : {}), ...(v === "plain" ? { probe: COAST } : {}), out: `${OUT}/stills/glance-${c}-${w}-${v}.png` });
const saved: any[] = process.env.REUSE ? JSON.parse(readFileSync(`${OUT}/data/glance-probes.json`, "utf8")) : [];
// the site's own preview card, built from each sheet by the repo's buildOgCard
const faces = await embeddedFaces();
for (const c of charts) { writeFileSync(`${OUT}/data/card-${c}.svg`, buildOgCard(readFileSync(`${ROOT}/out/1611/charts/${c}.svg`, "utf8"), { fontCss: faces })); shots.push({ url: `/out/1611-plates/data/card-${c}.svg`, width: 1200, height: 630, mobile: false, waitMs: 2500, out: `${OUT}/stills/card-${c}.png` }); }
const res = process.env.REUSE ? shots.map((x, i) => ({ probe: x.probe ? saved[i] : null })) : await shootAll(shots, { site: ROOT });
if (!process.env.REUSE) writeFileSync(`${OUT}/data/glance-probes.json`, JSON.stringify(res.map((r: any) => r.probe)));
const raw = (p: string) => execFileSync("magick", [p, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
const lin = (v: number) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (b: Buffer, i: number) => 0.2126 * lin(b[i]!) + 0.7152 * lin(b[i + 1]!) + 0.0722 * lin(b[i + 2]!);
const cr = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const med = (a: number[]) => a.sort((x, y) => x - y)[a.length >> 1]!;
for (const [i, r] of res.entries()) {
  if (!r.probe) continue;
  const [c, w] = shots[i].url.split("#")[1].split(","); const W = +w, H = shots[i].height, k = W / 1500;
  const P = JSON.parse(r.probe); const f = (v: string) => raw(`${OUT}/stills/glance-${c}-${W}-${v}.png`);
  const plain = f("plain"), bg = f("bg"), m = f("mask");
  const at = (x: number, y: number) => lum(bg, (Math.round(y) * W + Math.round(x)) * 3);
  const coast: number[] = [];
  for (const [x, y, nx, ny] of P.pts) { const off = Math.max(2, 4 * k); const ax = x * k + nx * off, ay = y * k + ny * off, bx = x * k - nx * off, by = y * k - ny * off; if (Math.min(ax, bx) < 0 || Math.max(ax, bx) > W - 1 || Math.min(ay, by) < 0 || Math.max(ay, by) > H - 1) continue; coast.push(cr(at(ax, ay), at(bx, by))); }
  const big = P.names.sort((a: any, b: any) => b.fs - a.fs).filter((n: any, j: number) => j < 6 || /Rahai|WOAKU|Woaku/.test(n.t));
  const rows = big.map((n: any) => { const px: number[] = []; for (let y = Math.max(0, Math.floor(n.b[1])); y < Math.min(H, n.b[3]); y++) for (let x = Math.max(0, Math.floor(n.b[0])); x < Math.min(W, n.b[2]); x++) { const j = y * W + x; if (m[j * 3]! > 40) px.push(j); }
    px.sort((a, b) => m[b * 3]! - m[a * 3]!); const core = px.slice(0, Math.max(1, Math.round(px.length * 0.3)));
    const ink = med(core.map((j) => lum(plain, j * 3))); const ring: number[] = []; const set = new Set(px.filter((j) => m[j * 3]! > 90)); for (const j of set) for (const d of [-1, 1, -W, W, -W - 1, -W + 1, W - 1, W + 1]) { const q = j + d; if (q >= 0 && q < W * H && m[q * 3]! < 30) ring.push(lum(plain, q * 3)); }
    const maxCov = px.length ? m[px[0]! * 3]! / 255 : 0;
    return `${n.t.slice(0, 20)} ${(n.fs * k).toFixed(1)}px ${core.length ? cr(med(core.map((j) => lum(plain, j * 3))), med(core.map((j) => lum(bg, j * 3)))).toFixed(1) : "-"}:1 edge${ring.length ? cr(ink, med(ring)).toFixed(1) : "-"}`; });
  const sorted = [...coast].sort((a, b) => a - b);
  console.log(`${c} ${W}w coast med ${med(coast).toFixed(2)} (share>=1.5: ${(coast.filter((v) => v >= 1.5).length / coast.length).toFixed(2)}) | ${rows.join(" | ")}`);
}
