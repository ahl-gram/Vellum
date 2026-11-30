// Issue #1492 round, second pass: how many houses the Chart Table's label band covers on each cutting the drawer shows, read from the band's rect on the built drawer (sheets/shots-drawer-result.json), the plan's houses against today's bird's-eye's. The band is a slip tilted 1.2 degrees, so its upright rect overstates its reach by a pixel or two at one end. Run from the tree: node out/1492/mock/drawer-cover.ts
import { readFileSync, writeFileSync } from "node:fs";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { STYLES } from "../../../src/render/style.ts";
import { PLATE_H, PLATE_W } from "../../../src/prospect/geometry.ts";
import { buildProspectInput } from "../../../src/prospect/input.ts";
import { plateSurroundings } from "../../../src/prospect/surroundings.ts";
import { composeBirdseye } from "../../../src/prospect/birdseye/compose.ts";
import { engravePlan } from "./plan-plate.ts";
import { OUT_ROOT } from "./root.ts";

type Cut = { label: string; img: { h: number; w: number }; band: { left: number; right: number }; bandTopInPlate: number };
const result = JSON.parse(readFileSync(`${OUT_ROOT}sheets/shots-drawer-result.json`, "utf8")) as Array<{ out: string; probe: string }>;
const cuts = (JSON.parse(result.find((r) => r.out.endsWith("table-drawer-plan-a.png"))!.probe) as { cuttings: Cut[] }).cuttings;
const where = { Laukuwelua: [42, 0], Mectlan: [1, 1], Tau: [7, 4] } as Record<string, [number, number]>;
const rows = cuts.map((c) => {
  const name = c.label.slice(c.label.indexOf(" of ") + 4);
  const [seed, index] = where[name]!;
  const w = generateWorld(defaultRecipe(seed));
  const x0 = (c.band.left / c.img.w) * PLATE_W;
  const x1 = (c.band.right / c.img.w) * PLATE_W;
  const y0 = c.bandTopInPlate;
  const under = (p: { x: number; y: number }): boolean => p.x > x0 && p.x < x1 && p.y > y0 && p.y < PLATE_H;
  const plan = engravePlan(w, index, STYLES.antique, w.title.year, "a");
  const quads = plan.geometry.town?.houses ?? [];
  const centre = (q: ReadonlyArray<{ x: number; y: number }>) => ({ x: q.reduce((s, p) => s + p.x, 0) / q.length, y: q.reduce((s, p) => s + p.y, 0) / q.length });
  const bird = composeBirdseye(w, buildProspectInput(w, index), w.title.year, plateSurroundings(w, index, w.title.year));
  const birdHouses = (bird.town?.items ?? []).filter((i) => i.kind === "house");
  const lowest = Math.max(...quads.flatMap((q) => q.map((p) => p.y)));
  return {
    name,
    band: { x0: Math.round(x0), x1: Math.round(x1), top: y0 },
    planHouses: quads.length,
    planUnder: quads.filter((q) => under(centre(q))).length,
    planLowest: Math.round(lowest * 10) / 10,
    planWallUnder: (plan.geometry.town?.wall?.ring ?? []).filter(under).length,
    planNumeralsUnder: plan.tags.filter((t) => under({ x: t.x, y: t.y })).length,
    birdHouses: birdHouses.length,
    birdUnder: birdHouses.filter((h) => under({ x: h.x + h.w / 2, y: h.y })).length,
  };
});
writeFileSync(`${OUT_ROOT}measure/drawer-cover.json`, JSON.stringify(rows, null, 1));
for (const r of rows) console.log(JSON.stringify(r));
