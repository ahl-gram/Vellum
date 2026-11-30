// Issue #1492 round: the facts the places stand on, and the stop condition read by command: the plan's houses and key are the bird's-eye's own at every place. Exits 1 on any disagreement. Run: node out/1492/mock/facts.ts
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import type { World } from "../../../src/world/types.ts";
import { buildProspectInput, prospectKind } from "../../../src/prospect/input.ts";
import { eraFor } from "../../../src/prospect/caption.ts";
import { plateSurroundings } from "../../../src/prospect/surroundings.ts";
import { composeBirdseye } from "../../../src/prospect/birdseye/compose.ts";
import { composePlan } from "./plan-compose.ts";
import { PLACES } from "./places.ts";

export function agreement(world: World, index: number, year: number): { houses: number; same: boolean; key: boolean; labels: string[] } {
  const input = buildProspectInput(world, index);
  const s = plateSurroundings(world, index, year);
  const bird = composeBirdseye(world, input, year, s);
  const plan = composePlan(world, input, year, s);
  const a = (bird.town?.items ?? []).flatMap((i) => (i.kind === "house" ? [`${i.grid.x},${i.grid.y}`] : [])).sort();
  const b = (plan.town?.houseGrid ?? []).map((p) => `${p.x},${p.y}`).sort();
  const keyA = bird.key.map((k) => `${k.letter}. ${k.label}`);
  const keyB = plan.key.map((k) => `${k.letter}. ${k.label}`);
  return { houses: b.length, same: a.length === b.length && a.every((v, i) => v === b[i]), key: keyA.length === keyB.length && keyA.every((v, i) => v === keyB[i]), labels: keyB };
}

if (import.meta.main) {
  const worlds = new Map<number, World>();
  let bad = 0;
  for (const p of PLACES) {
    if (!worlds.has(p.seed)) worlds.set(p.seed, generateWorld(defaultRecipe(p.seed)));
    const w = worlds.get(p.seed)!;
    const s = w.settlements[p.index]!;
    const year = p.year ?? w.title.year;
    const input = buildProspectInput(w, p.index);
    const ag = agreement(w, p.index, year);
    if (!ag.same || !ag.key) bad++;
    console.log(JSON.stringify({ slug: p.slug, seed: p.seed, index: p.index, name: s.name, kind: prospectKind(w, s, p.index), harbor: s.harbor, founded: s.founded, ruined: s.ruined, ruinedYear: input.ruinedYear, worldYear: w.title.year, year, era: eraFor(input, year), houses: ag.houses, housesAgree: ag.same, keyAgrees: ag.key, key: ag.labels }));
  }
  if (bad > 0) {
    console.error(`${bad} places disagree with the bird's-eye`);
    process.exit(1);
  }
}
