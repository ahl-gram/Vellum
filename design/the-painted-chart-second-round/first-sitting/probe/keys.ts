// Issue #1616, item 2: the places each drawn key lies over, beside today's own key on the same sheet. node out/1616/probe/keys.ts
import { writeFileSync } from "node:fs";
import { boxesOverlap, type Box } from "../../../src/render/geometry.ts";
import { today } from "../mock/today.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT } from "../mock/out-root.ts";
import { planSheet } from "../mock/sheet.ts";
import { closeUp, ENVIRONS, worldOf } from "../mock/worlds.ts";
import { DEEPEST } from "../mock/charts-list.ts";
import type { World } from "../../../src/world/types.ts";

const rect = (svg: string): Box => { const tag = /<g id="layer-legend">\s*<rect[^>]*>/.exec(svg)![0]; const n = (a: string): number => Number(new RegExp(` ${a}="([\\d.]+)"`).exec(tag)![1]); return { x: n("x"), y: n("y"), w: n("width"), h: n("height") }; };
const line = (b: Box, over: string[]): string => `${b.w.toFixed(0)} by ${b.h.toFixed(0)} units; lies over ${over.length ? over.join(", ") : "no place"}`;
const out: string[] = [];
function read(id: string, world: World, zoom: number, own: Box | null): void {
  const p = planSheet(world, LOOKS.bright, { key: "vellum", zoom });
  const at = (b: Box): string[] => p.seats.filter((s) => (b === p.key!.box ? boxesOverlap(s.box, b, 0) : s.x > b.x && s.x < b.x + b.w && s.y > b.y && s.y < b.y + b.h)).map((s) => `${s.name} (${s.kind})`);
  out.push(`${id}\n  the painted key ${line(p.key!.box, at(p.key!.box))}${own ? `\n  today's key     ${line(own, at(own))}` : ""}`);
}
for (const seed of [42, 61, 47, 34]) read(`chart ${seed}`, worldOf(seed), 1, rect(today(worldOf(seed), "antique", { legend: true })));
for (const [id, place] of Object.entries(ENVIRONS)) read(`close-up ${id}`, closeUp(place).world, place.zoom, null);
read("the deepest close-up of chart 42", closeUp(DEEPEST).world, DEEPEST.zoom, null);
writeFileSync(`${OUT}/data/keys.txt`, `${out.join("\n")}\n`);
console.log(out.join("\n"));
