import { readFileSync } from "node:fs";
const D = "/Users/ahl/CodeProjects/Vellum/out/1616-plates/data/letters";
for (const id of ["r1-today-42-antique","r1-42-bright","r1-42-deep","r1-42-limned"]) {
  const r = JSON.parse(readFileSync(`${D}/${id}.json`, "utf8"));
  console.log(id, [1500,1612,806].map((w) => ["mask","once","drawn"].map((m) => { const map = r[w][m].filter((n:any) => !/cartouche|scalebar|frame|legend|compass/.test(n.layer)); const all = r[w][m]; const u = map.filter((n:any)=>n.edge!==null&&n.edge<4.5); return `${u.length}/${map.length}`; }).join(" ")).join(" | "));
  console.log("  layers", JSON.stringify(r[1500].mask.reduce((a:any,n:any)=>{a[n.layer]=(a[n.layer]??0)+1;return a},{})));
  console.log("  all under", [1500,1612,806].map(w=>r[w].mask.filter((n:any)=>n.edge<4.5).length+"/"+r[w].mask.length).join(" "), "compass:", r[1500].mask.filter((n:any)=>/compass/.test(n.layer)).map((n:any)=>n.t+" "+n.edge));
}
