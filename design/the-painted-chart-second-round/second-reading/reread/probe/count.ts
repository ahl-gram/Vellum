// Plate reread of Issue #1616: every word of each sheet, measured as drawn in the browser. node my/count.ts world|close <from> <to> <out.jsonl>
import { appendFileSync, writeFileSync } from "node:fs";
import { findBrowser } from "../../../src/cli/raster.ts";
import { renderMap } from "../../../src/render/map-renderer.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor, quantizeCenter } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import type { World } from "../../../src/world/types.ts";
import { cleanup, start } from "../../../e2e/harness.ts";
import { freePorts } from "../../../scripts/shared/free-port.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { planSheet, sheetSvg } from "../mock/sheet.ts";
import { antiqueSheet } from "../mock/antique.ts";

const MEASURE = `(svgText)=>{document.body.style.margin=0;document.body.innerHTML=svgText;const svg=document.querySelector("svg");svg.style.cssText="position:absolute;left:0;top:0";
const norm=t=>{const c=t.cloneNode(true);c.querySelectorAll("title").forEach(x=>x.remove());return c.textContent.replace(/\\s+/g," ").trim().toUpperCase()};
const toUser=(M,x,y)=>[M.a*x+M.c*y+M.e,M.b*x+M.d*y+M.f];
const names=[];for(const t of svg.querySelectorAll("#map text")){if(t.closest("[aria-hidden=true]"))continue;const s=norm(t);if(!s||/^[\\d\\s.,]+$/.test(s)||s==="N")continue;const fs=parseFloat(getComputedStyle(t).fontSize),M=t.getScreenCTM(),quads=[];let first=null;
for(let i=0;i<t.getNumberOfChars();i++){let a,b,r;try{a=t.getStartPositionOfChar(i);b=t.getEndPositionOfChar(i);r=t.getRotationOfChar(i)*Math.PI/180}catch{continue}const nx=-Math.sin(r),ny=Math.cos(r);const q=[[a.x-nx*.68*fs,a.y-ny*.68*fs],[b.x-nx*.68*fs,b.y-ny*.68*fs],[b.x+nx*.18*fs,b.y+ny*.18*fs],[a.x+nx*.18*fs,a.y+ny*.18*fs]].map(([x,y])=>toUser(M,x,y));quads.push(q);if(!first)first=toUser(M,a.x,a.y)}
if(!quads.length)continue;const pts=[];for(const q of quads)for(let u=0;u<5;u++)for(let v=0;v<4;v++){const a=(u+.5)/5,b=(v+.5)/4;const p=[0,1].map(k=>(q[0][k]*(1-a)+q[1][k]*a)*(1-b)+(q[3][k]*(1-a)+q[2][k]*a)*b);pts.push(p)}
const own=t.closest("g[data-name]");names.push({t:s,quads,pts,at:first,own:own?own.getAttribute("data-name"):""})}
const R=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]};
const panels=[];for(const id of ["layer-cartouche","layer-scalebar","layer-legend","layer-compass"]){const g=svg.querySelector("#"+id);if(!g)continue;let best=null,A=0;if(id!=="layer-compass"&&id!=="layer-scalebar")for(const r of g.querySelectorAll("rect")){const s=r.getAttribute("stroke");if(!s||s==="none")continue;const b=R(r),a=(b[2]-b[0])*(b[3]-b[1]);if(a>A){A=a;best=b}}if(!best)best=R(g);panels.push({k:id.slice(6),b:best})}
const c=svg.querySelector("#map-clip rect");const clip=c?[+c.getAttribute("x"),+c.getAttribute("y"),+c.getAttribute("x")+ +c.getAttribute("width"),+c.getAttribute("y")+ +c.getAttribute("height")]:null;
const marks=[];for(const g of svg.querySelectorAll("#map g[data-name]")){const els=[...g.querySelectorAll("*")].filter(e=>!["text","tspan","title","textPath","g"].includes(e.tagName));if(!els.length)continue;const bs=els.map(R).filter(b=>b[2]>b[0]);if(!bs.length)continue;marks.push({n:g.getAttribute("data-name"),b:[Math.min(...bs.map(b=>b[0])),Math.min(...bs.map(b=>b[1])),Math.max(...bs.map(b=>b[2])),Math.max(...bs.map(b=>b[3]))]})}
const inR=(p,b)=>p[0]>=b[0]&&p[0]<=b[2]&&p[1]>=b[1]&&p[1]<=b[3];
const inQ=(p,q)=>{let c=false;for(let i=0,j=3;i<4;j=i++){const[xi,yi]=q[i],[xj,yj]=q[j];if(yi>p[1]!==yj>p[1]&&p[0]<(xj-xi)*(p[1]-yi)/(yj-yi)+xi)c=!c}return c};
const frac=(pts,f)=>+(pts.filter(f).length/pts.length).toFixed(3);
const three=panels.filter(p=>p.k!=="compass"),comp=panels.find(p=>p.k==="compass");
const out=names.map((n,i)=>{const over=[];names.forEach((m,j)=>{if(i===j)return;const f=frac(n.pts,p=>m.quads.some(q=>inQ(p,q)));if(f>.15)over.push([m.t,f])});
return{t:n.t,at:n.at.map(v=>+v.toFixed(1)),under:frac(n.pts,p=>three.some(a=>inR(p,a.b))),by:three.filter(a=>n.pts.some(p=>inR(p,a.b))).map(a=>a.k),comp:comp?frac(n.pts,p=>inR(p,comp.b)):0,cut:clip?frac(n.pts,p=>!inR(p,clip)):0,over,mark:marks.filter(m=>m.n!==n.own).map(m=>[m.n,frac(n.pts,p=>inR(p,m.b))]).filter(x=>x[1]>.15)}});
return JSON.stringify({names:out,panels,clip,marks:marks.map(m=>({n:m.n,u:+Math.max(0,...three.map(a=>{const w=Math.min(a.b[2],m.b[2])-Math.max(a.b[0],m.b[0]),h=Math.min(a.b[3],m.b[3])-Math.max(a.b[1],m.b[1]);return w>0&&h>0?w*h/((m.b[2]-m.b[0])*(m.b[3]-m.b[1])):0})).toFixed(3)}))})}`;

