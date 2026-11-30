// Issue #1492 round: the plan plate's geometry, the town from directly above, north up, from `planTown` (Issue #793) on the world sheet's ground, rounded to three decimals before the dress reads it as `composeBirdseye` rounds (src/prospect/birdseye/compose.ts). The houses, the ruin's houses and the key are the bird's-eye's own: `planHouses(plan, kind, "lean")`, the stream `spike-ruin:<index>`, and `planKey` filtered by era and cut by `withinKey`, exactly as `townLayer` and `composeBirdseye` take them.
import type { World } from "../../../src/world/types.ts";
import { createRng } from "../../../src/core/rng.ts";
import type { Pt } from "../../../src/prospect/geometry.ts";
import type { ProspectInput } from "../../../src/prospect/input.ts";
import { settlementIndexOf } from "../../../src/prospect/subject.ts";
import { eraFor, type PlateEra } from "../../../src/prospect/caption.ts";
import type { PlateKeyEntry } from "../../../src/prospect/key.ts";
import { ruinedBy, type Surroundings } from "../../../src/prospect/surroundings.ts";
import { sampleBilinear } from "../../../src/prospect/transect.ts";
import { planTown } from "../../../src/prospect/town-plan/plan.ts";
import type { PlanPoint, TownPlan } from "../../../src/prospect/town-plan/types.ts";
import { dist, distanceToPolyline, insideRing, lineRingCrossings, nearestOnPolyline, unit } from "../../../src/prospect/town-plan/geom.ts";
import { quantized } from "../../../src/prospect/birdseye/compose.ts";
import { planHouses } from "../../../src/prospect/birdseye/houses.ts";
import { townGround } from "../../../src/prospect/birdseye/town.ts";
import { planKey, withinKey } from "../../../src/prospect/birdseye/names.ts";
import type { BirdseyeKind } from "../../../src/prospect/birdseye/types.ts";
import { inView, planFrame } from "./plan-frame.ts";
import { contours, hachures, heightsOver, landRings, scatterIn, seaGrid, waysIn, type PlanScatter, type SeaGrid, type Stroke } from "./plan-country.ts";

export type PlanHouseQuad = ReadonlyArray<Pt>;
export type PlanMark =
  | { readonly kind: "church"; readonly at: Pt; readonly great: boolean }
  | { readonly kind: "keep"; readonly at: Pt; readonly scale: number }
  | { readonly kind: "market"; readonly at: Pt };
export type PlanShip = { readonly x: number; readonly y: number; readonly len: number; readonly dx: number; readonly dy: number; readonly great: boolean };
export type PlanNeighbour = { readonly x: number; readonly y: number; readonly name: string; readonly steeple: boolean; readonly houses: ReadonlyArray<Pt> };
export type PlanTown = {
  readonly ground: ReadonlyArray<ReadonlyArray<Pt>>;
  readonly blocks: ReadonlyArray<ReadonlyArray<Pt>>;
  readonly houses: ReadonlyArray<PlanHouseQuad>;
  readonly houseGrid: ReadonlyArray<PlanPoint>;
  readonly marks: ReadonlyArray<PlanMark>;
  readonly bridges: ReadonlyArray<readonly [Pt, Pt]>;
  readonly wall: { readonly ring: ReadonlyArray<Pt>; readonly towers: ReadonlyArray<Pt>; readonly gates: ReadonlyArray<Pt> } | null;
  readonly marksForSeat: ReadonlyArray<Pt>;
};
export type PlanGeometry = {
  readonly seed: number;
  readonly index: number;
  readonly kind: BirdseyeKind;
  readonly era: PlateEra;
  readonly k: number;
  readonly land: ReadonlyArray<ReadonlyArray<Pt>>;
  readonly contours: ReadonlyArray<ReadonlyArray<Pt>>;
  readonly hachures: ReadonlyArray<Stroke>;
  readonly rivers: ReadonlyArray<ReadonlyArray<Pt>>;
  readonly roads: ReadonlyArray<ReadonlyArray<Pt>>;
  readonly scatter: ReadonlyArray<PlanScatter>;
  readonly town: PlanTown | null;
  readonly quay: ReadonlyArray<Pt> | null;
  readonly ships: ReadonlyArray<PlanShip>;
  readonly neighbours: ReadonlyArray<PlanNeighbour>;
  readonly sea: SeaGrid;
  readonly seaName: string | null;
  readonly key: ReadonlyArray<PlateKeyEntry>;
};

const TAG_DX = 5;
const TAG_DY = 5;

