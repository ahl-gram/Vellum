// Every caption that states a count or a seed, on every page, against this read's own tables.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const D = "/Users/ahl/CodeProjects/Vellum/out/1616-plates/data", CH = "/Users/ahl/CodeProjects/Vellum/out/1616/charts";
const pages = JSON.parse(readFileSync(`${D}/pages.json`, "utf8"));
const isMap = (n: any) => !/cartouche|scalebar|frame|legend|compass/.test(n.layer);
const lines: string[] = [], seeds: string[] = [];
let checked = 0, bad = 0, images = 0;
for (const [p, v] of Object.entries<any>(pages)) for (const f of v.desk.figs) {
  if (!f.src || !existsSync(`${CH}/${f.src}`)) continue;
  images++;
  const id = f.src.replace(".svg", "");
  const drawn = /CHART № (\d+)/.exec(readFileSync(`${CH}/${f.src}`, "utf8"))?.[1];
  if (drawn && drawn !== id.split("-")[0]) seeds.push(`${p}: ${f.src} prints CHART № ${drawn}`);
  const said = /[Cc]hart (\d+)/.exec(f.text)?.[1];
  if (said && said !== id.split("-")[0]) seeds.push(`${p}: caption says chart ${said}, shows ${f.src}`);
  if (!existsSync(`${D}/letters/${id}.json`)) continue;
  const r = JSON.parse(readFileSync(`${D}/letters/${id}.json`, "utf8"));
  if (/faint/.test(f.text)) { lines.push(`${p} ${id}: "${f.text}" | read: full ${r[1500]?.mask.filter(isMap).filter((n: any) => n.edge !== null && n.edge < 4.5).length}, plain ${r[806]?.mask.filter(isMap).filter((n: any) => n.edge !== null && n.edge < 4.5).length} of ${r[1500].mask.filter(isMap).length}`); checked++; }
  if (/Letters on a mark/.test(f.text)) { lines.push(`${p} ${id}: "${f.text}" | read: ${r[1500].mask.filter((n: any) => n.onTown > 0).map((n: any) => `${n.t} ${(100 * n.onTown / n.ink).toFixed(0)}%`).join(", ") || "none"}`); checked++; }
}
writeFileSync(`${D}/captions.txt`, `${images} images; seed mismatches: ${seeds.join("; ") || "none"}\n${lines.join("\n")}\n`);
console.log(images, checked, seeds);
