// Plate read of Issue #1616. Round one's measure (design/the-painted-chart/plate-read/probe/letters.ts + analyse.ts), its arithmetic unchanged; two further masks beside its own.
// node out/1616-plates/probe/letters.ts <jobs.json>   jobs: [{id, url, widths}] ; writes data/letters/<id>.json
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";

const ROOT = "/Users/ahl/CodeProjects/Vellum";
const OUT = `${ROOT}/out/1616-second-plates/reread/data/letters${process.env.FAR ? "-far" : ""}`;
const PX = "/private/tmp/claude-501/s/966721801775/scratchpad/px";
const H0 = 1157.9310344827586;
const OBST = "#layer-settlements :not(text):not(g):not(tspan):not(.seat-halo), #layer-hand use, .vellum-arms, #layer-bestiary path, #layer-bestiary use, #sea-ship, #layer-compass :not(text):not(g)";
const MARKS = "#layer-settlements :not(text):not(g):not(tspan):not(.seat-halo)";
const only = (sel: string, bg: string) => `(()=>{const svg=document.querySelector("svg");const keep=new Set(svg.querySelectorAll(${JSON.stringify(sel)}));const walk=e=>{if(/^(defs|clipPath|title|style)$/.test(e.tagName))return;if(keep.has(e))return;if([...keep].some(k=>e.contains(k))){for(const c of e.children)walk(c);return}e.style.display="none"};for(const c of svg.children)walk(c);document.documentElement.style.background=document.body.style.background="${bg}"})()`;
const css = (r: string) => `const c=document.createElement("style");c.textContent=${JSON.stringify(r)};document.head.append(c)`;
const BG = css("svg text{visibility:hidden!important}");
const HIDE = "svg *{visibility:hidden!important} svg clipPath *, svg text,svg textPath,svg tspan{visibility:visible!important} svg text,svg textPath,svg tspan{fill:#fff!important;stroke:none!important;fill-opacity:1!important;opacity:1!important}";
const MASK = css(HIDE);
const ONCE = css(HIDE + " svg text[aria-hidden],svg text[aria-hidden] *{visibility:hidden!important}");
/** The letter as a reader sees it: the glyph plus any stroke in the letter's own ink (limned's body, the small print's thickening). */
const DRAWN = `${css(HIDE + " svg text[aria-hidden],svg text[aria-hidden] *{visibility:hidden!important}")};for(const t of document.querySelectorAll("svg text")){const f=t.getAttribute("fill"),s=t.getAttribute("stroke");if(f&&f!=="none"&&f===s){t.style.setProperty("visibility","visible","important");t.style.setProperty("stroke","#fff","important");for(const c of t.querySelectorAll("*")){c.style.setProperty("visibility","visible","important");c.style.setProperty("stroke","#fff","important")}}}`;
const GEO = `(()=>{const svg=document.querySelector("svg");
const names=[...svg.querySelectorAll("text")].filter(t=>t.getAttribute("aria-hidden")!=="true"&&t.textContent.trim()&&!t.closest("defs,symbol")).map(t=>{const cs=getComputedStyle(t);const fs=parseFloat(cs.fontSize);const M=t.getScreenCTM();const sc=Math.hypot(M.a,M.b);const quads=[];
 const n=t.getNumberOfChars();for(let i=0;i<n;i++){let a,b,r;try{a=t.getStartPositionOfChar(i);b=t.getEndPositionOfChar(i);r=t.getRotationOfChar(i)*Math.PI/180}catch{continue}
  const nx=-Math.sin(r),ny=Math.cos(r);quads.push([[a.x-nx*.72*fs,a.y-ny*.72*fs],[b.x-nx*.72*fs,b.y-ny*.72*fs],[b.x+nx*.2*fs,b.y+ny*.2*fs],[a.x+nx*.2*fs,a.y+ny*.2*fs]].map(([x,y])=>[M.a*x+M.c*y+M.e,M.b*x+M.d*y+M.f]))}
 return{t:t.textContent.trim().replace(/\\s+/g," "),layer:(t.closest("[id^=layer-]")||{}).id||"",fs:fs*sc,fill:cs.fill,quads}});
const box=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]};
const obst=[];for(const [k,sel] of [["mark",${JSON.stringify(MARKS)}],["arms",".vellum-arms"],["beast","#layer-bestiary > g > path, #layer-bestiary > g > g"],["ship","#sea-ship"],["compass","#layer-compass"]])for(const e of svg.querySelectorAll(sel))obst.push({k,b:box(e),id:(e.closest("[data-name]")||e).getAttribute("data-name")||e.getAttribute("href")||""});
const panels=[];for(const [k,sel] of [["title panel","#layer-cartouche > rect"],["scale bar","#layer-scalebar > rect"],["key","#layer-legend > rect"]]){const e=svg.querySelector(sel);if(e)panels.push({k,b:box(e)})}
return JSON.stringify({names,obst,panels})})()`;