function riverDirection(world: World, at: PlanPoint): PlanPoint {
  let t: PlanPoint = { x: 1, y: 0 };
  let best = Infinity;
  for (const r of world.rivers)
    for (let i = 0; i + 1 < r.points.length; i++) {
      const a = r.points[i]!;
      const b = r.points[i + 1]!;
      const d = dist(nearestOnPolyline(at, [a, b]), at);
      if (d < best) {
        best = d;
        t = unit(b.x - a.x, b.y - a.y) ?? t;
      }
    }
  return t;
}

function houseQuads(plan: TownPlan, kind: BirdseyeKind, standing: boolean, to: (p: PlanPoint) => Pt) {
  const lean = planHouses(plan, kind, "lean");
  const pick = createRng(plan.seed).fork(`spike-ruin:${plan.index}`);
  const kept = standing ? lean : lean.filter(() => pick.next() < 0.3);
  return {
    grid: kept.map((h) => h.at),
    quads: kept.map((h) => {
      const t = { x: -h.n.y, y: h.n.x };
      const c = (a: number, b: number): Pt => to({ x: h.at.x + (t.x * h.w * a) / 2 + (h.n.x * h.d * b) / 2, y: h.at.y + (t.y * h.w * a) / 2 + (h.n.y * h.d * b) / 2 });
      return [c(-1, -1), c(1, -1), c(1, 1), c(-1, 1)];
    }),
  };
}

function townOf(world: World, plan: TownPlan, kind: BirdseyeKind, era: PlateEra, to: (p: PlanPoint) => Pt): PlanTown | null {
  if (era === "before-founding") return null;
  const standing = era === "standing";
  const houses = houseQuads(plan, kind, standing, to);
  const marks: PlanMark[] = [];
  if (standing)
    for (const l of plan.landmarks) {
      if (l.kind === "church") marks.push({ kind: "church", at: to(l.at), great: kind === "capital" || kind === "seat" });
      else if (l.kind === "keep") marks.push({ kind: "keep", at: to(l.at), scale: kind === "capital" ? 1 : 0.8 });
      else if (l.kind === "market") marks.push({ kind: "market", at: to(l.at) });
    }
  const bridges = plan.landmarks
    .filter((l) => l.kind === "bridge")
    .map((l): readonly [Pt, Pt] => {
      const t = riverDirection(world, l.at);
      return [to({ x: l.at.x - t.y * 0.34, y: l.at.y + t.x * 0.34 }), to({ x: l.at.x + t.y * 0.34, y: l.at.y - t.x * 0.34 })];
    });
  let wall: PlanTown["wall"] = null;
  if (standing && plan.wall !== null) {
    const towers: PlanPoint[] = [];
    for (const p of plan.wall) if (towers.length === 0 || dist(p, towers[towers.length - 1]!) >= 0.95) towers.push(p);
    const gates: PlanPoint[] = [];
    for (const g of plan.gates) if (!gates.some((s) => dist(s, g.at) < 0.25)) gates.push(g.at);
    wall = { ring: [...plan.wall, plan.wall[0]!].map(to), towers: towers.map(to), gates: gates.map(to) };
  }
  return {
    ground: plan.wall === null ? [] : townGround(world, plan.centre, plan.wall).map((r) => r.map(to)),
    blocks: plan.blocks.map((b) => b.map(to)),
    houses: houses.quads,
    houseGrid: houses.grid,
    marks,
    bridges,
    wall,
    marksForSeat: [...(plan.wall ?? []), ...plan.blocks.flat(), ...plan.streets.flat(), ...plan.landmarks.map((l) => l.at)].map(to),
  };
}

