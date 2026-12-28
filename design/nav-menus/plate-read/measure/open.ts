import {boot,ROOMS,OUT} from "./lib.ts";
import {OPEN} from "./probes.ts";
import {writeFileSync} from "node:fs";
const b=await boot();const all:any={};
try{
for(const [w,h] of [[1024,768],[1280,800]]){await b.size(w,h);
for(const [n,p] of Object.entries(ROOMS)){
for(const menu of ["Explorer","Rooms","Atelier","Help"]){await b.go("ruled",p,2400);await b.press(menu);
const m:any=await b.evaluate(OPEN);all[`${n}-${w}-${menu}`]=m;
await b.png(`stills/open-${n}-${w}-${menu}.png`);
console.log(n,w,menu,m.none?"DID NOT OPEN":`box ${m.box} rows ${m.nrows} minH ${m.minRowH} dead ${JSON.stringify(m.dead)} painted ${m.bad}/${m.total} ${JSON.stringify(m.painters)} chart ${m.chartPct}% panels ${JSON.stringify(m.panels)} ink ${JSON.stringify(m.onCornerInk)} cover ${m.cover.map((c:any)=>c.n+" "+c.pct+"%").join(", ")} words ${m.words.join(" | ")} over ${m.over}`);
}}}
b.flush();console.log(JSON.stringify(b.errs));
}finally{writeFileSync(OUT+"/measure/open.json",JSON.stringify(all,null,1));b.cleanup();}
