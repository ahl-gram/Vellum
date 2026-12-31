// Which names each crop on a page cuts in two, or holds whole, from the sheets' own letter boxes.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const DIR = "/Users/ahl/CodeProjects/Vellum/out/1616-plates/data";
const pages = JSON.parse(readFileSync(`${DIR}/pages.json`, "utf8"));
const lines: string[] = [];
for (const [p, v] of Object.entries<any>(pages)) for (const f of v.desk.figs) {
  if (!f.clip || !f.src) continue;
  const id = f.src.replace(".svg", ""), file = `${DIR}/letters/${id}.json`;
  if (!existsSync(file)) { lines.push(`${p} ${id}: not measured`); continue; }
  const [cx, cy, cw, ch] = f.clip, whole: string[] = [], cut: string[] = [];
  for (const n of JSON.parse(readFileSync(file, "utf8"))[1500].mask) {
    const [x0, y0, x1, y1] = n.box, ix = Math.min(x1, cx + cw) - Math.max(x0, cx), iy = Math.min(y1, cy + ch) - Math.max(y0, cy);
    if (ix <= 0 || iy <= 0) continue;
    const share = (ix * iy) / ((x1 - x0) * (y1 - y0));
    (share > 0.97 ? whole : cut).push(share > 0.97 ? n.t : `${n.t} (${Math.round(share * 100)}% in)`);
  }
  lines.push(`${p} ${id} [${f.clip.map(Math.round)}] ${f.badge}${f.head}\n     whole: ${whole.join(" / ") || "-"}\n     cut: ${cut.join(" / ") || "-"}`);
}
writeFileSync(`${DIR}/crops.txt`, lines.join("\n") + "\n");
