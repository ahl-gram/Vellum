// Issue #1492 round: the shot list for the bound atlas's prospect row, today and with the plan, at the rects the probe read (a 1280 wide window lays the 1500 wide plates 1080 wide: the row's section from 4531, its figures from 4594, 5447 and 6300, each 829 tall). Served from the main checkout. Run from the tree: node out/1492/mock/atlas-shots.ts
import { writeFileSync } from "node:fs";
import { OUT_ROOT } from "./root.ts";

const shot = (dir: string, out: string, y: number, height: number) => ({
  url: `/out/1492/atlas/${dir}/index.html`,
  width: 1280,
  height: 7300,
  mobile: false,
  out: `${OUT_ROOT}stills/${out}`,
  waitMs: 2500,
  probe: "document.documentElement.scrollWidth",
  clip: { x: 80, y, width: 1120, height },
});
const list = [
  shot("today", "atlas-control-prospect-row.png", 4500, 1800),
  shot("plan-a", "atlas-plan-a-prospect-row.png", 5420, 1730),
  shot("plan-b", "atlas-plan-b-prospect-row.png", 5420, 1730),
];
writeFileSync(`${OUT_ROOT}sheets/shots-atlas.json`, JSON.stringify(list, null, 1));
console.log(`${list.length} atlas shots listed`);
