// Issue #1616, B: which of Issue #1130's two named charts, 75 (Fiela) and 84 (Leal beside Liomiomere), the redrawn marks bite harder on, and at what depth. node out/1616-second/probe/crowded.ts
import { boxesOverlap } from "../../../src/render/geometry.ts";
import { DRESSES } from "../mock/dress.ts"; import { landing } from "../mock/depths.ts"; import { LOOKS } from "../mock/looks.ts"; import { seatsOf } from "../mock/names.ts"; import { contextOf } from "../mock/sheet.ts"; import { closeUp, worldOf } from "../mock/worlds.ts";
import type { World } from "../../../src/world/types.ts";
const say = (id: string, w: World): void => { const seats = seatsOf(contextOf(w, LOOKS.deep), DRESSES.pen), pairs = seats.flatMap((a, i) => seats.slice(i + 1).filter((b) => boxesOverlap(a.box, b.box, 0)).map((b) => `${a.name} (${a.kind}) and ${b.name} (${b.kind})`)); console.log(`${id}: ${seats.length} places, ${pairs.length} pairs of marks that touch${pairs.length ? `: ${pairs.join("; ")}` : ""}`); };
for (const [seed, name] of [[75, "Fiela"], [84, "Leal"]] as const) { say(`chart ${seed}, whole map`, worldOf(seed)); for (const d of [1, 2, 3, 4, 5]) say(`  ${name}, depth ${d}`, closeUp(landing(seed, name, d)).world); }
for (const seed of [42, 61, 47, 34]) say(`chart ${seed}, whole map`, worldOf(seed));
