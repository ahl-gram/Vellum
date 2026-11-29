import { createRng, type Rng } from "../core/rng.ts";
import { minMax } from "../core/grid.ts";
import type { World } from "../world/types.ts";
import type { ProspectInput } from "./input.ts";
import type { PlateEra } from "./caption.ts";
import { composeProspect } from "./compose.ts";
import { settlementIndexOf } from "./subject.ts";
import { TIERS } from "./masses.ts";
import {
  BACK_ROW_RAISE,
  RIDGE_SCALE,
  VIEW_X0,
  VIEW_X1,
  WALLED_KEEP_RAISE,
  covered,
  groundAt,
  mergeIntervals,
  type Ground,
  type Mass,
  type ProspectGeometry,
  type WallSegment,
} from "./geometry.ts";
import { sampleBilinear, viewRight } from "./transect.ts";
import { planTown } from "./town-plan/plan.ts";
import type { PlanPoint, TownPlan } from "./town-plan/types.ts";
import { planHouses } from "./birdseye/houses.ts";
import type { BirdseyeKind } from "./birdseye/types.ts";

// The round's skyline (Issue #793 ruling 4, design/town-plans/mock/profile.ts): px of height per unit of relative climb as a share of RIDGE_SCALE, its cap, the height scale, and the least px between two gates of the near wall. Picked to make the picture.
const CLIMB_SHARE = 0.35;
const CLIMB_CAP = 22;
const HS = 1.1;
const GATE_GAP = 14;

type UV = { readonly u: number; readonly v: number };
type Stood = UV & { readonly e: number };

type Frame = {
  readonly uv: (p: PlanPoint) => UV;
  readonly rel: (p: PlanPoint) => number;
  readonly X: (u: number) => number;
  readonly umin: number;
  readonly umax: number;
  readonly narrow: number;
};

type Rows = {
  readonly houses: ReadonlyArray<Stood>;
  readonly vSplit: number;
  readonly climb: (e: number) => number;
  readonly tier: (typeof TIERS)[BirdseyeKind];
  readonly ground: Ground;
};

function frameOf(world: World, input: ProspectInput, plan: TownPlan, today: ProspectGeometry): Frame {
  const right = viewRight(input.view);
  const view = input.view;
  const c = plan.centre;
  const span = minMax(world.elev).max - world.seaLevel || 1;
  const uv = (p: PlanPoint): UV => ({
    u: (p.x - c.x) * right.dx + (p.y - c.y) * right.dy,
    v: (p.x - c.x) * view.dx + (p.y - c.y) * view.dy,
  });
  const us = (plan.wall ?? plan.blocks.flat()).map((p) => uv(p).u);
  const umin = Math.min(...us);
  const umax = Math.max(...us);
  const t0 = Math.min(...today.masses.map((m) => m.x), ...today.walls.map((w) => w.x0));
  const t1 = Math.max(...today.masses.map((m) => m.x + m.w), ...today.walls.map((w) => w.x1));
  const k = (t1 - t0) / (umax - umin || 1);
  const mid = (t0 + t1) / 2;
  const um = (umin + umax) / 2;
  return {
    uv,
    rel: (p) => (sampleBilinear(world.elev, p.x, p.y) - world.seaLevel) / span,
    X: (u) => Math.max(VIEW_X0 + 4, Math.min(VIEW_X1 - 4, mid + (u - um) * k)),
    umin,
    umax,
    narrow: Math.min(1, k / 12 + 0.45),
  };
}

function rowOf(front: boolean, f: Frame, r: Rows, rng: Rng): Mass[] {
  const out: Mass[] = [];
  const run = r.houses.filter((h) => (front ? h.v < r.vSplit : h.v >= r.vSplit));
  let x = f.X(f.umin);
  const end = f.X(f.umax);
  while (x < end) {
    const w = (15 + rng.next() * 13) * f.narrow;
    const here = run.filter((h) => {
      const hx = f.X(h.u);
      return hx >= x && hx < x + w;
    });
    const form: Mass["form"] = rng.next() < 0.55 ? "gable" : "ridge";
    const h0 = (r.tier.hMin + rng.next() * (r.tier.hMax - r.tier.hMin)) * HS * (front ? 1 : 0.8);
    if (here.length > 0) {
      const up = front ? 0 : r.climb(Math.max(...here.map((q) => q.e)));
      const raise = front ? 0 : BACK_ROW_RAISE;
      out.push({ form, x, w, h: h0 + up, base: groundAt(r.ground, x + w / 2) - raise, raise, broken: false });
    }
    x += w * (0.62 + rng.next() * 0.28);
  }
  return out;
}

function keepOf(plan: TownPlan, f: Frame, r: Rows): Mass[] {
  const at = plan.landmarks.find((l) => l.kind === "keep");
  if (at === undefined || r.tier.keepW <= 0) return [];
  const q = f.uv(at.at);
  const w = r.tier.keepW * f.narrow;
  const x = f.X(q.u) - w / 2;
  const raise = q.v < r.vSplit ? WALLED_KEEP_RAISE : BACK_ROW_RAISE;
  const h = (r.tier.hMax + (w > 30 ? 16 : 10)) * HS + r.climb(f.rel(at.at));
  return [{ form: "keep", x, w, h, base: groundAt(r.ground, x + w / 2) - raise, raise, broken: false }];
}