// Mine: ships from directly above round the plan's `harbour` landmark only (`harbourOf`'s rule in src/prospect/birdseye/harbour.ts), on a stream of the plan view's own.
function harbourIn(world: World, plan: TownPlan, kind: BirdseyeKind, era: PlateEra, to: (p: PlanPoint) => Pt, k: number) {
  const mark = plan.landmarks.find((l) => l.kind === "harbour");
  if (era !== "standing" || mark === undefined) return { quay: null, ships: [] };
  const rng = createRng(plan.seed).fork(`prospect:${plan.index}:plan:harbour`);
  const nearest = [...plan.quay].sort((a, b) => dist(nearestOnPolyline(mark.at, a), mark.at) - dist(nearestOnPolyline(mark.at, b), mark.at))[0];
  const along = (nearest ?? []).filter((p) => dist(p, mark.at) < 1.4 + plan.radius * 0.15);
  const quay = nearest !== undefined && nearest.length > 1 && along.length > 1 ? along.map(to) : null;
  const reach = 2 * (plan.radius * 0.6 + 1.2);
  const wanted = kind === "capital" ? 7 : kind === "village" ? 2 : 4;
  const ships: PlanShip[] = [];
  for (let n = 0; n < wanted; n++) {
    for (let tries = 0; tries < 16; tries++) {
      const g = { x: mark.at.x + (rng.next() - 0.5) * reach, y: mark.at.y + (rng.next() - 0.5) * reach };
      if (sampleBilinear(world.elev, g.x, g.y) > world.seaLevel - 0.002) continue;
      if (!inView(to(g), -12)) continue;
      if (plan.wall !== null && lineRingCrossings([mark.at, g], plan.wall).length > 1) continue;
      if (ships.some((s) => (s.x - to(g).x) * (s.x - to(g).x) + (s.y - to(g).y) * (s.y - to(g).y) < 0.36 * k * k)) continue;
      const great = kind !== "village" && rng.next() < 0.4;
      const d = unit(rng.next() - 0.5, rng.next() - 0.5) ?? { x: 1, y: 0 };
      ships.push({ ...to(g), len: k * (great ? 0.62 : 0.4), dx: d.x, dy: d.y, great });
      break;
    }
  }
  return { quay, ships };
}

// Mine: a neighbour standing under the town's own footprint, or within 0.8 cells of its wall, is left off, since its marks would stand on the wall.
function neighboursIn(world: World, plan: TownPlan, year: number, to: (p: PlanPoint) => Pt, k: number): PlanNeighbour[] {
  const index = plan.index;
  const rng = createRng(world.recipe.seed).fork(`prospect:${index}:plan:neighbours`);
  const out: PlanNeighbour[] = [];
  world.settlements.forEach((n, i) => {
    if (i === index || n.founded > year || ruinedBy(world, i, year)) return;
    const under = plan.wall === null ? dist(n, plan.centre) < plan.radius + 0.8 : insideRing(n, plan.wall) || distanceToPolyline(n, plan.wall, true) < 0.8;
    if (under) return;
    const p = to(n);
    if (!inView(p, -14)) return;
    const count = n.kind === "capital" ? 7 : n.kind === "town" ? 5 : 3;
    const houses: Pt[] = [];
    for (let h = 0; h < count; h++) houses.push({ x: p.x + (rng.next() - 0.5) * 0.6 * k, y: p.y + (rng.next() - 0.5) * 0.6 * k });
    out.push({ x: p.x, y: p.y, name: n.name, steeple: n.kind === "capital" || n.kind === "town", houses });
  });
  return out;
}

export function composePlan(world: World, input: ProspectInput, year: number, surroundings: Surroundings, turned = false): PlanGeometry {
  const index = settlementIndexOf(input.subject, "a plan");
  const kind = input.kind;
  if (kind === "hamlet") throw new RangeError(`a plan is drawn for a capital, seat, town or village, not ${input.name}`);
  const era = eraFor(input, year);
  const plan = planTown(world, index);
  const F = planFrame(plan.centre, plan.radius, turned ? input.view : undefined);
  const H = heightsOver(world, F);
  const { rivers, roads } = waysIn(world, F);
  const town = townOf(world, plan, kind, era, F.to);
  const sea = input.harbor ? surroundings.seaName : null;
  const key: PlateKeyEntry[] =
    era === "before-founding"
      ? []
      : withinKey(planKey(world, plan, kind, sea, surroundings.riverName).filter((d) => era === "standing" || d.of === "sea" || d.of === "world" || d.of === "bridge")).map(
          (d, i): PlateKeyEntry => {
            const a = d.at === null ? null : F.to(d.at);
            return { letter: String(i + 1), label: d.label, x: a === null ? null : a.x + TAG_DX, y: a === null ? null : a.y - TAG_DY, town: null };
          },
        );
  const harbour = harbourIn(world, plan, kind, era, F.to, F.k);
  return quantized({
    seed: input.seed,
    index,
    kind,
    era,
    k: F.k,
    land: landRings(world, H, F),
    contours: contours(world, H, F),
    hachures: hachures(world, F, town === null ? null : plan.wall),
    rivers,
    roads,
    scatter: scatterIn(world, F, createRng(input.seed).fork(`prospect:${index}:plan:land`), town === null ? 0 : plan.radius, town === null ? null : plan.wall),
    town,
    quay: harbour.quay,
    ships: harbour.ships,
    neighbours: neighboursIn(world, plan, year, F.to, F.k),
    sea: seaGrid(world, F),
    seaName: sea,
    key,
  });
}