const [mode, A, B, out] = process.argv.slice(2) as [string, string, string, string];
const [PORT, DPORT] = await freePorts();
const consoleErrors: string[] = [], http4xx: string[] = [];
const ctx = await start({ browser: findBrowser()!, SITE: import.meta.dirname, OUT: import.meta.dirname, PORT: PORT!, DPORT: DPORT!, PAGE: "about:blank", results: [], consoleErrors, http4xx, skippedGroups: [], skippedChecks: [] });
await ctx.send("Emulation.setDeviceMetricsOverride", { width: 1500, height: 1158, deviceScaleFactor: 1, mobile: false });
const measure = async (svg: string): Promise<unknown> => JSON.parse(await ctx.evaluate<string>(`(${MEASURE})(${JSON.stringify(svg.replace(/href="data:image[^"]*"/g, 'href=""'))})`));
async function read(w: World, meta: object, world: boolean): Promise<void> {
  const paint = (key: "vellum" | null, panels: "home" | "move"): string => sheetSvg(planSheet(w, LOOKS.deep, { dress: DRESSES.brush, key, panels }), "");
  const sheets: Record<string, string> = { today: renderMap(w, { style: "antique", legend: true }), home: paint("vellum", "home"), move: paint("vellum", "move") };
  if (mode === "antique") { const on = { style: "antique", arms: true, beasts: true } as const; const a: Record<string, string> = { today: renderMap(w, { style: "antique" }), todayB: renderMap(w, on), stay: antiqueSheet(w, { marks: "pictures", rule: "stay" }).svg, fall: antiqueSheet(w, { marks: "pictures", rule: "fall" }).svg }; const r: Record<string, unknown> = { ...meta }; for (const [k, s] of Object.entries(a)) r[k] = await measure(s); appendFileSync(out, `${JSON.stringify(r)}\n`); return; }
  if (world) Object.assign(sheets, { todayB: renderMap(w, { style: "antique", legend: true, beasts: true }), todayN: renderMap(w, { style: "antique" }), none: paint(null, "home") });
  const row: Record<string, unknown> = { ...meta };
  for (const [k, s] of Object.entries(sheets)) row[k] = await measure(s);
  appendFileSync(out, `${JSON.stringify(row)}\n`);
}
writeFileSync(out, "");
for (let seed = +A; seed <= +B; seed++) {
  const whole = generateWorld(defaultRecipe(seed));
  if (mode === "world" || mode === "antique") { await read(whole, { seed }, true); continue; }
  const great = new Set(whole.realms.seats);
  for (let band = 1; band < LOD_BANDS.length; band++) {
    const seen = new Set<string>(), size = LOD_BANDS[band]!.sizeUV;
    for (const [i, s] of whole.settlements.entries()) {
      const theirs = s.kind === "capital" || s.kind === "town" || great.has(i);
      const q = quantizeCenter(s.x / (whole.elev.w - 1), s.y / (whole.elev.h - 1), size), win = lodWindowFor(q.cx, q.cy, size), key = JSON.stringify(win);
      if (!theirs || seen.has(key)) continue;
      seen.add(key);
      const w = generateRegionWorld(whole, { window: win, gridW: LOD_BANDS[band]!.gridW, gridH: LOD_BANDS[band]!.gridH, title: regionTitle(whole, win), detail: true });
      await read(w, { seed, band, at: `${q.cx} ${q.cy}` }, false);
    }
  }
}
if (consoleErrors.length) console.log("errors", consoleErrors.slice(0, 5));
cleanup();
process.exit(0);