function churchOf(plan: TownPlan, f: Frame, r: Rows, rng: Rng): { readonly nave: Mass[]; readonly spire: Mass[] } {
  const at = plan.landmarks.find((l) => l.kind === "church");
  if (at === undefined) return { nave: [], spire: [] };
  const q = f.uv(at.at);
  const up = r.climb(f.rel(at.at));
  const x = f.X(q.u);
  const raise = q.v < r.vSplit ? 0 : BACK_ROW_RAISE;
  const w = 22 * f.narrow;
  const nave: Mass = {
    form: "ridge",
    x: x - w / 2,
    w,
    h: r.tier.hMax * 0.8 * HS + up,
    base: groundAt(r.ground, x) - raise,
    raise,
    broken: false,
  };
  const sh = (r.tier.hMax + 10 + rng.next() * 6) * HS + up;
  const spire: Mass = {
    form: "spire",
    x: x - w / 2 + 3,
    w: 10,
    h: sh,
    base: groundAt(r.ground, x - w / 2 + 8) - raise,
    raise,
    broken: false,
  };
  return { nave: [nave], spire: [spire] };
}

function nearWall(plan: TownPlan, kind: BirdseyeKind, f: Frame): WallSegment[] {
  if (plan.wall === null) return [];
  const h = kind === "capital" ? 13 : 10;
  const near = plan.gates
    .map((g) => f.uv(g.at))
    .filter((q) => q.v < 0)
    .map((q) => f.X(q.u))
    .sort((a, b) => a - b)
    .filter((x, i, a) => i === 0 || x - a[i - 1]! > GATE_GAP);
  const x0 = f.X(f.umin);
  const x1 = f.X(f.umax);
  if (near.length === 0) return [{ x0, x1, h, gate: false, heel: 0 }];
  const out: WallSegment[] = [];
  let cur = x0;
  near.forEach((gx, i) => {
    const next = i + 1 < near.length ? (gx + near[i + 1]!) / 2 : x1;
    const hw = Math.max(6, Math.min(gx - cur, next - gx));
    if (gx - hw > cur + 2) out.push({ x0: cur, x1: gx - hw, h, gate: false, heel: 0 });
    out.push({ x0: gx - hw, x1: gx + hw, h, gate: true, heel: 0 });
    cur = gx + hw;
  });
  if (x1 > cur + 2) out.push({ x0: cur, x1, h, gate: false, heel: 0 });
  return out;
}

function settled(masses: ReadonlyArray<Mass>, walls: ReadonlyArray<WallSegment>, ground: Ground): Mass[] {
  const cover = mergeIntervals([
    ...masses.filter((m) => m.raise === 0).map((m) => ({ x0: m.x, x1: m.x + m.w })),
    ...walls.map((w) => ({ x0: w.x0, x1: w.x1 })),
  ]);
  const bare = (m: Mass): boolean => m.raise > 0 && !covered(cover, m.x, m.x + m.w);
  const kept = masses.filter((m) => !bare(m));
  const grounded = masses
    .filter(bare)
    .map((m) => ({ ...m, h: m.h + m.raise, base: groundAt(ground, m.x + m.w / 2), raise: 0 }));
  const split = kept.findIndex((m) => m.raise < BACK_ROW_RAISE);
  const at = split === -1 ? kept.length : split;
  return [...kept.slice(0, at), ...grounded, ...kept.slice(at)];
}

export function planSkyline(
  world: World,
  input: ProspectInput,
  plan: TownPlan,
  today: ProspectGeometry,
): ProspectGeometry {
  if (plan.blocks.length === 0 || input.kind === "hamlet") return today;
  const kind = input.kind;
  const f = frameOf(world, input, plan, today);
  const houses = planHouses(plan, kind, "full").map((h) => ({ ...f.uv(h.at), e: f.rel(h.at) }));
  const vs = houses.map((h) => h.v).sort((a, b) => a - b);
  const eLow = houses.length > 0 ? Math.min(...houses.map((h) => h.e)) : 0;
  const r: Rows = {
    houses,
    vSplit: vs.length > 0 ? vs[Math.floor(vs.length / 2)]! : 0,
    climb: (e) => Math.max(0, Math.min(CLIMB_CAP, (e - eLow) * RIDGE_SCALE * CLIMB_SHARE)),
    tier: TIERS[kind],
    ground: today.ground,
  };
  const rng = createRng(plan.seed).fork(`mock-profile:${plan.index}:land:today`);
  const back = rowOf(false, f, r, rng);
  const front = rowOf(true, f, r, rng);
  const keep = keepOf(plan, f, r);
  const church = churchOf(plan, f, r, rng);
  const walls = nearWall(plan, kind, f);
  const masses = [...back, ...keep, ...front, ...church.nave, ...church.spire];
  return { ...today, masses: settled(masses, walls, today.ground), walls };
}

export function composeWorldProspect(world: World, input: ProspectInput, era: PlateEra): ProspectGeometry {
  if (era === "before-founding") return composeProspect(input, { era });
  if (era === "ruined") return composeProspect(input);
  return planSkyline(
    world,
    input,
    planTown(world, settlementIndexOf(input.subject, "a plan")),
    composeProspect({ ...input, ruined: false }),
  );
}
