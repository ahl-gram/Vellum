// What of a covered mark can still be picked out through a thinned panel: shot with and without the marks, against the same sheet with the panel moved away.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
const D = "/private/tmp/claude-501/s/966721801775/scratchpad/rr/under", C = "/Users/ahl/CodeProjects/Vellum/out/1616-second/charts"; mkdirSync(D, { recursive: true });
const sets: Array<[string, string[]]> = [["34-close", ["Gor", "Tatgan"]], ["61", ["Nairza"]], ["34", ["Duugbalik", "Tengkebalik"]]];
const HIDE = `document.querySelectorAll("g.settlement > *").forEach(e=>e.style.display="none")`;
const PROBE = `JSON.stringify({m:[...document.querySelectorAll("g.settlement")].map(g=>{const b=[...g.querySelectorAll("*")].filter(e=>!["text","tspan","title","g"].includes(e.tagName)).map(e=>e.getBoundingClientRect()).filter(r=>r.width);return b.length?{n:g.getAttribute("data-name"),b:[Math.min(...b.map(r=>r.left)),Math.min(...b.map(r=>r.top)),Math.max(...b.map(r=>r.right)),Math.max(...b.map(r=>r.bottom))]}:null}).filter(Boolean),p:["cartouche","scalebar","legend"].map(k=>{const g=document.querySelector("#layer-"+k);if(!g)return null;const r=[...g.querySelectorAll("rect[stroke]")].map(e=>e.getBoundingClientRect()).sort((a,b)=>b.width*b.height-a.width*a.height)[0]||g.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]}).filter(Boolean)})`;
const shots: any[] = [];
for (const [s] of sets) for (const w of ["through", "move"]) { copyFileSync(`${C}/${s}-${w}.svg`, `${D}/${s}-${w}.svg`); for (const bare of [false, true]) shots.push({ url: `/${s}-${w}.svg`, width: 1500, height: 1158, mobile: false, waitMs: 1000, ...(bare ? { script: HIDE, scriptWaitMs: 250 } : { probe: PROBE }), out: `${D}/${s}-${w}${bare ? "-bare" : ""}.png` }); }
const res: any[] = []; for (let i = 0; i < shots.length; i += 4) res.push(...(await shootAll(shots.slice(i, i + 4), { site: D })));
const geo: Record<string, any> = {}; res.forEach((r, i) => { if (r.probe) geo[shots[i].url.slice(1, -4)] = JSON.parse(typeof r.probe === "string" ? r.probe : JSON.stringify(r.probe)); });
const rgb = (n: string) => execFileSync("magick", [`${D}/${n}.png`, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
const lin = (v: number) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
const L = (m: Buffer, i: number) => 0.2126 * lin(m[i * 3]!) + 0.7152 * lin(m[i * 3 + 1]!) + 0.0722 * lin(m[i * 3 + 2]!);
for (const [s, names] of sets) for (const name of names) {
  const g = geo[`${s}-through`], m = g.m.find((q: any) => q.n.startsWith(`${name} (`));
  const inter = (p: number[]) => [Math.max(p[0]!, m.b[0]), Math.max(p[1]!, m.b[1]), Math.min(p[2]!, m.b[2]), Math.min(p[3]!, m.b[3])];
  const over = g.p.map(inter).filter((q: number[]) => q[2]! > q[0]! && q[3]! > q[1]!).sort((a: number[], b: number[]) => (b[2]! - b[0]!) * (b[3]! - b[1]!) - (a[2]! - a[0]!) * (a[3]! - a[1]!))[0];
  if (!over) { console.log(s, name, "not covered"); continue; }
  const count = (w: string) => { const a = rgb(`${s}-${w}`), b = rgb(`${s}-${w}-bare`); let n = 0, most = 1; for (let y = Math.floor(over[1]); y < Math.ceil(over[3]); y++) for (let x = Math.floor(over[0]); x < Math.ceil(over[2]); x++) { const i = y * 1500 + x; if (Math.max(...[0, 1, 2].map((c) => Math.abs(a[i * 3 + c]! - b[i * 3 + c]!))) <= 6) continue; const p = L(a, i), q = L(b, i), r = (Math.max(p, q) + 0.05) / (Math.min(p, q) + 0.05); most = Math.max(most, r); if (r >= 1.5) n++; } return { n, most }; };
  const t = count("through"), c = count("move");
  console.log(s, name, "covered", (((over[2] - over[0]) * (over[3] - over[1])) / ((m.b[2] - m.b[0]) * (m.b[3] - m.b[1]))).toFixed(2), "of that part: through", t.n, "clear", c.n, "share", Math.round((100 * t.n) / c.n), "most", t.most.toFixed(2));
}