const raw = (p: string): Buffer => execFileSync("magick", [p, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
const lin = (v: number) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (b: Buffer, i: number) => 0.2126 * lin(b[i]!) + 0.7152 * lin(b[i + 1]!) + 0.0722 * lin(b[i + 2]!);
const cr = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const q = (a: number[], f: number) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * f))]! : NaN; };
const med = (a: number[]) => (a.length ? +q(a, 0.5).toFixed(2) : null);
const inPoly = (x: number, y: number, p: number[][]) => { let inside = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i] as [number, number], [xj, yj] = p[j] as [number, number]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside; } return inside; };
const RING: Record<number, [number, number]> = process.env.FAR ? { 806: [2, 2], 1500: [3, 4], 1612: [3, 4] } : { 806: [1, 1], 1500: [1, 2], 1612: [1, 2] };

function read(g: any, W: number, f: (v: string) => Buffer, by: string) {
  const k = W / 1500, H = Math.ceil((W * H0) / 1500);
  const plain = f("plain"), bg = f("bg"), mask = f(by);
  const marks = W === 1500 ? { all: [f("ob0"), f("ob1")], town: [f("mk0"), f("mk1")] } : null;
  const cov = (i: number) => mask[i * 3]! / 255;
  const on = (pair: Buffer[], i: number) => 1 - (pair[1]![i * 3 + 1]! - pair[0]![i * 3 + 1]!) / 255 > 0.5;
  const [lo, hi] = RING[W]!;
  return g.names.map((n: any) => {
    const px = new Set<number>();
    for (const quad of n.quads) {
      const p = quad.map(([x, y]: number[]) => [x! * k, y! * k]);
      const xs = p.map((v: number[]) => v[0]!), ys = p.map((v: number[]) => v[1]!);
      for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(H - 1, Math.ceil(Math.max(...ys))); y++) for (let x = Math.max(0, Math.floor(Math.min(...xs))); x <= Math.min(W - 1, Math.ceil(Math.max(...xs))); x++) if (inPoly(x + 0.5, y + 0.5, p)) px.add(y * W + x);
    }
    const inked = [...px].filter((i) => mask[i * 3]! > 20);
    let core = inked.filter((i) => mask[i * 3]! >= 191);
    if (core.length < 8) { const s = [...inked].sort((a, b) => mask[b * 3]! - mask[a * 3]!); core = s.slice(0, Math.max(8, s.length >> 2)); }
    const inkL = q(core.map((i) => lum(plain, i * 3)), 0.5);
    const set = new Set<number>();
    for (const i of inked) { const x = i % W, y = (i / W) | 0; for (let dy = -hi; dy <= hi; dy++) for (let dx = -hi; dx <= hi; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < H) set.add(Y * W + X); } }
    const ring = [...set].filter((j) => {
      if (cov(j) > 0.08) return false;
      const x = j % W, y = (j / W) | 0; let near = 99;
      for (let dy = -hi; dy <= hi; dy++) for (let dx = -hi; dx <= hi; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < H && cov(Y * W + X) > 0.3) near = Math.min(near, Math.max(Math.abs(dx), Math.abs(dy))); }
      return near >= lo && near <= hi;
    });
    const edge = med(ring.map((j) => cr(inkL, lum(plain, j * 3))));
    const body = inked.filter((i) => mask[i * 3]! > 75);
    let onAll = 0, onTown = 0; const hits: Record<string, number> = {}, town: Record<string, number> = {};
    if (marks) for (const i of body) {
      const vx = (i % W) / k, vy = ((i / W) | 0) / k;
      const find = (kind?: string) => g.obst.find((o: any) => (!kind || o.k === kind) && vx >= o.b[0] && vx <= o.b[2] && vy >= o.b[1] && vy <= o.b[3]);
      if (on(marks.all, i)) { onAll++; const o = find(); if (o) hits[`${o.k} ${o.id}`] = (hits[`${o.k} ${o.id}`] ?? 0) + 1; }
      if (on(marks.town, i)) { onTown++; const o = find("mark"); const key = o ? o.id : "?"; town[key] = (town[key] ?? 0) + 1; }
    }
    const home: Record<string, string> = { "title panel": "layer-cartouche", "scale bar": "layer-scalebar", key: "layer-legend" };
    const panel: Record<string, number> = {};
    for (const p of g.panels) { const u = body.filter((i) => { const vx = (i % W) / k, vy = ((i / W) | 0) / k; return vx >= p.b[0] && vx <= p.b[2] && vy >= p.b[1] && vy <= p.b[3]; }).length; if (u && n.layer !== home[p.k]) panel[p.k] = u; }
    const minx = Math.min(...n.quads.flat().map((v: number[]) => v[0])), maxx = Math.max(...n.quads.flat().map((v: number[]) => v[0])), miny = Math.min(...n.quads.flat().map((v: number[]) => v[1])), maxy = Math.max(...n.quads.flat().map((v: number[]) => v[1]));
    return { t: n.t, layer: n.layer, css: +(n.fs * k).toFixed(2), edge, ink: body.length, onAll, onTown, hits, town, panel, box: [minx, miny, maxx, maxy].map((v) => Math.round(v)) };
  });
}

