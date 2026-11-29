import { test } from "node:test";
import assert from "node:assert/strict";
import { STYLES } from "../../src/render/style.ts";
import { buildProspectInput, type ProspectInput } from "../../src/prospect/input.ts";
import { composeProspect } from "../../src/prospect/compose.ts";
import { eraFor } from "../../src/prospect/caption.ts";
import { prospectPlate } from "../../src/prospect/finished.ts";
import { PLATE_H, VIEW_X0, VIEW_X1, groundingViolations, type ProspectGeometry } from "../../src/prospect/geometry.ts";
import { viewRight } from "../../src/prospect/transect.ts";
import { planTown } from "../../src/prospect/town-plan/plan.ts";
import type { PlanPoint, TownPlan } from "../../src/prospect/town-plan/types.ts";
import { quantized } from "../../src/prospect/birdseye/compose.ts";
import { utf8Bytes } from "../../src/prospect/birdseye/plate.ts";
import { composeWorldProspect } from "../../src/prospect/plan-skyline.ts";
import { fnv1a } from "../../test-support/dress-svg.ts";
import { worldFor } from "../../test-support/seed-worlds.ts";

type Place = {
  readonly label: string;
  readonly input: ProspectInput;
  readonly plan: TownPlan;
  readonly g: ProspectGeometry;
};

const standingPlaces = (seeds: ReadonlyArray<number>): Place[] =>
  seeds.flatMap((seed) => {
    const w = worldFor(seed);
    return w.settlements.flatMap((_, i): Place[] => {
      const input = buildProspectInput(w, i);
      if (input.kind === "hamlet" || eraFor(input, w.title.year) !== "standing") return [];
      const plan = planTown(w, i);
      if (plan.blocks.length === 0) return [];
      return [{ label: `seed ${seed} index ${i}`, input, plan, g: composeWorldProspect(w, input, "standing") }];
    });
  });

const PLACES = standingPlaces([1, 7, 42]);

function acrossToday(input: ProspectInput, plan: TownPlan): (p: PlanPoint) => number {
  const today = composeProspect({ ...input, ruined: false });
  const left = Math.min(...today.masses.map((m) => m.x), ...today.walls.map((w) => w.x0));
  const right = Math.max(...today.masses.map((m) => m.x + m.w), ...today.walls.map((w) => w.x1));
  const r = viewRight(input.view);
  const u = (p: PlanPoint): number => (p.x - plan.centre.x) * r.dx + (p.y - plan.centre.y) * r.dy;
  const us = (plan.wall ?? plan.blocks.flat()).map(u);
  const lo = Math.min(...us);
  const hi = Math.max(...us);
  return (p) =>
    Math.min(
      VIEW_X1 - 4,
      Math.max(VIEW_X0 + 4, (left + right) / 2 + ((u(p) - (lo + hi) / 2) * (right - left)) / (hi - lo)),
    );
}

const facing = (p: Place): PlanPoint[] =>
  p.plan.gates
    .map((g) => g.at)
    .filter((at) => (at.x - p.plan.centre.x) * p.input.view.dx + (at.y - p.plan.centre.y) * p.input.view.dy < 0);

test("the view from the rise stands its keep where the town's plan stands it, across today's width, and one spire for the plan's church", () => {
  const keeps = PLACES.filter((p) => p.plan.landmarks.some((l) => l.kind === "keep"));
  assert.ok(keeps.length >= 9, "premise: the capitals and seats of seeds 1, 7 and 42 stand their keeps");
  for (const p of keeps) {
    const keep = p.g.masses.find((m) => m.form === "keep");
    const at = p.plan.landmarks.find((l) => l.kind === "keep")!.at;
    assert.ok(keep !== undefined, `${p.label}: a keep`);
    assert.ok(
      Math.abs(keep.x + keep.w / 2 - acrossToday(p.input, p.plan)(at)) < 1e-6,
      `${p.label}: the keep where the plan stands it`,
    );
  }
  for (const p of PLACES) {
    const churches = p.plan.landmarks.filter((l) => l.kind === "church").length;
    assert.equal(
      p.g.masses.filter((m) => m.form === "spire").length,
      churches,
      `${p.label}: one spire for the plan's church`,
    );
  }
});

test("a walled plan stands a near wall across the town with a gate wherever a gate of the plan faces the viewer and nowhere else, and an open plan stands none", () => {
  const walled = PLACES.filter((p) => p.plan.wall !== null);
  const open = PLACES.filter((p) => p.plan.wall === null);
  assert.ok(
    walled.some((p) => facing(p).length === 0),
    "premise: a walled plan with no gate facing the viewer",
  );
  assert.ok(
    walled.some((p) => facing(p).length > 0),
    "premise: a walled plan with a gate facing the viewer",
  );
  assert.ok(open.length > 0, "premise: open plans");
  for (const p of walled) {
    const xs = facing(p).map(acrossToday(p.input, p.plan));
    const gates = p.g.walls.filter((w) => w.gate);
    assert.ok(p.g.walls.length > 0, `${p.label}: a wall`);
    assert.equal(
      gates.length > 0,
      xs.length > 0,
      `${p.label}: a gate exactly when a gate of the plan faces the viewer`,
    );
    for (const w of gates)
      assert.ok(
        xs.some((x) => Math.abs((w.x0 + w.x1) / 2 - x) < 1e-6),
        `${p.label}: each gate stands where a gate of the plan does`,
      );
  }
  for (const p of open) assert.equal(p.g.walls.length, 0, `${p.label}: an open plan stands no wall`);
});

