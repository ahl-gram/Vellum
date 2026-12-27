import { readFileSync } from "node:fs"; import { execFileSync } from "node:child_process";
import { shootAll } from "../../../scripts/design/shoot.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", O = ROOT + "/out/1611-plates";
const g = JSON.parse(readFileSync(O + "/data/geo.json", "utf8"));
for (const [c, v] of Object.entries<any>(g)) { console.log(c, "image", JSON.stringify(v.images.map((b: number[]) => [b[0], b[1], +(b[2]! - b[0]!).toFixed(1), +(b[3]! - b[1]!).toFixed(1)])));
  for (const m of v.obst) if (m.k === "mark") for (const p of v.panels) { const w = Math.min(m.b[2], p.b[2]) - Math.max(m.b[0], p.b[0]), h = Math.min(m.b[3], p.b[3]) - Math.max(m.b[1], p.b[1]); if (w > 0.5 && h > 0.5) console.log("   mark", m.id, "under", p.k, "overlap", w.toFixed(1), "x", h.toFixed(1), "of", (m.b[2] - m.b[0]).toFixed(1), "x", (m.b[3] - m.b[1]).toFixed(1)); } }
const src = JSON.parse(readFileSync(ROOT + "/out/1611/room-shots.json", "utf8"));
const probe = `(()=>{const a=document.querySelector("aside.slip");const st=(p)=>{const s=getComputedStyle(a,p);return{outline:s.outlineWidth+" "+s.outlineStyle+" off "+s.outlineOffset,shadow:s.boxShadow,content:s.content,top:s.top,left:s.left,border:s.borderTopWidth}};return JSON.stringify({top:a.getBoundingClientRect().top,el:st(null),before:st("::before"),after:st("::after")})})()`;
const r = await shootAll([{ url: "/writing-room/", width: 1024, height: 768, mobile: false, waitMs: 4000, probe, out: O + "/data/tmp.png" }], { site: ROOT + "/.claude/worktrees/design-1611/out/1611/room-site" });
console.log(r[0]!.probe);
for (const n of ["concept-room", "today-writing-room"]) { const f = `${O}/stills/room-${n}-1024.png`; const col = execFileSync("magick", [f, "-crop", "1x20+700+86", "-depth", "8", "txt:-"]).toString().split("\n").slice(1).map((l) => l.match(/0,(\d+).*#([0-9A-F]{6})/)).filter(Boolean).map((m) => `${86 + +m![1]!}:${m![2]}`); console.log(n, "column x=700", col.join(" ")); }
const s = readFileSync(ROOT + "/out/1611/charts/42-hand.svg", "utf8"); console.log("held font", src.length);
