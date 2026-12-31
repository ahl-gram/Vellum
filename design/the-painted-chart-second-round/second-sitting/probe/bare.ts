// Issue #1616: a drawing with words of its own, laid into a page so that it wears the house faces, shot three dots to one. node bare.ts <chart id> <width in page dots> ...
import { readFileSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { OUT, PX, SITE } from "../mock/out-root.ts";
const w = Number(process.argv[2]), ids = process.argv.slice(3);
for (const id of ids) writeFileSync(`${OUT}/probe/bare-${id}.html`, `<!doctype html><meta charset="utf-8"><title>bare</title><link rel="icon" href="data:,"><link rel="stylesheet" href="../../../design/kit/fonts.css"><style>html,body{margin:0;background:#3a2c1e}div{width:${w}px;zoom:3}svg{display:block}</style><div>${readFileSync(`${OUT}/charts/${id}.svg`, "utf8")}</div>`);
await shootAll(ids.map((id) => ({ url: `/out/1616-second/probe/bare-${id}.html`, width: w * 3, height: 900, mobile: false, full: true, waitMs: 1200, out: `${PX}/bare-${id}.png` })), { site: SITE });
