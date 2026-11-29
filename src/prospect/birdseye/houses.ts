import { createRng, type Rng } from "../../core/rng.ts";
import type { PlanPoint, TownPlan } from "../town-plan/types.ts";
import { dist, distanceToPolyline, insideRing } from "../town-plan/geom.ts";
import type { BirdseyeKind } from "./types.ts";

export type PlanHouse = { readonly at: PlanPoint; readonly w: number; readonly d: number; readonly n: PlanPoint };
export type HouseTier = "full" | "lean";

// Cells: a house's frontage and depth, the share of its lots a block leaves empty, and how full each kind builds its yards. The two tiers the town-plan round drew (Issue #793): lean, ruled for the bird's-eye, wider with more gaps and the yards left open; full, which the skyline's ruled still stood (ruling 4). Picked to make the picture.
const FRONT = { capital: 0.3, seat: 0.31, town: 0.32, village: 0.34 } as const;
const DEPTH = 0.22;
const GAP_ODDS = { capital: 0.06, seat: 0.1, town: 0.14, village: 0.32 } as const;
const YARD_FILL = { capital: 0.88, seat: 0.5, town: 0.18, village: 0 } as const;
const LEAN = { front: 1.3, gap: 0.38 } as const;

// Which side of the block's edges its inside lies, read off the longest edge rather than the ring's winding.
function inwardSign(block: ReadonlyArray<PlanPoint>): number {
  let longest = 0;
  let span = -1;
  for (let i = 0; i < block.length; i++) {
    const a = block[i]!;
    const c = block[(i + 1) % block.length]!;
    const l = (c.x - a.x) * (c.x - a.x) + (c.y - a.y) * (c.y - a.y);
    if (l > span) {
      span = l;
      longest = i;
    }
  }
  const a = block[longest]!;
  const c = block[(longest + 1) % block.length]!;
  const len = Math.sqrt(span) || 1;
  const probe = { x: (a.x + c.x) / 2 + (-(c.y - a.y) / len) * 0.03, y: (a.y + c.y) / 2 + ((c.x - a.x) / len) * 0.03 };
  return insideRing(probe, block) ? 1 : -1;
}

function streetHouses(block: ReadonlyArray<PlanPoint>, front: number, gapOdds: number, rng: Rng): PlanHouse[] {
  const out: PlanHouse[] = [];
  const n = block.length;
  const sign = inwardSign(block);
  const cum = [0];
  for (let i = 0; i < n; i++) cum.push(cum[i]! + dist(block[i]!, block[(i + 1) % n]!));
  const total = cum[n]!;
  const along = (t: number): PlanPoint => {
    const s = ((t % total) + total) % total;
    let i = 0;
    while (i < n - 1 && cum[i + 1]! < s) i++;
    const a = block[i]!;
    const c = block[(i + 1) % n]!;
    const len = cum[i + 1]! - cum[i]! || 1;
    const u = (s - cum[i]!) / len;
    return { x: a.x + (c.x - a.x) * u, y: a.y + (c.y - a.y) * u };
  };
  const count = Math.floor(total / front);
  for (let k = 0; k < count; k++) {
    const mid = (k + 0.5) * (total / count);
    const p = along(mid);
    const p0 = along(mid - front / 2);
    const p1 = along(mid + front / 2);
    const tx = p1.x - p0.x;
    const ty = p1.y - p0.y;
    const len = Math.sqrt(tx * tx + ty * ty);
    if (len < front * 0.6) continue;
    const nx = (sign * -ty) / len;
    const ny = (sign * tx) / len;
    const c = { x: p.x + (nx * DEPTH) / 2, y: p.y + (ny * DEPTH) / 2 };
    if (!insideRing(c, block) || distanceToPolyline(c, block, true) < DEPTH * 0.35) continue;
    if (rng.next() < gapOdds) continue;
    out.push({ at: c, w: front * 0.92, d: DEPTH, n: { x: nx, y: ny } });
  }
  return out;
}

function yardHouses(block: ReadonlyArray<PlanPoint>, front: number, fill: number, rng: Rng): PlanHouse[] {
  const out: PlanHouse[] = [];
  const xs = block.map((p) => p.x);
  const ys = block.map((p) => p.y);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y1 = Math.max(...ys);
  for (let y = Math.min(...ys) + DEPTH * 1.5; y < y1; y += DEPTH * 1.3) {
    for (let x = x0 + front; x < x1; x += front * 1.15) {
      const at = { x, y };
      if (!insideRing(at, block) || distanceToPolyline(at, block, true) < DEPTH * 1.35) continue;
      if (rng.next() > fill) continue;
      out.push({ at, w: front * 0.9, d: DEPTH, n: { x: 0, y: 1 } });
    }
  }
  return out;
}

export function planHouses(plan: TownPlan, kind: BirdseyeKind, tier: HouseTier): PlanHouse[] {
  const front = FRONT[kind] * (tier === "lean" ? LEAN.front : 1);
  const gapOdds = tier === "lean" ? Math.max(GAP_ODDS[kind], LEAN.gap) : GAP_ODDS[kind];
  const fill = tier === "lean" ? 0 : YARD_FILL[kind];
  return plan.blocks.flatMap((block, b) => {
    const rng = createRng(plan.seed).fork(`mock-houses:${plan.index}:land:${b}`);
    const street = streetHouses(block, front, gapOdds, rng);
    return fill === 0 ? street : [...street, ...yardHouses(block, front, fill, rng)];
  });
}
