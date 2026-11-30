import { test } from "node:test";
import assert from "node:assert/strict";
import { STYLES } from "../../src/render/style.ts";
import { clamp } from "../../src/core/math.ts";
import { buildProspectInput } from "../../src/prospect/input.ts";
import { eraFor } from "../../src/prospect/caption.ts";
import { plateSurroundings } from "../../src/prospect/surroundings.ts";
import { sampleBilinear } from "../../src/prospect/transect.ts";
import { VIEW_X0, VIEW_X1 } from "../../src/prospect/geometry.ts";
import { VIEW_BOTTOM, VIEW_TOP } from "../../src/prospect/birdseye/window.ts";
import { planTown } from "../../src/prospect/town-plan/plan.ts";
import { composeBirdseye } from "../../src/prospect/birdseye/compose.ts";
import { planFrame } from "../../src/prospect/plan-view/frame.ts";
import { composePlan } from "../../src/prospect/plan-view/compose.ts";
import { engravePlan, planPlate } from "../../src/prospect/plan-view/plate.ts";
import { meets, places } from "../../test-support/plate-places.ts";
import { worldFor } from "../../test-support/seed-worlds.ts";

type Place = ReturnType<typeof places>[number];

const SEEDS = [1, 7, 42] as const;

const engraved = new Map<string, ReturnType<typeof engravePlan>>();
const plate = (p: Place) => {
  const id = `${p.input.seed}:${p.index}`;
  if (!engraved.has(id)) engraved.set(id, engravePlan(p.w, p.input, STYLES.antique, p.year));
  return engraved.get(id)!;
};

test("a plan stands the bird's-eye's own lean houses and its key, letter for letter", () => {
  let ruins = 0;
  let compared = 0;
  for (const seed of SEEDS) {
    for (const p of places(seed)) {
      const s = plateSurroundings(p.w, p.index, p.year);
      const bird = composeBirdseye(p.w, p.input, p.year, s);
      const plan = composePlan(p.w, p.input, p.year, s);
      const where = `seed ${seed} index ${p.index}`;
      const planHouses = (plan.town?.houseGrid ?? []).map((q) => `${q.x},${q.y}`).sort();
      const birdHouses = (bird.town?.items ?? [])
        .flatMap((i) => (i.kind === "house" ? [`${i.grid.x},${i.grid.y}`] : []))
        .sort();
      assert.deepEqual(planHouses, birdHouses, `${where}: houses`);
      assert.deepEqual(
        plan.key.map((k) => `${k.letter}. ${k.label}`),
        bird.key.map((k) => `${k.letter}. ${k.label}`),
        `${where}: key`,
      );
      compared++;
      if (eraFor(p.input, p.year) === "ruined") ruins++;
    }
  }
  assert.equal(compared, 78, "seventy-eight places compared");
  assert.equal(ruins, 6, "six of them ruins");
});

test("a plan draws its whole wall inside the view, north at the top and east to the right", () => {
  let walled = 0;
  for (const seed of SEEDS) {
    for (const p of places(seed)) {
      const wall = plate(p).geometry.town?.wall ?? null;
      if (wall === null) continue;
      walled++;
      const where = `seed ${seed} index ${p.index}`;
      for (const q of wall.ring)
        assert.ok(
          q.x >= VIEW_X0 && q.x <= VIEW_X1 && q.y >= VIEW_TOP && q.y <= VIEW_BOTTOM,
          `${where}: a wall point leaves the view`,
        );
      for (let i = 1; i < wall.grid.length; i++) {
        const g: { x: number; y: number } = {
          x: wall.grid[i]!.x - wall.grid[0]!.x,
          y: wall.grid[i]!.y - wall.grid[0]!.y,
        };
        const d: { x: number; y: number } = {
          x: wall.ring[i]!.x - wall.ring[0]!.x,
          y: wall.ring[i]!.y - wall.ring[0]!.y,
        };
        if (Math.abs(g.x) > 0.01) assert.equal(Math.sign(d.x), Math.sign(g.x), `${where}: east is not to the right`);
        if (Math.abs(g.y) > 0.01) assert.equal(Math.sign(d.y), Math.sign(g.y), `${where}: south is not down`);
      }
    }
  }
  assert.equal(walled, 30, "thirty walled places");
});

