// Issue #1616, item 7. How strong an edge a name needs: chart 42 in each picture, at each strength, read by round one's probe. node out/1616/probe/edges.ts > data/edges.txt
import { writeFileSync } from "node:fs";
import { EDGES } from "../mock/lettering.ts";
import { lookOf, LOOKS, ONE, type Look } from "../mock/looks.ts";
import { OUT } from "../mock/out-root.ts";
import { winter } from "../mock/seasons.ts";
import { pictureFor, planSheet, sheetSvg } from "../mock/sheet.ts";
import { worldOf } from "../mock/worlds.ts";
import { onMap, readLetters, under } from "./read.ts";
import { shootLetters } from "./shots.ts";

const looks: Look[] = [LOOKS.bright, LOOKS.deep, LOOKS.limned, ...([ONE.bright, ONE.deep, ONE.limned].map((l) => lookOf(winter(l))))];
const widths = [1500, 1612, 806];
const only = process.argv[2];
const charts = looks.filter((l) => !only || l.id === only).flatMap((look) => Object.values(EDGES).map((edge) => {
  const plan = planSheet(worldOf(42), look, { edge }), id = `edge-${look.id}-${edge.id}`;
  writeFileSync(`${OUT}/charts/probe-${id}.svg`, sheetSvg(plan, pictureFor(plan)));
  return { id, url: `/out/1616/charts/probe-${id}.svg` };
}));
const geo = await shootLetters(charts, widths);
console.log("Chart 42. Names on the map under 4.5 to 1, as round one read them / with each letter drawn once.");
for (const c of charts) {
  const at = widths.map((w) => { const a = readLetters(c.id, geo[c.id], w).filter(onMap), b = readLetters(c.id, geo[c.id], w, "once").filter(onMap); return { w, a: under(a), b: under(b), n: a.length, low: Math.min(...a.map((x) => x.edge ?? 99)) }; });
  console.log(`${c.id.padEnd(26)} of ${at[0]!.n}: ${at.map((x) => `${x.w}: ${x.a.length} / ${x.b.length}, lowest ${x.low}`).join("   ")}`);
  console.log(`   at 1500 under: ${at[0]!.a.map((x) => `${x.t} ${x.edge}`).join(", ") || "none"}`);
}
