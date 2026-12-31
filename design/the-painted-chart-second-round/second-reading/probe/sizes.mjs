import fs from "node:fs";
import { execSync } from "node:child_process";
const S="/Users/ahl/CodeProjects/Vellum/out/1616-second/charts", T="/private/tmp/claude-501/s/966721801775/scratchpad/j"; fs.mkdirSync(T,{recursive:true});
const ids=["42-deep","42-deep-fine-1","42-deep-fine-2","42-deep-quality-70","42-deep-quality-90","42-deep-colour-full","42-deep-colour-half","42-bright","42-bright-colour-full","42-bright-colour-half","34-close-move","42-deep-pen","42-deep-first"];
for(const id of ids){const svg=fs.readFileSync(`${S}/${id}.svg`,"utf8");const b64=svg.match(/id="layer-paint" href="data:image\/jpeg;base64,([^"]+)"/)?.[1]??svg.match(/href="data:image\/jpeg;base64,([^"]+)"/)[1];const buf=Buffer.from(b64,"base64");fs.writeFileSync(`${T}/${id}.jpg`,buf);
console.log(id,"jpeg bytes",buf.length,"in sheet (base64)",b64.length,"dims",execSync(`magick identify -format "%wx%h %[jpeg:sampling-factor]" ${T}/${id}.jpg`).toString(),"file",(svg.length/1e6).toFixed(2),"MB")}
const cmp=(a,b)=>{try{return execSync(`magick compare -metric RMSE ${T}/${a}.jpg ${T}/${b}.jpg null: 2>&1`).toString()}catch(e){return e.stdout.toString()}};
console.log("full trial vs shipped deep RMSE",cmp("42-deep","42-deep-colour-full"),"bright",cmp("42-bright","42-bright-colour-full"));
console.log("half vs full RMSE deep",cmp("42-deep-colour-full","42-deep-colour-half"));
