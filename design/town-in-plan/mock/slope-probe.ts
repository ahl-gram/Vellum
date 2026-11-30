// Issue #1492 round: the fall of the ground across a plan's view, to set where a hachure starts (direction B).
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { minMax } from "../../../src/core/grid.ts";
import { sampleBilinear } from "../../../src/prospect/transect.ts";
import { planTown } from "../../../src/prospect/town-plan/plan.ts";
import { planFrame } from "./plan-frame.ts";
for (const [seed, index] of [[42, 0], [30, 0], [1, 1], [7, 4], [26, 22]] as const) {
  const w = generateWorld(defaultRecipe(seed));
  const plan = planTown(w, index);
  const F = planFrame(plan.centre, plan.radius);
  const span = minMax(w.elev).max - w.seaLevel;
  const e = (x: number, y: number) => sampleBilinear(w.elev, x, y);
  const s: number[] = [];
  for (let y = F.c.y - F.halfH; y < F.c.y + F.halfH; y += 0.25)
    for (let x = F.c.x - F.halfW; x < F.c.x + F.halfW; x += 0.25) {
      if (e(x, y) <= w.seaLevel) continue;
      const dx = (e(x + 0.25, y) - e(x - 0.25, y)) / (0.5 * span);
      const dy = (e(x, y + 0.25) - e(x, y - 0.25)) / (0.5 * span);
      s.push(Math.sqrt(dx * dx + dy * dy));
    }
  s.sort((a, b) => a - b);
  const q = (f: number) => s[Math.floor(f * (s.length - 1))]!.toFixed(4);
  console.log(seed, index, "n", s.length, "p10", q(0.1), "p50", q(0.5), "p90", q(0.9), "max", q(1));
}