const jobs: Array<{ id: string; url: string; widths: number[] }> = JSON.parse(readFileSync(process.argv[2]!, "utf8"));
mkdirSync(OUT, { recursive: true });
for (const job of jobs) {
  const file = (w: number, v: string) => `${PX}/${job.id}.${w}.${v}.png`;
  const variants = (w: number): Array<[string, string | undefined]> => [["plain", undefined], ["bg", BG], ["mask", MASK], ["once", ONCE], ["drawn", DRAWN], ...(w === 1500 ? ([["ob0", only(OBST, "#000")], ["ob1", only(OBST, "#fff")], ["mk0", only(MARKS, "#000")], ["mk1", only(MARKS, "#fff")]] as Array<[string, string]>) : [])];
  const widths = [1500, ...job.widths.filter((w) => w !== 1500)];
  const shots = widths.flatMap((w) => variants(w).map(([v, script]) => ({ url: `/out/1616-second-plates/probe/inline.html#${job.url},${w}`, width: w, height: Math.ceil((w * H0) / 1500), mobile: false, waitMs: 350, ...(script ? { script, scriptWaitMs: 150 } : {}), ...(v === "plain" && w === 1500 ? { probe: GEO } : {}), out: file(w, v) })));
  const res = await shootAll(shots, { site: ROOT });
  const bad = res.filter((r) => r.http4xx.length || r.consoleErrors.length);
  if (bad.length) console.log(job.id, "BAD", JSON.stringify(bad.map((r) => [r.http4xx, r.consoleErrors])));
  const geo = JSON.parse(res.find((r) => r.probe)!.probe!);
  const rows: any = {};
  for (const w of job.widths) {
    const cache = new Map<string, Buffer>();
    const f = (v: string) => cache.get(v) ?? cache.set(v, raw(file(w, v))).get(v)!;
    rows[w] = { mask: read(geo, w, f, "mask"), once: read(geo, w, f, "once"), drawn: read(geo, w, f, "drawn") };
  }
  writeFileSync(`${OUT}/${job.id}.json`, JSON.stringify(rows));
  for (const w of widths) for (const [v] of variants(w)) rmSync(file(w, v));
  console.log("read", job.id);
}
