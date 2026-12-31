// Plate read 2: the shipped painter and shipped JPEG encoder, one job per fresh process. node time.ts <world|close|deep>
import { performance } from "node:perf_hooks";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { generateRegionWorld, regionTitle } from "../../src/world/region.ts";
import { LOD_BANDS, lodWindowFor, quantizeCenter } from "../../src/world/lod.ts";
import { createProjection, marginFor } from "../../src/render/transform.ts";
import { coastRingsGrid } from "../../src/render/coast.ts";
import { coastSmoothingIterations } from "../../src/terrain/contours.ts";
import { readSheet } from "../../src/render/paint/reading.ts";
import { paint } from "../../src/render/paint/paint.ts";
import { encodeJpeg } from "../../src/render/paint/jpeg.ts";
import { LOOKS } from "../1616-second/mock/looks.ts";
const job = process.argv[2]!;
const t0 = performance.now();
let world = generateWorld(defaultRecipe(job === "close" ? 34 : 42)), zoom = 1;
if (job !== "world") {
  const depth = job === "close" ? 2 : 5, size = LOD_BANDS[depth]!.sizeUV;
  const q = job === "close" ? { cx: 0.4375, cy: 0.75 } : { cx: 0.53515625, cy: 0.6875 };
  const win = lodWindowFor(q.cx, q.cy, size);
  world = generateRegionWorld(world, { window: win, gridW: LOD_BANDS[depth]!.gridW, gridH: LOD_BANDS[depth]!.gridH, title: regionTitle(world, win), detail: true });
  zoom = (Math.cbrt(2) ** depth) ** (4 / 3);
}
const t1 = performance.now();
const proj = createProjection(world.elev.w, world.elev.h, 1500, marginFor(1500));
const coast = coastRingsGrid(world, coastSmoothingIterations(1500)).map((r) => r.map(([x, y]) => [proj.px(x), proj.py(y)] as const));
const reading = readSheet({ world, proj, coast, names: [] });
const t2 = performance.now();
const p = paint(reading, LOOKS.deep.paint, { scale: Number(process.argv[3] ?? 1.5), zoom });
const t3 = performance.now();
const jpg = encodeJpeg(p, 80);
const t4 = performance.now();
console.log(JSON.stringify({ job, survey: t1 - t0, read: t2 - t1, paint: t3 - t2, press: t4 - t3, all: t4 - t0, bytes: jpg.length, w: p.w, h: p.h }));
