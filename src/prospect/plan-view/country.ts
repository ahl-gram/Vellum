import type { World } from "../../world/types.ts";
import type { Rng } from "../../core/rng.ts";
import { minMax } from "../../core/grid.ts";
import { biomeName } from "../../climate/biomes.ts";
import type { Pt } from "../geometry.ts";
import { VIEW_X0, VIEW_X1 } from "../geometry.ts";
import { VIEW_BOTTOM, VIEW_TOP } from "../birdseye/window.ts";
import { sampleBilinear } from "../transect.ts";
import type { PlanPoint } from "../town-plan/types.ts";
import { chaikin, distanceToPolyline, insideRing, ringArea, simplify } from "../town-plan/geom.ts";
import { boundaryRings, components, lattice, type Lattice } from "../town-plan/lattice.ts";
import { inView, type PlanFrame } from "./frame.ts";

export type PlanScatter =
  | { readonly kind: "tree"; readonly x: number; readonly y: number; readonly r: number }
  | {
      readonly kind: "field";
      readonly quad: ReadonlyArray<Pt>;
      readonly wash: "grass" | "ground";
      readonly slope: number;
    }
  | { readonly kind: "marsh"; readonly x: number; readonly y: number };
export type SeaGrid = {
  readonly x0: number;
  readonly y0: number;
  readonly step: number;
  readonly cols: number;
  readonly rows: number;
  readonly sea: string;
};

const TREE_BIOMES = new Set(["temperateForest", "rainforest", "taiga", "tropicalForest", "jungle"]);
const FIELD_BIOMES = new Set(["grassland", "steppe", "shrubland", "savanna"]);
const CONTOUR_STEP = 0.04;
const CONTOURS = 14;
const SEA_STEP = 3;

type Heights = { readonly L: Lattice; readonly h: ReadonlyArray<number> };

export function heightsOver(world: World, F: PlanFrame): Heights {
  const L = lattice(F.c.x, F.c.y, Math.max(F.halfW, F.halfH) + 0.5);
  const h: number[] = [];
  for (let j = 0; j < L.n; j++)
    for (let i = 0; i < L.n; i++) h.push(sampleBilinear(world.elev, L.pt(i, j).x, L.pt(i, j).y));
  return { L, h };
}

function ringsAbove(H: Heights, level: number): PlanPoint[][] {
  const m = H.h.map((v) => (v > level ? 1 : 0));
  return components(H.L, m)
    .filter((c) => c.length > 6)
    .flatMap((c) => boundaryRings(H.L, c))
    .map((r) => simplify(chaikin(chaikin(r, true), true), 0.03, true))
    .filter((r) => Math.abs(ringArea(r)) > 0.05);
}

export function landRings(world: World, H: Heights, F: PlanFrame): Pt[][] {
  return ringsAbove(H, world.seaLevel).map((r) => r.map(F.to));
}

export function contours(world: World, H: Heights, F: PlanFrame): Pt[][] {
  const span = minMax(world.elev).max - world.seaLevel || 1;
  let top = -Infinity;
  for (const v of H.h) top = Math.max(top, v);
  const out: Pt[][] = [];
  for (let step = 1; step <= CONTOURS; step++) {
    const level = world.seaLevel + span * CONTOUR_STEP * step;
    if (level >= top) break;
    for (const r of ringsAbove(H, level)) out.push(r.map(F.to));
  }
  return out;
}

export function seaGrid(world: World, F: PlanFrame): SeaGrid {
  const cols = Math.ceil((VIEW_X1 - VIEW_X0) / SEA_STEP);
  const rows = Math.ceil((VIEW_BOTTOM - VIEW_TOP) / SEA_STEP);
  let sea = "";
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const corners = [0, 1].flatMap((a) =>
        [0, 1].map((b) => F.from({ x: VIEW_X0 + (i + a) * SEA_STEP, y: VIEW_TOP + (j + b) * SEA_STEP })),
      );
      sea += corners.every((g) => sampleBilinear(world.elev, g.x, g.y) <= world.seaLevel) ? "1" : "0";
    }
  return { x0: VIEW_X0, y0: VIEW_TOP, step: SEA_STEP, cols, rows, sea };
}

export function waysIn(world: World, F: PlanFrame): { rivers: Pt[][]; roads: Pt[][] } {
  const near = (pts: ReadonlyArray<PlanPoint>): boolean => pts.some((p) => inView(F.to(p), 40));
  return {
    rivers: world.rivers.filter((r) => near(r.points)).map((r) => r.points.map(F.to)),
    roads: world.roads.filter((r) => near(r.points)).map((r) => r.points.map(F.to)),
  };
}

export function scatterIn(
  world: World,
  F: PlanFrame,
  rng: Rng,
  radius: number,
  wall: ReadonlyArray<PlanPoint> | null,
): PlanScatter[] {
  const out: PlanScatter[] = [];
  const ways = [...world.roads.map((r) => r.points), ...world.rivers.map((r) => r.points)].filter((pts) =>
    pts.some((p) => inView(F.to(p), 40)),
  );
  const step = 0.5;
  const reach = (radius + 0.6) * (radius + 0.6);
  const W = world.elev.w;
  const spanX = F.halfW;
  const spanY = F.halfH;
  for (let gy = F.c.y - spanY; gy <= F.c.y + spanY; gy += step) {
    for (let gx = F.c.x - spanX; gx <= F.c.x + spanX; gx += step) {
      const g = { x: gx + (rng.next() - 0.5) * 0.3, y: gy + (rng.next() - 0.5) * 0.3 };
      const ox = g.x - F.c.x;
      const oy = g.y - F.c.y;
      if (ox * ox + oy * oy < reach) continue;
      if (sampleBilinear(world.elev, g.x, g.y) <= world.seaLevel + 0.002) continue;
      if (wall !== null && insideRing(g, wall)) continue;
      if (ways.some((pts) => distanceToPolyline(g, pts) < 0.4)) continue;
      const xi = Math.max(0, Math.min(W - 1, Math.round(g.x)));
      const yi = Math.max(0, Math.min(world.elev.h - 1, Math.round(g.y)));
      const biome = biomeName(world.biomes[xi + yi * W] as number);
      const p = F.to(g);
      if (TREE_BIOMES.has(biome) && rng.next() < 0.42) {
        out.push({ kind: "tree", x: p.x, y: p.y, r: F.k * (0.09 + rng.next() * 0.07) });
      } else if (FIELD_BIOMES.has(biome) && ox * ox + oy * oy < 81 && rng.next() < 0.5) {
        const fw = (0.32 + rng.next() * 0.3) * F.k;
        const fh = (0.18 + rng.next() * 0.16) * F.k;
        const skew = (rng.next() - 0.5) * 0.4 * fh;
        const quad = [
          { x: p.x - fw / 2 + skew, y: p.y - fh / 2 },
          { x: p.x + fw / 2 + skew, y: p.y - fh / 2 },
          { x: p.x + fw / 2 - skew, y: p.y + fh / 2 },
          { x: p.x - fw / 2 - skew, y: p.y + fh / 2 },
        ];
        out.push({
          kind: "field",
          quad,
          wash: rng.next() < 0.5 ? "grass" : "ground",
          slope: rng.next() < 0.5 ? 0.08 : 0.5,
        });
      } else if (biome === "marsh" && rng.next() < 0.3) {
        out.push({ kind: "marsh", x: p.x, y: p.y });
      }
    }
  }
  return out;
}
