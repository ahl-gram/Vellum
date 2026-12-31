import fs from "node:fs";
import { execFileSync } from "node:child_process";
const DIR="/Users/ahl/CodeProjects/Vellum/out/1616-second-plates", S="/Users/ahl/CodeProjects/Vellum/out/1616-second", T="/private/tmp/claude-501/s/966721801775/scratchpad/px";
const d=JSON.parse(fs.readFileSync(`${DIR}/data/phone.json`,"utf8"));
const res={};
for(const [p,v] of Object.entries(d)) for(const pic of v.pics.filter(q=>q.dots)){const cut=pic.src.replace(".png","");const [x,y,w,h]=pic.box.map(n=>Math.round(n*3));const by=(pic.img[2]*3)/pic.nat[0];
 execFileSync("magick",[`${S}/cuts/${pic.src}`,"-filter","point","-resize",`${Math.round(pic.img[2]*3)}x${Math.round(pic.img[3]*3)}!`,"-crop",`${w}x${h}+0+0`,"+repage",`${T}/exp.png`]);
 execFileSync("magick",[`${S}/stills/${p}.png`,"-crop",`${w}x${h}+${x}+${y}`,"+repage",`${T}/got.png`]);
 let ae;try{ae=execFileSync("magick",["compare","-metric","AE","-fuzz","3%",`${T}/exp.png`,`${T}/got.png`,"null:"],{stdio:["pipe","pipe","pipe"]}).toString()}catch(e){ae=e.stderr.toString()}
 (res[p]??=[]).push({cut,by:+by.toFixed(2),off:+ae.trim()+" of "+(w*h),tags:pic.tags.join()})}
for(const [p,a] of Object.entries(res)) console.log(p, a.map(o=>`${o.cut} x${o.by} off ${o.off}%`).join("; "));