const CORNERS: ReadonlyArray<readonly [number, number, number | null, string | null]> = [
  [42, 0, null, "bottom-right"], // Laukuwelua
  [30, 0, null, "bottom-right"], // Grurgthohold
  [1, 1, null, "bottom-right"], // Mectlan
  [7, 4, null, "top-left"], // Tau
  [42, 10, null, "bottom-right"], // Lokai
  [42, 25, null, "bottom-right"], // Haireno
  [26, 22, null, "bottom-right"], // Voorea
  [42, 22, null, "bottom-right"], // Homaitani
  [42, 0, 400, null], // Laukuwelua before its founding
  [21, 0, null, "top-right"], // Gru
  [271, 0, null, "bottom-left"], // Luachipec
];

test("the key takes the corner covering the fewest houses and numbers, and never the sea's name or a neighbour", () => {
  const corners = CORNERS.map(([seed, index, year]) => {
    const w = worldFor(seed);
    return engravePlan(w, buildProspectInput(w, index), STYLES.antique, year ?? w.title.year).corner;
  });
  assert.deepEqual(
    corners,
    CORNERS.map((c) => c[3]),
    "the key's corner at the key sheet's eleven places",
  );
  for (const seed of SEEDS) {
    for (const p of places(seed)) {
      const r = plate(p);
      const where = `seed ${seed} index ${p.index}`;
      assert.ok(r.keyBox !== null, `${where}: a key`);
      if (r.seaBox !== null) assert.ok(!meets(r.seaBox, r.keyBox), `${where}: key over the sea's name`);
      for (const n of r.names) assert.ok(!meets(n, r.keyBox), `${where}: key over a neighbour`);
    }
  }
});

test("no two key numbers meet, a number leaving its north-east seat where that one is taken", () => {
  for (const seed of [...SEEDS, 26]) {
    for (const p of places(seed)) {
      const { tags } = plate(p);
      for (let i = 0; i < tags.length; i++)
        for (let j = i + 1; j < tags.length; j++)
          assert.ok(
            !meets(tags[i]!.box, tags[j]!.box),
            `seed ${seed} index ${p.index}: numbers ${tags[i]!.n} and ${tags[j]!.n} meet`,
          );
    }
  }
  const voorea = places(26).find((p) => p.index === 22)!;
  const r = plate(voorea);
  const entries = r.key.filter((k) => k.x !== null && k.y !== null);
  let moved = 0;
  for (let i = 0; i < r.tags.length; i++) {
    const seat = {
      x: clamp(entries[i]!.x!, VIEW_X0 + 8, VIEW_X1 - 8),
      y: clamp(entries[i]!.y!, VIEW_TOP + 10, VIEW_BOTTOM - 4),
    };
    if (r.tags[i]!.x !== seat.x || r.tags[i]!.y !== seat.y) moved++;
  }
  assert.equal(moved, 1, "Voorea seats one number off its north-east seat");
});

test("the sea's name lies on open water wherever it is lettered, and is left to the key where none is open", () => {
  let lettered = 0;
  let keyed = 0;
  for (const seed of SEEDS) {
    for (const p of places(seed)) {
      const r = plate(p);
      const sea = plateSurroundings(p.w, p.index, p.year).seaName;
      const where = `seed ${seed} index ${p.index}`;
      assert.ok(sea !== null && r.key.some((k) => k.label === sea), `${where}: the key names the sea`);
      if (r.seaBox === null) {
        keyed++;
        continue;
      }
      lettered++;
      const plan = planTown(p.w, p.index);
      const F = planFrame(plan.centre, plan.radius);
      for (let x = r.seaBox.x0; x <= r.seaBox.x1; x += 0.5) {
        for (let y = r.seaBox.y0; y <= r.seaBox.y1; y += 0.5) {
          const g = F.from({ x, y });
          assert.ok(
            sampleBilinear(p.w.elev, g.x, g.y) <= p.w.seaLevel,
            `${where}: the sea's name lies on land at ${x}, ${y}`,
          );
        }
      }
    }
  }
  assert.ok(lettered >= 10, `the name is lettered at ${lettered} places`);
  assert.ok(keyed >= 1, `the name is left to the key at ${keyed} places`);
  const mectlan = plate(places(1).find((p) => p.index === 1)!);
  assert.equal(mectlan.seaBox, null, "Mectlan's sea's name is left to the key");
});

