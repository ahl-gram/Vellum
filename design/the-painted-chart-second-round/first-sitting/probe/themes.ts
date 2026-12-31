// Issue #1616, item 4: with paint left underneath a theme, how much of the land reads as the wrong colour of the key? node out/1616/probe/themes.ts
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { THEMES } from "../mock/charts-list.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT, PX, SITE } from "../mock/out-root.ts";
import { pictureFor, planSheet, sheetSvg } from "../mock/sheet.ts";
import { worldOf } from "../mock/worlds.ts";

const OVERS = [1, 0.85, 0.7, 0.45] as const;
const world = worldOf(42);
mkdirSync(PX, { recursive: true });
const jobs = (["bright", "deep"] as const).flatMap((l) => THEMES.flatMap((t) => OVERS.map((over) => {
  const plan = planSheet(world, LOOKS[l], { theme: { name: t, over }, key: "vellum" }), id = `theme-${l}-${t}-${over * 100}`;
  writeFileSync(`${OUT}/charts/probe-${id}.svg`, sheetSvg({ ...plan, over: plan.over.slice(0, 1), furniture: [] }, pictureFor(plan)));
  return { l, t, over, id, plan, swatches: plan.key!.rows.flatMap((r) => (r.icon.kind === "swatch" ? [{ label: r.label, color: r.icon.color }] : [])) };
})));
await shootAll(jobs.map((j) => ({ url: `/out/1616/charts/probe-${j.id}.svg`, width: 1500, height: 1158, mobile: false, waitMs: 500, out: `${PX}/${j.id}.png` })), { site: SITE });
type Lab = readonly [number, number, number];
const lab = (r: number, g: number, b: number): Lab => {
  const [R, G, B] = [r, g, b].map((v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }) as [number, number, number];
  const f = (t: number): number => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047), y = f(0.2126 * R + 0.7152 * G + 0.0722 * B), z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
const far = (a: Lab, b: Lab): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const pixels = (id: string): Buffer => execFileSync("magick", [`${PX}/${id}.png`, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
const out = ["Chart 42. Of the land, how much reads as another colour of the key than the one the map gave it, and how far its colour moved (a difference of about 2 is the least an eye sees)."];
for (const j of jobs.filter((x) => x.over < 1)) {
  const a = pixels(`theme-${j.l}-${j.t}-100`), b = pixels(j.id), W = 1500;
  const rows = j.swatches.map((s) => { const n = parseInt(s.color.slice(1), 16); return lab(n >> 16, (n >> 8) & 255, n & 255); });
  const near = (c: Lab): number => rows.reduce((m, r, i) => (far(c, r) < far(c, rows[m]!) ? i : m), 0);
  let land = 0, wrong = 0;
  const moved: number[] = [];
  for (let gy = 0; gy < world.elev.h; gy++) for (let gx = 0; gx < world.elev.w; gx++) {
    if (world.elev.data[gx + gy * world.elev.w]! <= world.seaLevel) continue;
    const i = (Math.round(j.plan.proj.py(gy)) * W + Math.round(j.plan.proj.px(gx))) * 3;
    const p = lab(a[i]!, a[i + 1]!, a[i + 2]!), q = lab(b[i]!, b[i + 1]!, b[i + 2]!);
    land++; moved.push(far(p, q)); if (near(p) !== near(q)) wrong++;
  }
  moved.sort((x, y) => x - y);
  out.push(`${j.l}, ${j.t}, the theme at ${j.over * 100}% over the paint: ${((100 * wrong) / land).toFixed(0)}% reads as another colour of the key; the middle cell moved ${moved[moved.length >> 1]!.toFixed(1)}`);
}
writeFileSync(`${OUT}/data/themes.txt`, `${out.join("\n")}\n`);
console.log(out.join("\n"));
