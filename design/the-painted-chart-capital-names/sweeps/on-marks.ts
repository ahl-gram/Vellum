// Issue #1611: ruling 6 of Issue #1616 recounted for the one arm that moves names. node out/1611-capital-names/sweeps/on-marks.ts 1 120 : painted, panels moved, key on. "On a mark" is a name whose letters' box meets another place's mark box by more than half of one percent of the smaller, as Issue #1616's sweeps/names.ts counted it, with the realms' names beside them. "Lost" is a name today's own map prints (its key on) that the painted one does not.
import { writeFileSync } from "node:fs";
import { polyBoxOverlapFraction } from "../../../src/render/geometry.ts";
import { layOut } from "../../../src/render/map-renderer.ts";
import { under } from "../mock/arms.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { corners } from "../mock/names.ts";
import { OUT } from "../mock/out-root.ts";
import { planSheet } from "../mock/sheet.ts";
import { every } from "../mock/words.ts";
import { worldOf } from "../mock/worlds.ts";
const [from, to] = process.argv.slice(2).map(Number) as [number, number], out: string[] = [];
for (const arm of ["as-ruled", "size"] as const) under(arm, () => {
  const on: string[] = [], realms: string[] = [], lost: string[] = []; const charts = new Set<number>();
  for (let seed = from; seed <= to; seed++) {
    const world = worldOf(seed), p = planSheet(world, LOOKS.deep, { dress: DRESSES.brush, key: "vellum", panels: "move" });
    const hit = (ink: ReturnType<typeof corners>, own: number): boolean => p.seats.some((s) => s.i !== own && polyBoxOverlapFraction(ink, s.box) > 0.005);
    for (const n of p.placed) if (hit(corners(n.box), n.seat.i)) { on.push(`${n.seat.name} ${seed}`); charts.add(seed); }
    for (const n of p.waters) if (hit([...n.ink], -1)) { on.push(`${n.name} ${seed}`); charts.add(seed); }
    for (const r of p.realmSets) if (hit(corners(r.box), -1)) realms.push(`${r.name} ${seed}`);
    const { labelled: l } = layOut(world, { style: "antique", legend: true }), text = (ns: Parameters<typeof every>[0][]): string[] => ns.flatMap(every).filter((n) => n.tag === "text" && n.attrs["aria-hidden"] !== "true").map((n) => n.children.map((c) => (typeof c === "string" ? c : c.children.join(""))).join("").toUpperCase());
    const has = new Set(text([...p.over])); for (const t of text([l.settlements, l.featureLabels.node])) if (!has.has(t)) lost.push(`${t} ${seed}`);
  }
  out.push(`${arm}: names of places, waters and woods on another place's mark ${on.length} on ${charts.size} charts; realms' names on a mark ${realms.length}${realms.length ? ` (${realms.join("; ")})` : ""}; printed by today's map and not here ${lost.length}${lost.length ? ` (${lost.join("; ")})` : ""}`);
});
writeFileSync(`${OUT}/data/on-marks.txt`, `${out.join("\n")}\n`); console.log(out.join("\n"));
