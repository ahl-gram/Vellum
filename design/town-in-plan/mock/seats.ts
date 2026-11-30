// Issue #1492 round: two checks over the census the weights do not make. Whether a sea's name the plan letters ever stands over land: its whole ink box sampled every half unit against the world's height. And how much of the town the key panel covers in its clearest corner, as drawn (the footprint and 1.2 cells of country filling the view's height) and if the view held 2.4 or 3.6 cells of country instead, the town drawn smaller about the same centre. Fails closed. Run from the tree: node out/1492/mock/seats.ts <from> <to> <all|capitals> <label>
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { STYLES } from "../../../src/render/style.ts";
import { prospectKind } from "../../../src/prospect/input.ts";
import { sampleBilinear } from "../../../src/prospect/transect.ts";
import { planTown } from "../../../src/prospect/town-plan/plan.ts";
import { VIEW_X0, VIEW_X1 } from "../../../src/prospect/geometry.ts";
import { VIEW_BOTTOM, VIEW_TOP } from "../../../src/prospect/birdseye/window.ts";
import { engravePlan } from "./plan-plate.ts";
import { CXV, CYV, COUNTRY, planFrame } from "./plan-frame.ts";
import { OUT_ROOT } from "./root.ts";

const [fromArg, toArg, scope, label] = process.argv.slice(2);
const seeds: number[] = [];
for (let s = Number(fromArg); s <= Number(toArg); s++) seeds.push(s);
if (label === "a") seeds.push(42);
const rows: string[] = [];
const failures: string[] = [];
for (const seed of seeds) {
  const w = generateWorld(defaultRecipe(seed));
  const year = w.title.year;
  w.settlements.forEach((s, index) => {
    const kind = prospectKind(w, s, index);
    if (kind === "hamlet" || (scope === "capitals" && kind !== "capital")) return;
    try {
      const p = engravePlan(w, index, STYLES.antique, year, "a");
      const plan = planTown(w, index);
      const F = planFrame(plan.centre, plan.radius);
      let overLand = 0;
      if (p.seaBox !== null)
        for (let y = p.seaBox.y0; y <= p.seaBox.y1; y += 0.5)
          for (let x = p.seaBox.x0; x <= p.seaBox.x1; x += 0.5) {
            const g = F.from({ x, y });
            if (sampleBilinear(w.elev, g.x, g.y) > w.seaLevel) overLand++;
          }
      const marks = p.geometry.town?.marksForSeat ?? [];
      const covered: Record<string, number> = {};
      if (p.keyBox !== null && p.corner !== null) {
        const b = p.keyBox;
        const W = b.x1 - b.x0;
        const H = b.y1 - b.y0;
        const left = p.corner.endsWith("left");
        const top = p.corner.startsWith("top");
        const gapX = left ? b.x0 - VIEW_X0 : VIEW_X1 - b.x1;
        const gapY = top ? b.y0 - VIEW_TOP : VIEW_BOTTOM - b.y1;
        const boxes = [
          { x0: VIEW_X1 - gapX - W, y0: VIEW_BOTTOM - gapY - H },
          { x0: VIEW_X0 + gapX, y0: VIEW_BOTTOM - gapY - H },
          { x0: VIEW_X1 - gapX - W, y0: VIEW_TOP + gapY },
          { x0: VIEW_X0 + gapX, y0: VIEW_TOP + gapY },
        ].map((c) => ({ x0: c.x0 - 4, x1: c.x0 + W + 4, y0: c.y0 - 4, y1: c.y0 + H + 4 }));
        for (const country of [COUNTRY, 2.4, 3.6]) {
          const f = (plan.radius + COUNTRY) / (plan.radius + country);
          const scaled = marks.map((m) => ({ x: CXV + (m.x - CXV) * f, y: CYV + (m.y - CYV) * f }));
          covered[String(country)] = Math.min(...boxes.map((bx) => scaled.filter((m) => m.x > bx.x0 && m.x < bx.x1 && m.y > bx.y0 && m.y < bx.y1).length));
        }
      }
      rows.push(JSON.stringify({ seed, index, name: s.name, kind, marks: marks.length, named: p.seaNamed, overLand, covered }));
    } catch (err) {
      failures.push(`seed ${seed} index ${index}: ${err instanceof Error ? err.message : String(err)}`);
    }
  });
}
if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}
mkdirSync(`${OUT_ROOT}measure/`, { recursive: true });
const out = `${OUT_ROOT}measure/seats-${label}.jsonl`;
writeFileSync(`${out}.part`, rows.join("\n") + "\n");
renameSync(`${out}.part`, out);
console.log(`${rows.length} places to ${out}`);
