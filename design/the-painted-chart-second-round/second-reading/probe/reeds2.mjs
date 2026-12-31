import { execFileSync } from "node:child_process";
import fs from "node:fs";
const PX="/private/tmp/claude-501/s/966721801775/scratchpad/px";
const raw=p=>execFileSync("magick",[p,"-alpha","off","-depth","8","rgb:-"],{maxBuffer:1<<28});
const lin=v=>{const c=v/255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4};const L=(m,i)=>0.2126*lin(m[i*3])+0.7152*lin(m[i*3+1])+0.0722*lin(m[i*3+2]);
for(const s of ["42-deep-pen","42-deep-first"]){const a=raw(`${PX}/${s}.806.all.png`),b=raw(`${PX}/${s}.806.noreeds.png`);const n=(fs.readFileSync(`/Users/ahl/CodeProjects/Vellum/out/1616-second/charts/${s}.svg`,"utf8").match(/href="#(tm-reeds|[a-z-]*reed[a-z-]*)"/g)||[]).length;let t=0,x=0,y=0;for(let i=0;i<a.length/3;i++){if(Math.max(Math.abs(a[i*3]-b[i*3]),Math.abs(a[i*3+1]-b[i*3+1]),Math.abs(a[i*3+2]-b[i*3+2]))<=6)continue;t++;const p=L(a,i),q=L(b,i),r=(Math.max(p,q)+0.05)/(Math.min(p,q)+0.05);if(r>=1.5)x++;if(r>=3)y++}console.log(s,"tufts",n,"dots changed per tuft",(t/n).toFixed(1),">=1.5",(x/n).toFixed(1),">=3",(y/n).toFixed(2))}
