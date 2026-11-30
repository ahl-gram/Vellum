// Issue #1492 round: how long a world, a plan and today's two plates take, to size the census.
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { planTown } from "../../../src/prospect/town-plan/plan.ts";
import { birdseyePlate } from "../../../src/prospect/birdseye/plate.ts";
import { STYLES } from "../../../src/render/style.ts";
const t0 = performance.now();
const w = generateWorld(defaultRecipe(42));
const t1 = performance.now();
const p = planTown(w, 0);
const t2 = performance.now();
const svg = birdseyePlate(w, 0, STYLES.antique, w.title.year);
const t3 = performance.now();
console.log({ world: Math.round(t1 - t0), plan: Math.round(t2 - t1), birdseye: Math.round(t3 - t2), bytes: svg.length, settlements: w.settlements.length, year: w.title.year, name: w.settlements[0]!.name });
