import { writeFileSync } from "node:fs";
import { shootAll, type Shot } from "../../../scripts/design/shoot.ts";
const files: string[] = JSON.parse(process.argv[2]!);
const outp = process.argv[3]!;
const shots: Shot[] = files.map((f, i) => ({ url: `/plate-read/${process.env.PROBE ?? "probe"}.html?f=${encodeURIComponent("stills/" + f)}`, width: 700, height: 500, mobile: false, out: `/Users/ahl/CodeProjects/Vellum/out/1492/plate-read/.scratch/p${i}.png`, waitMs: 800, probe: `(async()=>{for(let i=0;i<100&&!window.__r;i++)await new Promise(r=>setTimeout(r,100));return JSON.stringify(window.__r)})()` }));
const res = await shootAll(shots, { site: "/Users/ahl/CodeProjects/Vellum/out/1492" } as never);
writeFileSync(outp, JSON.stringify(res.map((r) => ({ f: r.url, err: r.consoleErrors, x4: r.http4xx, r: JSON.parse(r.probe ?? "null") })), null, 1));
