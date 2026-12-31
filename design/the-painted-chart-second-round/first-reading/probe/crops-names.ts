// 1:1 crops of the lowest-reading names, cut from the full-size stills with the box the measure read, then enlarged without smoothing.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
const D = "/Users/ahl/CodeProjects/Vellum/out/1616-plates";
const picks: Array<[string, number, string]> = [["42-bright",1500,"River Noa"],["42-deep",1500,"River Noa"],["42-limned",1500,"Rauhoahai, the Eater of Anchors"],["47-limned",1500,"Tro, the Eater of Anchors"],["34-limned",1500,"Nelchir"],["61-limned",1500,"Farimazai, the Weed That Wakes"],["34-bright",806,"The Waters of Soongchun"],["42-bright",806,"River Ren"],["42-limned",806,"Rauhoahai, the Eater of Anchors"],["61-limned",806,"Farimazai, the Weed That Wakes"],["42-antique",1500,"The Mairoa Pool"],["42-bright-names-fall",1500,"The Waters of Lalo"],["42-bright-names-fall",1500,"River Noa"]];
for (const [id, w, t] of picks) {
  const n = JSON.parse(readFileSync(`${D}/data/letters/${id}.json`, "utf8"))[1500].mask.find((n: any) => n.t === t);
  if (!n) { console.log("missing", id, t); continue; }
  const k = w / 1500, [x0, y0, x1, y1] = n.box.map((v: number) => v * k), pad = 14;
  const slug = `${id}.${w}.${t.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  execFileSync("magick", [`${D}/stills/full/${id}.${w}.png`, "-crop", `${Math.round(x1 - x0 + 2 * pad)}x${Math.round(y1 - y0 + 2 * pad)}+${Math.max(0, Math.round(x0 - pad))}+${Math.max(0, Math.round(y0 - pad))}`, "+repage", `${D}/stills/crops/${slug}.1x1.png`]);
  execFileSync("magick", [`${D}/stills/crops/${slug}.1x1.png`, "-scale", "500%", `${D}/stills/crops/${slug}.5x.png`]);
}
