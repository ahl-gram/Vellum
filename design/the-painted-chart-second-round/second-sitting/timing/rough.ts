// Issue #1616, second sitting, D: does a rough painting stand its mountains where the fine one will? node out/1616-second/timing/rough.ts ; writes data/rough.txt. The shipped painter seats mountains, hills and trees from planes laid at the picture's own fineness (layPlanes, seatStamps in src/render/paint/).
import { writeFileSync } from "node:fs";
import { layPlanes } from "../../../src/render/paint/planes.ts";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { seatStamps } from "../../../src/render/paint/seats.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT } from "../mock/out-root.ts";
import { extraOf, planSheet } from "../mock/sheet.ts";
import { paintWith } from "../mock/picture.ts";
import { encodeJpeg } from "../../../src/render/paint/jpeg.ts";
import { closeUp, ENVIRONS, worldOf } from "../mock/worlds.ts";
const mid = (n: number, f: () => unknown): number => { const a: number[] = []; for (let i = 0; i < n; i++) { const t = performance.now(); f(); a.push(performance.now() - t); } return Math.round(a.sort((x, y) => x - y)[n >> 1]!); };
const out = [`Node ${process.version}, times the middle one of five.`];
for (const [id, w, zoom] of [["chart 42", worldOf(42), 1], ["34-close", closeUp(ENVIRONS["34-close"]).world, ENVIRONS["34-close"].zoom]] as const) {
  const plan = planSheet(w, LOOKS.deep, { dress: DRESSES.brush, key: "vellum", zoom }), reading = readSheet({ world: w, proj: plan.proj, coast: plan.coast, names: plan.names }), at = (scale: number) => seatStamps(reading, layPlanes(reading, { scale, zoom }));
  const fine = at(1.5), rough = at(0.5), one = at(1), two = at(2);
  const same = (kind: string, a: typeof fine, b: typeof fine): string => { const own = a.filter((s) => s.kind === kind), their = b.filter((s) => s.kind === kind), set = new Set(their.map((s) => `${s.x.toFixed(2)} ${s.y.toFixed(2)}`)), kept = own.filter((s) => set.has(`${s.x.toFixed(2)} ${s.y.toFixed(2)}`)).length; return `${kind}s ${own.length} and ${their.length}, ${kept} in the same place`; };
  out.push(`${id}, one and a half times against half: ${["peak", "hill", "tree"].map((q) => same(q, fine, rough)).join("; ")}`);
  out.push(`${id}, one and a half times against once: ${["peak", "hill", "tree"].map((q) => same(q, fine, one)).join("; ")}`);
  out.push(`${id}, one and a half times against twice: ${["peak", "hill", "tree"].map((q) => same(q, fine, two)).join("; ")}`);
  const planes = layPlanes(reading, { scale: 1.5, zoom });
  out.push(`${id}: laying the fine planes ${mid(5, () => layPlanes(reading, { scale: 1.5, zoom }))} ms, seating from them ${mid(5, () => seatStamps(reading, planes))} ms, a painting at half with those seats, pressed, ${mid(5, () => encodeJpeg(paintWith(reading, LOOKS.deep, { scale: 0.5, zoom }, { ...extraOf(plan), seats: fine }), 80))} ms, the fine one whole ${mid(5, () => encodeJpeg(paintWith(reading, LOOKS.deep, { scale: 1.5, zoom }, extraOf(plan)), 80))} ms`);
}
writeFileSync(`${OUT}/data/rough.txt`, `${out.join("\n")}\n`);
console.log(out.join("\n"));
