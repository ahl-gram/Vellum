import fs from "node:fs";
import { execSync } from "node:child_process";
const DIR="/Users/ahl/CodeProjects/Vellum/out/1616-second-plates", SRC="/Users/ahl/CodeProjects/Vellum/out/1616-second";
const d=JSON.parse(fs.readFileSync(`${DIR}/data/phone.json`,"utf8")), r=JSON.parse(fs.readFileSync(`${DIR}/data/reshot.json`,"utf8"));
for (const [p,v] of Object.entries(d)) {
  const own=[...v.own].sort((a,b)=>a.px-b.px)[0], dr=[...v.drawn].sort((a,b)=>a.px-b.px)[0];
  const dim=execSync(`magick identify -format "%wx%h" ${SRC}/stills/${p}.png`).toString(), dim2=execSync(`magick identify -format "%wx%h" ${DIR}/stills/reshot/${p}.png`).toString();
  let ae="size differs"; if(dim===dim2){ try{ae=execSync(`magick compare -metric AE -fuzz 2% ${SRC}/stills/${p}.png ${DIR}/stills/reshot/${p}.png null: 2>&1`).toString()}catch(e){ae=e.stdout.toString()} }
  const crops=v.pics.filter(q=>q.min && q.k*1500/q.box[2]>0 && q.clip[2]<1400), wholes=v.pics.filter(q=>q.min&&q.clip[2]>=1400);
  const mc=crops.sort((a,b)=>a.min.px-b.min.px)[0], mw=wholes.sort((a,b)=>b.box[2]-a.box[2]||a.min.px-b.min.px)[0];
  console.log(p, `still ${dim} page3x ${v.h*3} sw/cw ${v.sw}/${v.cw} over ${v.over} 4xx ${v.http4xx.length} err ${v.errors.length} reshotAE ${ae.trim().split(" ")[0]}`);
  console.log(`   pageText ${own.px}px "${own.t}"${dr?` drawn ${dr.px.toFixed(1)}px "${dr.t}"`:""}; closeViewText ${mc?mc.min.px.toFixed(1)+`px "${mc.min.t}" in ${mc.src}`:"-"}; wholeSheetText ${mw?`${mw.min.px.toFixed(1)}px at ${Math.round(mw.box[2])} wide`:"-"}`);
  console.log(`   faces used: ${v.used.join(", ")}`);
}
