// Today's antique with arms and beasts lit, as round one's controls were drawn (design/the-painted-chart/mock/build.ts).
import { writeFileSync } from "node:fs";
import { renderMap } from "../../../src/render/map-renderer.ts";
import { worldOf } from "../../1616/mock/worlds.ts";
const DIR = "/Users/ahl/CodeProjects/Vellum/out/1616-plates";
const jobs = [42, 61, 47, 34].map((s) => { writeFileSync(`${DIR}/data/controls/${s}-antique-lit.svg`, renderMap(worldOf(s), { style: "antique", arms: true, beasts: true })); return { id: `${s}-antique-lit`, url: `/out/1616-plates/data/controls/${s}-antique-lit.svg`, widths: [1500, 1612, 806] }; });
writeFileSync(`${DIR}/probe/jobs-lit.json`, JSON.stringify(jobs));