test("a town of the fens stands its plan's wall from the rise, as from above (Feniril, seed 39 index 3)", () => {
  const w = worldFor(39);
  const input = buildProspectInput(w, 3);
  assert.equal(eraFor(input, w.title.year), "standing", "premise: standing at the present");
  assert.ok(planTown(w, 3).wall !== null, "premise: its plan is walled");
  assert.equal(
    composeProspect({ ...input, ruined: false }).walls.length,
    0,
    "premise: today's fen town stands no wall",
  );
  assert.ok(composeWorldProspect(w, input, "standing").walls.length > 0, "the plan's wall stands");
});

test("every standing settlement of seeds 1 and 42 stands its skyline from the plan on its ground, every raised house behind a front, inside the plate", () => {
  const sweep = PLACES.filter((p) => p.input.seed !== 7);
  assert.ok(sweep.length >= 48, "premise: seeds 1 and 42 stand 48 planned settlements");
  for (const p of sweep) {
    assert.deepEqual(groundingViolations(p.g), [], `${p.label}: grounded`);
    assert.ok(p.g.masses.length > 0, `${p.label}: a skyline`);
    for (const m of p.g.masses) {
      assert.ok(m.x >= VIEW_X0 - 2 && m.x + m.w <= VIEW_X1 + 2, `${p.label}: mass in view`);
      assert.ok(m.base - m.h > 0 && m.base < PLATE_H, `${p.label}: mass in plate`);
    }
  }
});

test("a village whose plan stands no block keeps today's skyline from the rise (Zved, seed 5 index 24)", () => {
  const w = worldFor(5);
  const input = buildProspectInput(w, 24);
  assert.equal(eraFor(input, w.title.year), "standing", "premise: standing at the present");
  assert.equal(planTown(w, 24).blocks.length, 0, "premise: its plan stands no block");
  assert.deepEqual(composeWorldProspect(w, input, "standing"), composeProspect({ ...input, ruined: false }));
});

// 2026-11-29: read at b52b5124 on darwin arm64 off the build staged in the planner's tree (Issue #1521 plan, 1521-readings.log); seed 3 index 19 is a ruin at the present, so its sum is compose-world.test.ts's. Re-read on 2026-11-29 after Issue #1200 PR #1529 made the geometry's `index` a `subject`: each of the five old sums comes back when the `subject` object is written back as `index`.
const PINNED: ReadonlyArray<{ seed: number; index: number; sum: number }> = [
  { seed: 42, index: 0, sum: 3593206888 }, // Laukuwelua, capital, harbor
  { seed: 42, index: 5, sum: 655533729 }, // Loatunui, town, harbor
  { seed: 1, index: 1, sum: 2601562677 }, // Mectlan, seat
  { seed: 3, index: 19, sum: 939053980 }, // Saharabad, village, inland + ruined
  { seed: 7, index: 3, sum: 2454913592 }, // Wutoanu, town, harbor
];

test("pinned skyline checksums freeze the view from the rise drawn from the plan", () => {
  for (const { seed, index, sum } of PINNED) {
    const w = worldFor(seed);
    const input = buildProspectInput(w, index);
    const g = composeWorldProspect(w, input, eraFor(input, w.title.year));
    assert.equal(fnv1a(JSON.stringify(quantized(g))), sum, `skyline checksum for seed ${seed} index ${index}`);
  }
});

// Alex, 2026-11-26: ruling 3 of Issue #793 comment 7181779471, 240 KB per skyline, a limit every town holds by comment 7192821132 (D1), held here by this test on the two heaviest capitals and no thinning step (Alex, 2026-11-29, Issue #1521 comment 7261836493, ruling 3).
const RULED_BYTES = 240 * 1024;
const HEAVIEST = [
  [16, 0],
  [180, 0],
] as const;

test("no view from the rise passes the ruled 240 KB: the heaviest capitals of seeds 1 to 300, in both dresses", () => {
  assert.ok(
    HEAVIEST.every(([seed, i]) => worldFor(seed).settlements[i]!.kind === "capital"),
    "premise: each is its world's capital",
  );
  for (const [seed, i] of HEAVIEST)
    for (const dress of ["antique", "ink"] as const) {
      const w = worldFor(seed);
      const bytes = utf8Bytes(prospectPlate(w, i, STYLES[dress], w.title.year));
      assert.ok(bytes <= RULED_BYTES, `seed ${seed}'s capital in ${dress}: ${bytes} bytes`);
    }
});
