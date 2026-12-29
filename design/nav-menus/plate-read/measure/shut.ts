import {boot,ROOMS,OUT} from "./lib.ts";
import {SHUT} from "./probes.ts";
import {writeFileSync,mkdirSync} from "node:fs";
mkdirSync(OUT+"/measure",{recursive:true});
const b=await boot();const all:any={};
try{
for(const [w,h] of [[1024,768],[1280,800],[640,768]]){await b.size(w,h);
for(const arm of ["today","ruled"])for(const [n,p] of Object.entries(ROOMS)){await b.go(arm,p);
const m:any=await b.evaluate(SHUT);all[`${n}-${w}-${arm}`]=m;
await b.png(`stills/shut-${n}-${w}-${arm}.png`);
console.log(n.padEnd(10),w,arm.padEnd(6),"navR",m.navRight,"clear",m.clear,"namesClear",m.namesClear,"over",m.over,"lines",m.lines,"near",m.near[0]?.d,m.near[0]?.s,m.hits.filter((s:string)=>!/corner box/.test(s)).join("; ")||"-", m.hits.filter((s:string)=>/corner box/.test(s)).join("; "));
}}
// 640 against 1024
for(const arm of ["today","ruled"])for(const n of Object.keys(ROOMS)){const a=all[`${n}-1024-${arm}`],c=all[`${n}-640-${arm}`];const diff=a.pieces.map((p:any,i:number)=>Math.max(...[1,2,3,4].map(k=>Math.abs(p[k]-c.pieces[i]?.[k]))));console.log("640v1024",arm,n,"max shift",Math.max(...diff),"over",c.over)}
b.flush();console.log(JSON.stringify(b.errs));
}finally{writeFileSync(OUT+"/measure/shut.json",JSON.stringify(all,null,1));b.cleanup();}
