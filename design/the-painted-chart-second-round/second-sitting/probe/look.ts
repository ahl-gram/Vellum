// Issue #1616: finished sheets as plain pictures, to look at and to cut from. node out/1616-second/probe/look.ts <width> <part of a name ...>
import { readdirSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { OUT, PX, SITE } from "../mock/out-root.ts";
import { HEIGHT } from "./shots.ts";
const [w, ...parts] = process.argv.slice(2), ids = readdirSync(`${OUT}/charts`).map((f) => f.replace(/\.svg$/, "")).filter((id) => parts.length === 0 || parts.some((p) => (p.endsWith("$") ? id === p.slice(0, -1) : id.includes(p))));
writeFileSync(`${OUT}/probe/inline.html`, `<!doctype html><html lang="en"><meta charset="utf-8"><title>inline</title><link rel="icon" href="data:,"><style>html,body{margin:0;background:#000}svg{display:block}</style><body><script type="module">
const [name,w]=location.hash.slice(1).split(",");document.body.innerHTML=await (await fetch(name)).text();const s=document.querySelector("svg");s.setAttribute("width",w);s.setAttribute("height",+w*${HEIGHT}/1500);window.ready=1;
</script></body></html>`);
const res = await shootAll(ids.map((id) => ({ url: `/out/1616-second/probe/inline.html#/out/1616-second/charts/${id}.svg,${w}`, width: +w!, height: Math.ceil((+w! * HEIGHT) / 1500), mobile: false, waitMs: 900, out: `${PX}/look/${id}.${w}.png` })), { site: SITE });
if (res.some((r) => r.http4xx.length || r.consoleErrors.length)) throw new Error("a shot failed");
console.log(ids.length);
