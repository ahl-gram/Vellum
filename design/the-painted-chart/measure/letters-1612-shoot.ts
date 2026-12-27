// Issue #1611, after the plate reader: its own letters2x.ts at 1,612 px, the pixels a double-density screen gives the Explorer's 806 px sheet.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", OUT = ROOT + "/out/1611-plates";
const charts = ["today-42-antique","42-bright","42-deep","42-limned","42-storybook","42-winter"];
const widths = [1612];
const only = (bg: string) => `(()=>{const svg=document.querySelector("svg");const keep=new Set(svg.querySelectorAll(${JSON.stringify(OBST)}));const walk=e=>{if(/^(defs|clipPath|title|style)$/.test(e.tagName))return;if(keep.has(e))return;if([...keep].some(k=>e.contains(k))){for(const c of e.children)walk(c);return}e.style.display="none"};for(const c of svg.children)walk(c);document.documentElement.style.background=document.body.style.background="${bg}"})()`;
const OBST = "#layer-settlements :not(text):not(g):not(tspan):not(.seat-halo), #layer-hand use, .vellum-arms, #layer-bestiary path, #layer-bestiary use, #sea-ship, #layer-compass :not(text):not(g)";
const variants: Record<string, string | undefined> = {
  plain: undefined,
  bg: `const c=document.createElement("style");c.textContent="svg text{visibility:hidden!important}";document.head.append(c)`,
  mask: `const c=document.createElement("style");c.textContent="svg *{visibility:hidden!important} svg clipPath *, svg text,svg textPath,svg tspan{visibility:visible!important} svg text,svg textPath,svg tspan{fill:#fff!important;stroke:none!important;fill-opacity:1!important;opacity:1!important}";document.head.append(c)`,
  ob0: only("#000"), ob1: only("#fff"),
};
const GEO = `(()=>{const svg=document.querySelector("svg");const d=(document.querySelector("#coast-line")||document.querySelector('path[id^="coast-"]')).getAttribute("d");const P=new Path2D(d);const cx=document.createElement("canvas").getContext("2d");
const land=(x,y)=>cx.isPointInPath(P,x,y,"evenodd");
const names=[...svg.querySelectorAll("text")].filter(t=>t.getAttribute("aria-hidden")!=="true"&&t.textContent.trim()&&!t.closest("defs,symbol")).map(t=>{const cs=getComputedStyle(t);const fs=parseFloat(cs.fontSize);const M=t.getScreenCTM();const sc=Math.hypot(M.a,M.b);const quads=[];let landN=0,tot=0;
 const n=t.getNumberOfChars();for(let i=0;i<n;i++){let a,b,r;try{a=t.getStartPositionOfChar(i);b=t.getEndPositionOfChar(i);r=t.getRotationOfChar(i)*Math.PI/180}catch{continue}
  const nx=-Math.sin(r),ny=Math.cos(r);const q=[[a.x-nx*.72*fs,a.y-ny*.72*fs],[b.x-nx*.72*fs,b.y-ny*.72*fs],[b.x+nx*.2*fs,b.y+ny*.2*fs],[a.x+nx*.2*fs,a.y+ny*.2*fs]].map(([x,y])=>[M.a*x+M.c*y+M.e,M.b*x+M.d*y+M.f]);quads.push(q);
  for(let u=.1;u<1;u+=.2)for(let v=.1;v<1;v+=.2){const x=q[0][0]+(q[1][0]-q[0][0])*u+(q[3][0]-q[0][0])*v,y=q[0][1]+(q[1][1]-q[0][1])*u+(q[3][1]-q[0][1])*v;tot++;if(land(x,y))landN++}}
 return{t:t.textContent.trim().replace(/\\s+/g," "),layer:(t.closest("[id^=layer-]")||{}).id||"",fs:fs*sc,italic:cs.fontStyle==="italic",fill:cs.fill,quads,land:tot?landN/tot:0}});
const box=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]};
const obst=[];for(const [k,sel] of [["mark","#layer-settlements :not(text):not(g):not(tspan):not(.seat-halo)"],["stamp","#layer-hand use"],["arms",".vellum-arms"],["beast","#layer-bestiary > g > path, #layer-bestiary > g > g"],["ship","#sea-ship"],["compass","#layer-compass"]])for(const e of svg.querySelectorAll(sel))obst.push({k,b:box(e),id:e.getAttribute("href")||""});
const panels=[];for(const [k,sel] of [["title panel","#layer-cartouche > rect"],["scale bar","#layer-scalebar > rect"]]){const e=svg.querySelector(sel);if(e)panels.push({k,b:box(e)})}
return JSON.stringify({names,obst,panels,images:[...svg.querySelectorAll("image")].map(box),sanity:{capital:names.length,corner:land(80,1070),mark:(()=>{const u=svg.querySelector("#layer-settlements use");if(!u)return null;const r=u.getBoundingClientRect();return land(r.left+r.width/2,r.top+r.height*.6)})()}})})()`;
const shots: any[] = [];
for (const c of charts) for (const w of widths) for (const [v, script] of Object.entries(variants)) shots.push({ url: `/out/1611-plates/probe/inline.html#${c},${w}`, width: w, height: Math.ceil((w * 1157.931) / 1500), mobile: false, waitMs: 1800, ...(script ? { script, scriptWaitMs: 500 } : {}), ...(v === "plain" && w === -1 ? { probe: GEO } : {}), out: `/Users/ahl/CodeProjects/Vellum/.claude/worktrees/design-1611/out/1611/dense/${c}.${w}.${v}.png` });
const res = await shootAll(shots, { site: ROOT });
const geo: any = {};
for (const [i, r] of res.entries()) { if (r.probe) geo[shots[i].url.split("#")[1].split(",")[0]] = JSON.parse(r.probe); if (r.http4xx.length || r.consoleErrors.length) console.log(shots[i].out, r.http4xx, r.consoleErrors); }

