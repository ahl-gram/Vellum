// Marks under the title, scale or key panel, and the compass against the map's frame, from each sheet's own boxes.
import { writeFileSync, readdirSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", PX = "/private/tmp/claude-501/s/966721801775/scratchpad/1616-plates-px";
const ids = readdirSync(`${ROOT}/out/1616/charts`).filter((f) => /^(42|61|47|34)(-close|-deepest)?-(antique|bright|deep|limned)(-key|-key-night)?\.svg$/.test(f)).map((f) => f.slice(0, -4));
const P = `(()=>{const svg=document.querySelector("svg");const bx=e=>{const r=e.getBoundingClientRect();return{x:r.left,y:r.top,r:r.right,b:r.bottom}};
const panels=[["title","#layer-cartouche > rect"],["scale","#layer-scalebar > rect"],["key","#layer-legend > rect"]].flatMap(([k,s])=>{const e=svg.querySelector(s);return e?[[k,bx(e)]]:[]});
const hits=[];for(const g of svg.querySelectorAll("#layer-settlements .settlement")){const parts=[...g.querySelectorAll("use,circle:not(.seat-halo),path")].filter(e=>!e.closest(".seat-flag"));if(!parts.length)continue;const bs=parts.map(bx);const m={x:Math.min(...bs.map(b=>b.x)),y:Math.min(...bs.map(b=>b.y)),r:Math.max(...bs.map(b=>b.r)),b:Math.max(...bs.map(b=>b.b))};
for(const[k,p]of panels){const w=Math.min(m.r,p.r)-Math.max(m.x,p.x),h=Math.min(m.b,p.b)-Math.max(m.y,p.y);if(w>0&&h>0)hits.push([g.dataset.name||("#"+g.dataset.idx),k,Math.round(100*w*h/((m.r-m.x)*(m.b-m.y)))])}}
const c=svg.querySelector("#layer-compass");return JSON.stringify({hits,compass:c?bx(c):null,n:svg.querySelectorAll("#layer-settlements .settlement").length})})()`;
const res = await shootAll(ids.map((id) => ({ url: `/out/1616-plates/probe/inline.html#/out/1616/charts/${id}.svg,1500`, width: 1500, height: 1158, mobile: false, waitMs: 500, probe: P, out: `${PX}/p.png` })), { site: ROOT });
const out = ids.map((id, i) => { const d = JSON.parse(res[i]!.probe!); return `${id}: ${d.n} places; under a panel: ${d.hits.map(([n, k, s]: any) => `${n} under ${k} ${s}%`).join(", ") || "none"}; compass ${d.compass ? `y ${d.compass.y.toFixed(1)}..${d.compass.b.toFixed(1)} x ${d.compass.x.toFixed(0)}..${d.compass.r.toFixed(0)}` : "none"}`; });
writeFileSync(`${ROOT}/out/1616-plates/data/panels.txt`, out.join("\n") + "\n");
console.log(out.join("\n"));
