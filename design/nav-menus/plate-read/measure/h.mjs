import {readFileSync} from "node:fs";
const R=JSON.parse(readFileSync("/Users/ahl/CodeProjects/Vellum/out/1351-plate-read/measure/ink.json"));
let best=null,row=null;
for(const r of R){const m=/^hover (?:open )?(Today|Explorer|Rooms|Atelier|Help)$/.exec(r.state);if(m&&r.n.startsWith(m[1])&&!r.row&&(!best||r.worst<best.worst))best=r;
if(r.state.startsWith("hover row")&&r.row&&r.c==="rgb(255, 247, 228)"&&!r.n.includes("you are")&&(!row||r.worst<row.worst))row=r}
console.log("hovered name",JSON.stringify(best));console.log("hovered row",JSON.stringify(row));
