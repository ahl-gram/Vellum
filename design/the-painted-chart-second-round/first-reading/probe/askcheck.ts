// Ask-page captions that count faint names, against the read; and each ask page shot again beside the designer's still.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", D = `${ROOT}/out/1616-plates/data`, PX = "/private/tmp/claude-501/s/966721801775/scratchpad/1616-plates-px";
const pages = JSON.parse(readFileSync(`${D}/pages.json`, "utf8"));
const isMap = (n: any) => !/cartouche|scalebar|frame|legend|compass/.test(n.layer);
const lines: string[] = [];
for (const [p, v] of Object.entries<any>(pages)) if (p.startsWith("ask-")) for (const f of v.desk.figs) {
  if (!/faint/.test(f.text)) continue;
  const r = JSON.parse(readFileSync(`${D}/letters/${f.src.replace(".svg", "")}.json`, "utf8"));
  const c = (w: number) => r[w].mask.filter(isMap).filter((n: any) => n.edge !== null && n.edge < 4.5).length;
  lines.push(`${p} ${f.src}: "${f.text}" | read full ${c(1500)}, sharp ${c(1612)}, plain ${c(806)} of ${r[1500].mask.filter(isMap).length}; antique-42 plain ${f.src.split("-")[0]}`);
}
const names = readdirSync(`${ROOT}/out/1616/sheets`).filter((f) => f.startsWith("ask-")).map((f) => f.slice(0, -5));
await shootAll(names.map((p) => ({ url: `/out/1616/sheets/${p}.html`, width: 1148, height: 1200, mobile: false, waitMs: 1500, full: true, out: `${PX}/ask.${p}.png` })), { site: ROOT });
for (const p of names) {
  const size = (f: string) => execFileSync("magick", ["identify", "-format", "%wx%h", f]).toString();
  const a = `${PX}/ask.${p}.png`, b = `${ROOT}/out/1616/stills/${p}.png`;
  let diff = "size differs";
  if (size(a) === size(b)) { try { execFileSync("magick", ["compare", "-metric", "AE", a, b, "null:"], { stdio: "pipe" }); diff = "0"; } catch (e: any) { diff = e.stderr.toString(); } }
  lines.push(`${p}: mine ${size(a)}, designer's ${size(b)}, differing pixels ${diff}`);
}
writeFileSync(`${D}/ask-check.txt`, lines.join("\n") + "\n");
console.log(lines.join("\n"));
