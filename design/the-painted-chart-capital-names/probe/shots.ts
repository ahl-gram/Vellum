// Issue #1616 (kept for Issue #1611). Round one's plate-reading probe (design/the-painted-chart/plate-read/probe/letters.ts), its measures unchanged and its paths repointed: one chart, inlined, shot plain, without its letters, as a mask of its letters, and as its marks alone on black and on white.
import { mkdirSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { OUT, PX, SITE } from "../mock/out-root.ts";

export type Chart = { readonly id: string; readonly url: string };
export const HEIGHT = 1157.9310344827586;
const OBST = "#layer-settlements :not(text):not(g):not(tspan):not(.seat-halo), .vellum-arms, #layer-bestiary path, #layer-bestiary use, #sea-ship, #layer-compass :not(text):not(g)";
const only = (bg: string): string => `(()=>{const svg=document.querySelector("svg");const keep=new Set(svg.querySelectorAll(${JSON.stringify(OBST)}));const walk=e=>{if(/^(defs|clipPath|title|style)$/.test(e.tagName))return;if(keep.has(e))return;if([...keep].some(k=>e.contains(k))){for(const c of e.children)walk(c);return}e.style.display="none"};for(const c of svg.children)walk(c);document.documentElement.style.background=document.body.style.background="${bg}"})()`;
const css = (rules: string): string => `const c=document.createElement("style");c.textContent=${JSON.stringify(rules)};document.head.append(c)`;
const NO_LETTERS = css("svg text,svg .fell-name,svg .fell-name *{visibility:hidden!important}");
/** Round one's own mask: it also draws the hidden copy that carries a painted name's soft shadow, so a painted letter reads a little fatter here than it is, and its contrast a little worse. */
const LETTERS = css("svg *{visibility:hidden!important} svg clipPath *, svg text,svg textPath,svg tspan,svg .fell-name,svg .fell-name *{visibility:visible!important} svg .fell-name g{fill:#fff!important;stroke:none!important;opacity:1!important} svg text,svg textPath,svg tspan{fill:#fff!important;stroke:none!important;fill-opacity:1!important;opacity:1!important}");
/** The same mask with each letter drawn once, which is what a reader sees. */
const ONCE = css("svg *{visibility:hidden!important} svg clipPath *, svg text,svg textPath,svg tspan,svg .fell-name,svg .fell-name *{visibility:visible!important} svg .fell-name g{stroke:none!important;fill:none!important} svg .fell-name g:last-child{fill:#fff!important;opacity:1!important} svg text[aria-hidden],svg text[aria-hidden] *{visibility:hidden!important} svg text,svg textPath,svg tspan{fill:#fff!important;stroke:none!important;fill-opacity:1!important;opacity:1!important}");
export const GEO = `(()=>{const svg=document.querySelector("svg");const d=(document.querySelector("#coast-line")||document.querySelector('path[id^="coast-"]')).getAttribute("d");const P=new Path2D(d);const cx=document.createElement("canvas").getContext("2d");
const land=(x,y)=>cx.isPointInPath(P,x,y,"evenodd");
const names=[...svg.querySelectorAll("text")].filter(t=>t.getAttribute("aria-hidden")!=="true"&&t.textContent.trim()&&!t.closest("defs,symbol")).map(t=>{const cs=getComputedStyle(t);const fs=parseFloat(cs.fontSize);const M=t.getScreenCTM();const sc=Math.hypot(M.a,M.b);const quads=[];let landN=0,tot=0;
 const n=t.getNumberOfChars();for(let i=0;i<n;i++){let a,b,r;try{a=t.getStartPositionOfChar(i);b=t.getEndPositionOfChar(i);r=t.getRotationOfChar(i)*Math.PI/180}catch{continue}
  const nx=-Math.sin(r),ny=Math.cos(r);const q=[[a.x-nx*.72*fs,a.y-ny*.72*fs],[b.x-nx*.72*fs,b.y-ny*.72*fs],[b.x+nx*.2*fs,b.y+ny*.2*fs],[a.x+nx*.2*fs,a.y+ny*.2*fs]].map(([x,y])=>[M.a*x+M.c*y+M.e,M.b*x+M.d*y+M.f]);quads.push(q);
  for(let u=.1;u<1;u+=.2)for(let v=.1;v<1;v+=.2){const x=q[0][0]+(q[1][0]-q[0][0])*u+(q[3][0]-q[0][0])*v,y=q[0][1]+(q[1][1]-q[0][1])*u+(q[3][1]-q[0][1])*v;tot++;if(land(x,y))landN++}}
 return{t:t.textContent.trim().replace(/\\s+/g," "),layer:(t.closest("[id^=layer-]")||{}).id||"",fs:fs*sc,italic:cs.fontStyle==="italic",fill:cs.fill,quads,land:tot?landN/tot:0}});
for(const g of svg.querySelectorAll(".fell-name")){const last=g.lastElementChild,M=last.getScreenCTM(),sc=Math.hypot(M.a,M.b),r=g.getBoundingClientRect();names.push({t:g.dataset.name,layer:(g.closest("[id^=layer-]")||{}).id||"",fs:r.height/.7,italic:false,fill:"",land:0,quads:[...last.children].map(u=>{const b=u.getBoundingClientRect();return[[b.left,b.top],[b.right,b.top],[b.right,b.bottom],[b.left,b.bottom]]})})}
const box=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]};
const obst=[];for(const [k,sel] of [["mark","#layer-settlements :not(text):not(g):not(tspan):not(.seat-halo)"],["arms",".vellum-arms"],["beast","#layer-bestiary > g > path, #layer-bestiary > g > g"],["ship","#sea-ship"],["compass","#layer-compass"]])for(const e of svg.querySelectorAll(sel))obst.push({k,b:box(e),id:(e.closest("[data-name]")||e).getAttribute("data-name")||e.getAttribute("href")||""});
const panels=[];for(const [k,sel] of [["title panel","#layer-cartouche > rect"],["scale bar","#layer-scalebar > rect"],["key","#layer-legend > rect"]]){const e=svg.querySelector(sel);if(e)panels.push({k,b:box(e)})}
return JSON.stringify({names,obst,panels})})()`;

const INLINE = `<!doctype html><html lang="en"><meta charset="utf-8"><title>inline</title><link rel="icon" href="data:,"><style>html,body{margin:0;background:#000}svg{display:block}</style><body><script type="module">
const [name,w]=location.hash.slice(1).split(",");document.body.innerHTML=await (await fetch(name)).text();const s=document.querySelector("svg");s.setAttribute("width",w);s.setAttribute("height",+w*${HEIGHT}/1500);window.ready=1;
</script></body></html>`;

export const px = (id: string, w: number, v: string): string => `${PX}/${id}.${w}.${v}.png`;

/** Shoots every chart at every width; the marks alone are shot at 1500 only, where letters on marks are read. */
export async function shootLetters(charts: ReadonlyArray<Chart>, widths: ReadonlyArray<number>, waitMs = 900): Promise<Record<string, unknown>> {
  mkdirSync(PX, { recursive: true });
  writeFileSync(`${OUT}/probe/inline.html`, INLINE);
  /** The letters' places are read at 1500, where a dot is a sheet unit; their contrast at the widths asked for. */
  const variants = (w: number): Array<readonly [string, string | undefined]> => (w === 1500 ? [["plain", undefined]] : [["plain", undefined], ["bg", NO_LETTERS], ["once", ONCE]]);
  const shots = charts.flatMap((c) => [1500, ...widths].flatMap((w) => variants(w).map(([v, script]) => ({
    url: `/out/1611-capital-names/probe/inline.html#${c.url},${w}`, width: w, height: Math.ceil((w * HEIGHT) / 1500), mobile: false, waitMs,
    ...(script ? { script, scriptWaitMs: 250 } : {}), ...(v === "plain" && w === 1500 ? { probe: GEO } : {}), out: px(c.id, w, v), id: c.id,
  }))));
  const res = await shootAll(shots, { site: SITE });
  const geo: Record<string, unknown> = {};
  res.forEach((r, i) => {
    if (r.probe) geo[shots[i]!.id] = JSON.parse(r.probe);
    if (r.http4xx.length || r.consoleErrors.length) throw new Error(`${shots[i]!.out}: ${JSON.stringify([r.http4xx, r.consoleErrors])}`);
  });
  return geo;
}