test("every ship a plan stands rides on water and keeps twelve units inside the view", () => {
  let ships = 0;
  for (const seed of SEEDS) {
    for (const p of places(seed)) {
      const plan = planTown(p.w, p.index);
      const F = planFrame(plan.centre, plan.radius);
      for (const ship of plate(p).geometry.ships) {
        ships++;
        const g = F.from(ship);
        const where = `seed ${seed} index ${p.index}`;
        assert.ok(sampleBilinear(p.w.elev, g.x, g.y) <= p.w.seaLevel, `${where}: a ship rides on land`);
        assert.ok(
          ship.x >= VIEW_X0 + 11.99 &&
            ship.x <= VIEW_X1 - 11.99 &&
            ship.y >= VIEW_TOP + 11.99 &&
            ship.y <= VIEW_BOTTOM - 11.99,
          `${where}: a ship stands within twelve units of the frame`,
        );
      }
    }
  }
  assert.ok(ships >= 50, `the three seeds stand ${ships} ships`);
});

test("before its founding a plan has no town, no ship and no key, and a ruin keeps fewer houses and no landmark", () => {
  const w = worldFor(42);
  const early = engravePlan(w, buildProspectInput(w, 0), STYLES.antique, 400);
  assert.equal(early.era, "before-founding");
  assert.equal(early.geometry.town, null, "no town before the founding");
  assert.deepEqual(early.geometry.ships, [], "no ship before the founding");
  assert.deepEqual(early.key, [], "no key before the founding");
  assert.equal(early.keyBox, null, "no key panel before the founding");
  let ruins = 0;
  for (const seed of SEEDS) {
    for (const p of places(seed)) {
      if (eraFor(p.input, p.year) !== "ruined") continue;
      ruins++;
      const before = p.input.ruinedYear! - 1;
      const kept = composePlan(p.w, p.input, p.year, plateSurroundings(p.w, p.index, p.year)).town!;
      const whole = composePlan(p.w, p.input, before, plateSurroundings(p.w, p.index, before)).town!;
      const where = `seed ${seed} index ${p.index}`;
      assert.ok(
        whole.marks.some((m) => m.kind === "church" || m.kind === "market"),
        `${where}: the town stood with a church or a market`,
      );
      assert.deepEqual(kept.marks, [], `${where}: the ruin keeps no landmark`);
      assert.ok(kept.houses.length < whole.houses.length, `${where}: the ruin keeps fewer houses`);
    }
  }
  assert.equal(ruins, 6, "six ruins");
});

// 2026-11-29, ruled at Issue #1492 comment 7266059288 (ruling 5): the heaviest plan of every place of seeds 1 to 40 and 42 and the capitals of seeds 43 to 300, plus 5%; built, the heaviest is seed 78's capital in the ink at 274,303 bytes.
const LIMIT = 282 * 1024;

test("no plan passes the ruled limit of 282.0 KB", () => {
  for (const seed of [78, 16]) {
    const w = worldFor(seed);
    for (const dress of ["antique", "ink"] as const)
      assert.ok(
        Buffer.byteLength(planPlate(w, 0, STYLES[dress], w.title.year), "utf8") <= LIMIT,
        `seed ${seed} ${dress} over the limit`,
      );
  }
});
