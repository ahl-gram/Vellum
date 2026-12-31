// The marks as dots at each size, in one labelled strip per width, enlarged without smoothing. Cut from the same cells the measure read.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
const D = "/Users/ahl/CodeProjects/Vellum/out/1616-plates";
const m = JSON.parse(readFileSync(`${D}/data/marks.json`, "utf8")) as Array<{ set: string; kind: string; W: number; cx: number; cy: number }>;
for (const W of [806, 1500, 1612]) {
  const k = W / 1500, zoom = W === 806 ? 6 : 3;
  const rows = ["painted-world", "painted-deepest", "antique-world", "antique-deepest", "key"].map((set) => {
    const cells = m.filter((o) => o.W === W && o.set === set).map((o) => ["(", `${D}/stills/marks-${W}-true.png`, "-crop", `${Math.round(66 * k)}x${Math.round(56 * k)}+${Math.round((o.cx - 33) * k)}+${Math.round((o.cy - 44) * k)}`, "+repage", "-scale", `${zoom * 100}%`, "-bordercolor", "#888", "-border", "4", ")"]).flat();
    const out = `${D}/stills/strip-${W}-${set}.png`;
    execFileSync("magick", [...cells, "+append", out]);
    return out;
  });
  execFileSync("magick", [...rows, "-background", "#333", "-gravity", "NorthWest", "-append", `${D}/stills/marks-strip-${W}.png`]);
  for (const r of rows) execFileSync("rm", [r]);
}
