// node out/1200-round/measure/time-b.ts   (from the designer tree's root; Issue #1200 design round, no source edited)
// What direction B adds to the time a plate takes to engrave, in Node: the control and B drawn alternately for three hamlets (inland, river, sea), 30 rounds after 5 warm-up rounds, median milliseconds per plate. A comparison on one machine at one moment, never a bound.
import { performance } from "node:perf_hooks";
import { PLACES } from "../mock/places.ts";
import { A, B, CONTROL, draw, findHamlet } from "../mock/render.ts";

const slugs = ["42-kaki", "42-raukona", "42-poakoa-loatunui"];
const median = (xs: number[]): number => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)]!;
for (const slug of slugs) {
  const place = PLACES.find((p) => p.slug === slug)!;
  const { world, hamlet } = findHamlet(place);
  const t: Record<string, number[]> = { control: [], a: [], b: [] };
  for (let round = 0; round < 35; round++) {
    for (const arm of [CONTROL, A, B]) {
      const t0 = performance.now();
      draw(place, world, hamlet, arm, "antique");
      const dt = performance.now() - t0;
      if (round >= 5) t[arm.id]!.push(dt);
    }
  }
  console.log(`${slug}: median ms per plate, control ${median(t["control"]!).toFixed(1)}, A ${median(t["a"]!).toFixed(1)}, B ${median(t["b"]!).toFixed(1)}`);
}
