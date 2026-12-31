// Visibility of each mark against the very ground under it (shot with it and without it).
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const PX="/private/tmp/claude-501/s/966721801775/scratchpad/px", CH="/Users/ahl/CodeProjects/Vellum/out/1616-second/data/charts", DIR="/Users/ahl/CodeProjects/Vellum/out/1616-second-plates";
const raw=p=>{const d=execFileSync("magick",["identify","-format","%w %h",p]).toString().split(" ").map(Number);return{w:d[0],h:d[1],b:execFileSync("magick",[p,"-alpha","off","-depth","8","rgb:-"],{maxBuffer:1<<28})}};
const lin=v=>{const c=v/255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4};
const L=(im,i)=>0.2126*lin(im.b[i*3])+0.7152*lin(im.b[i*3+1])+0.0722*lin(im.b[i*3+2]);
const cr=(a,b)=>(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
const q=(a,f)=>{if(!a.length)return NaN;const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(s.length*f))]};
function read(all,none,box,k,pad=2){const x0=Math.max(0,Math.floor(box[0]*k)-pad),y0=Math.max(0,Math.floor(box[1]*k)-pad),x1=Math.min(all.w,Math.ceil((box[0]+box[2])*k)+pad),y1=Math.min(all.h,Math.ceil((box[1]+box[3])*k)+pad);
 const dots=[];const mask=new Set();for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*all.w+x;const d=Math.max(Math.abs(all.b[i*3]-none.b[i*3]),Math.abs(all.b[i*3+1]-none.b[i*3+1]),Math.abs(all.b[i*3+2]-none.b[i*3+2]));if(d>6){const a=L(all,i),g=L(none,i);dots.push([cr(a,g),a>g]);if(d>24)mask.add(`${x-x0},${y-y0}`)}}
 const xs=[...mask].map(s=>+s.split(",")[0]),ys=[...mask].map(s=>+s.split(",")[1]);
 const lighter=dots.filter(d=>d[1]).map(d=>d[0]),darker=dots.filter(d=>!d[1]).map(d=>d[0]);
 return{touched:dots.length,at15:dots.filter(d=>d[0]>=1.5).length,at3:dots.filter(d=>d[0]>=3).length,light:q(lighter,0.9)||1,dark:q(darker,0.9)||1,size:mask.size?`${Math.max(...xs)-Math.min(...xs)+1}x${Math.max(...ys)-Math.min(...ys)+1}`:"0",mask:[...mask].map(s=>s.split(",").map(Number))}}
const med=a=>q(a,0.5);
const rows={}; const out=[];
for(const w of [806,1612]) for(const set of ["","-pen","-first"]) { const by={};
  const sheets=set===""?["42-deep","42-deepest","34-deep","47-deep","61-deep"]:["42-deep"+set,"42-deepest"+set];
  for(const s of sheets){const id=s.replace(/^(42-deep(est)?)$/,"$1");const all=raw(`${PX}/${id}.${w}.all.png`),none=raw(`${PX}/${id}.${w}.nomarks.png`);const seats=JSON.parse(fs.readFileSync(`${CH}/${id}.json`)).seats;
   const only42=s.startsWith("42-");
   for(const st of seats){const kind=(s.includes("deepest")?"deepest ":"map ")+st.kind;const r=read(all,none,st.box,w/1500);if(!r.touched)continue;(by[kind+(only42?"":" [34,47,61]")]??=[]).push(r)}}
  for(const [kind,v] of Object.entries(by)){const o={w,set:set||"brush",kind,n:v.length,size:v[0].size,visible:med(v.map(r=>r.at15)),worstVisible:Math.min(...v.map(r=>r.at15)),dots3:med(v.map(r=>r.at3)),light:+med(v.map(r=>r.light)).toFixed(2),dark:+med(v.map(r=>r.dark)).toFixed(2)};out.push(o);rows[`${w}|${set}|${kind}`]=v}
}
for(const o of out) console.log(o.w,o.set.padEnd(6),o.kind.padEnd(34),"n",o.n,"size",o.size,"dots>=1.5",o.visible,"(worst",o.worstVisible+")",">=3",o.dots3,"light",o.light,"dark",o.dark);
// weak pairs on painted land: outlines of the first of each kind slid to best agreement
const differ=(a,b)=>{let best=1;const A=new Set(a.map(p=>p.join()));const mnx=m=>Math.min(...m.map(p=>p[0])),mny=m=>Math.min(...m.map(p=>p[1]));const na=a.map(p=>[p[0]-mnx(a),p[1]-mny(a)]),nb=b.map(p=>[p[0]-mnx(b),p[1]-mny(b)]);const S=new Set(na.map(p=>p.join()));for(let dy=-6;dy<=6;dy++)for(let dx=-6;dx<=6;dx++){let both=0;for(const p of nb)if(S.has(`${p[0]+dx},${p[1]+dy}`))both++;best=Math.min(best,1-both/(na.length+nb.length-both))}return Math.round(best*100)};
console.log("pairs at 806 on real ground (median over instance pairs), parts in 100 that differ");
for(const set of ["","-pen","-first"])for(const [a,b,sh] of [["village","ruin","map"],["hamlet","farmstead","deepest"],["hamlet","mill","deepest"],["farmstead","mill","deepest"],["seat","town","map"]]){const A=rows[`806|${set}|${sh} ${a}`],B=rows[`806|${set}|${sh} ${b}`];if(!A||!B){console.log(set,a,b,"missing");continue}const v=[];for(const x of A.slice(0,6))for(const y of B.slice(0,6))if(x.mask.length&&y.mask.length)v.push(differ(x.mask,y.mask));console.log((set||"brush").padEnd(6),a,b,sh,"median",med(v),"range",Math.min(...v),Math.max(...v),"pairs",v.length)}
// key marks
const geo=JSON.parse(fs.readFileSync(`${DIR}/data/geo.json`));
for(const s of ["42-deep","42-deep-pen","42-deep-first","42-deepest","42-deepest-pen","42-deepest-first"]){const all=raw(`${PX}/${s}.806.all.png`),none=raw(`${PX}/${s}.806.nokey.png`);const g=geo[`${s}.806`];console.log("key",s,g.key.map(e=>read(all,none,e.b,806/1500,0).size).join(" "),"rows",g.keyText.map(t=>t.t).slice(0,10).join("/"),"rect",JSON.stringify(g.keyRect[0]&&{fill:g.keyRect[0].fill,op:g.keyRect[0].op}))}
