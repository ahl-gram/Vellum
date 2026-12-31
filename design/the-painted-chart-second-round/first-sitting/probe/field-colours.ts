// Issue #1616, item 4: how many colours a theme lays on the land against how many its key shows, on today's antique and on the painted sheet with its paint stepped aside. node out/1616/probe/field-colours.ts : reads the finished charts, the pixels probe/themes.ts shot of the painted land with nothing over it, and the ones probe/measure.ts shot of each sheet without its names.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { THEMES } from "../mock/charts-list.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT, PX } from "../mock/out-root.ts";
import { planSheet } from "../mock/sheet.ts";
import { worldOf } from "../mock/worlds.ts";

const world = worldOf(42);
const layer = (svg: string, name: string): string => { const a = svg.indexOf(`<g id="layer-${name}"`); return svg.slice(a, svg.indexOf('<g id="layer-', a + 10)); };
const fills = (id: string): string[] => [...new Set([...layer(readFileSync(`${OUT}/charts/${id}.svg`, "utf8"), "field").matchAll(/fill="(#[0-9a-f]{6})"/g)].map((m) => m[1]!))].sort();
const rgb = (c: string): readonly number[] => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const out = ["Chart 42. The colours a theme lays on the land, the colours its key shows, and how much of the land wears one of the key's (within 2 of each channel)."];
for (const t of THEMES) {
  const plan = planSheet(world, LOOKS.bright, { theme: { name: t, over: 1 }, key: "vellum" });
  const key = plan.key!.rows.flatMap((r) => (r.icon.kind === "swatch" ? [r.icon.color] : []));
  const aside = fills(`42-bright-${t}-aside`), today = fills(`42-antique-${t}`);
  const px = execFileSync("magick", [`${PX}/theme-bright-${t}-100.png`, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
  const all = aside.map(rgb), bg = (id: string): Buffer => execFileSync("magick", [`${PX}/${id}.1500.bg.png`, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 }), sheet = bg(`42-bright-${t}-aside`), old = bg(`42-antique-${t}`);
  /** A thin line or the edge of a shape over a cell's middle cannot hide the theme's own colour from the dots two round it. Paint left on the land would. */
  const round = (p: Buffer, X: number, Y: number, by: number): boolean => { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (near(p, ((Y + j) * 1500 + X + i) * 3, by)) return true; return false; };
  const near = (p: Buffer, i: number, by: number): boolean => all.some((c) => c.every((v, k) => Math.abs(v - p[i + k]!) <= by));
  let land = 0, shown = 0, theirs = 0, whole = 0, today2 = 0, today16 = 0;
  for (let gy = 0; gy < world.elev.h; gy++) for (let gx = 0; gx < world.elev.w; gx++) {
    if (world.elev.data[gx + gy * world.elev.w]! <= world.seaLevel) continue;
    const X = Math.round(plan.proj.px(gx)), Y = Math.round(plan.proj.py(gy)), i = (Y * 1500 + X) * 3;
    land++; theirs += +round(px, X, Y, 2); whole += +round(sheet, X, Y, 2); today2 += +round(old, X, Y, 2); today16 += +round(old, X, Y, 16);
    if (key.some((c) => rgb(c).every((v, k) => Math.abs(v - px[i + k]!) <= 2))) shown++;
  }
  out.push(`${t}: ${aside.length} colours on the painted sheet, ${today.length} on today's antique, ${JSON.stringify(aside) === JSON.stringify(today) ? "the same ones" : `NOT the same: ${aside} against ${today}`}; ${key.length} in the key, ${key.filter((c) => aside.includes(c)).length} of them on this land; ${((100 * shown) / land).toFixed(0)}% of the land wears a colour the key shows. With the paint stepped aside, ${((100 * theirs) / land).toFixed(1)}% of the land is one of the theme's own colours (${((100 * whole) / land).toFixed(0)}% on the finished sheet, whose roads, rivers, marks and shield lie over it); on today's antique ${((100 * today2) / land).toFixed(0)}% within 2 of one and ${((100 * today16) / land).toFixed(0)}% within 16, since its paper grain lies over the land`);
}
writeFileSync(`${OUT}/data/field-colours.txt`, `${out.join("\n")}\n`);
console.log(out.join("\n"));
