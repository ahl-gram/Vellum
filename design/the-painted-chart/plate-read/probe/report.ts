import { readFileSync } from "node:fs";
const O = "/Users/ahl/CodeProjects/Vellum/out/1611-plates";
const d = JSON.parse(readFileSync(O + "/data/letters.json", "utf8")), g = JSON.parse(readFileSync(O + "/data/geo.json", "utf8"));
for (const [k, v] of Object.entries<any>(d)) {
  const n = v.names; const [c, W] = k.split(".");
  const small = [...n].sort((a, b) => a.css - b.css)[0];
  const cnt = (f: string, t: number) => n.filter((x: any) => x[f] !== null && x[f] < t).length;
  const worst = (f: string) => [...n].filter((x) => x[f] !== null).sort((a, b) => a[f] - b[f]).slice(0, 4).map((x) => `${x.t.slice(0, 24)} ${x[f]}`).join("; ");
  console.log(`\n## ${k} n=${n.length} min ${small.css}px (${small.t.slice(0, 30)}) under9px=${n.filter((x:any)=>x.css<9).length} | edgeMed<4.5: ${cnt("edgeMed", 4.5)} <3: ${cnt("edgeMed", 3)} | edgeP10<3: ${cnt("edgeP10", 3)} | underMed<4.5: ${cnt("underMed", 4.5)} <3: ${cnt("underMed",3)} | farMed<4.5: ${cnt("farMed",4.5)}`);
  console.log("  edge:", worst("edgeMed")); console.log("  under:", worst("underMed"));
  if (W === "1500") {
    console.log("  clash:", JSON.stringify(v.clash));
    console.log("  hits:", n.filter((x: any) => Object.keys(x.hits).length).map((x: any) => `${x.t.slice(0, 24)}[ink ${x.ink}] ${JSON.stringify(x.hits)}`).join(" | "));
    console.log("  water/italic on land:", n.filter((x: any) => x.italic && x.layer !== "layer-cartouche").map((x: any) => `${x.t.slice(0, 26)}(${x.layer.slice(6)}) ${x.land}`).join("; "));
    console.log("  caps sea names:", n.filter((x: any) => /WOAKU|SEA|GULF|OCEAN|BAY|DEEP/.test(x.t)).map((x: any) => `${x.t} ${x.land}`).join("; "));
    console.log("  sanity", JSON.stringify(g[c!].sanity), "images", g[c!].images.length, "panels", JSON.stringify(g[c!].panels));
  }
}
