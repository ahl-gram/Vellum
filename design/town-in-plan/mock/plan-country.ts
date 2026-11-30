// Issue #1492 round: the country under the plan, north up: the land's rings, the relief as contours (direction A) and as hachures (direction B, mine), the open-water grid the sea's name is seated on, the trees and fields, and the world's own rivers and roads. Every number is grid space until `F.to` takes it to the plate.
import type { World } from "../../../src/world/types.ts";
import type { Rng } from "../../../src/core/rng.ts";
import { minMax } from "../../../src/core/grid.ts";
import { biomeName } from "../../../src/climate/biomes.ts";
import type { Pt } from "../../../src/prospect/geometry.ts";
import { VIEW_X0, VIEW_X1 } from "../../../src/prospect/geometry.ts";
import { VIEW_BOTTOM, VIEW_TOP } from "../../../src/prospect/birdseye/window.ts";
import { sampleBilinear } from "../../../src/prospect/transect.ts";
import type { PlanPoint } from "../../../src/prospect/town-plan/types.ts";
import { chaikin, distanceToPolyline, insideRing, ringArea, simplify } from "../../../src/prospect/town-plan/geom.ts";
import { boundaryRings, components, lattice, type Lattice } from "../../../src/prospect/town-plan/lattice.ts";
import { inView, type PlanFrame } from "./plan-frame.ts";

export type Stroke = { readonly from: Pt; readonly to: Pt };
export type PlanScatter =
  | { readonly kind: "tree"; readonly x: number; readonly y: number; readonly r: number }
  | { readonly kind: "field"; readonly quad: ReadonlyArray<Pt>; readonly wash: "grass" | "ground"; readonly slope: number }
  | { readonly kind: "marsh"; readonly x: number; readonly y: number };
export type SeaGrid = { readonly x0: number; readonly y0: number; readonly step: number; readonly cols: number; readonly rows: number; readonly sea: string };

const TREE_BIOMES = new Set(["temperateForest", "rainforest", "taiga", "tropicalForest", "jungle"]);
const FIELD_BIOMES = new Set(["grassland", "steppe", "shrubland", "savanna"]);
const CONTOUR_STEP = 0.04;
const CONTOURS = 14;
const SEA_STEP = 3;
// Mine: a hachure starts where the ground falls 0.02 of the world's land span per cell, about the median fall across the views of seeds 42, 1 and 26 (slope-probe.ts, 2026-11-29: medians 0.016 to 0.047, the steepest 0.236 at seed 30's capital).
const HACHURE_FROM = 0.02;

type Heights = { readonly L: Lattice; readonly h: ReadonlyArray<number> };

export function heightsOver(world: World, F: PlanFrame): Heights {
  const L = lattice(F.c.x, F.c.y, (F.turned === true ? Math.sqrt(F.halfW * F.halfW + F.halfH * F.halfH) : Math.max(F.halfW, F.halfH)) + 0.5);
  const h: number[] = [];
  for (let j = 0; j < L.n; j++) for (let i = 0; i < L.n; i++) h.push(sampleBilinear(world.elev, L.pt(i, j).x, L.pt(i, j).y));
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

// Mine: hachures in plan, each a short stroke down the fall of the ground, longer and closer where it is steeper, left off the water and the town inside its wall.
export function hachures(world: World, F: PlanFrame, keepOut: ReadonlyArray<PlanPoint> | null): Stroke[] {
  const span = minMax(world.elev).max - world.seaLevel || 1;
  const e = (p: PlanPoint): number => sampleBilinear(world.elev, p.x, p.y);
  const out: Stroke[] = [];
  const gap = 4.2;
  let row = 0;
  for (let y = VIEW_TOP + gap / 2; y < VIEW_BOTTOM; y += gap, row++) {
    for (let x = VIEW_X0 + (row % 2 === 0 ? gap / 2 : gap); x < VIEW_X1; x += gap) {
      const g = F.from({ x, y });
      if (e(g) <= world.seaLevel) continue;
      if (keepOut !== null && insideRing(g, keepOut)) continue;
      const dx = (e({ x: g.x + 0.25, y: g.y }) - e({ x: g.x - 0.25, y: g.y })) / (0.5 * span);
      const dy = (e({ x: g.x, y: g.y + 0.25 }) - e({ x: g.x, y: g.y - 0.25 })) / (0.5 * span);
      const slope = Math.sqrt(dx * dx + dy * dy);
      if (slope < HACHURE_FROM) continue;
      const len = Math.min(4.6, 1.2 + slope * 40);
      const ux = -dx / slope;
      const uy = -dy / slope;
      out.push({ from: { x: x - (ux * len) / 2, y: y - (uy * len) / 2 }, to: { x: x + (ux * len) / 2, y: y + (uy * len) / 2 } });
    }
  }
  return out;
}

export function seaGrid(world: World, F: PlanFrame): SeaGrid {
  const cols = Math.ceil((VIEW_X1 - VIEW_X0) / SEA_STEP);
  const rows = Math.ceil((VIEW_BOTTOM - VIEW_TOP) / SEA_STEP);
  let sea = "";
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const corners = [0, 1].flatMap((a) => [0, 1].map((b) => F.from({ x: VIEW_X0 + (i + a) * SEA_STEP, y: VIEW_TOP + (j + b) * SEA_STEP })));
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

// Mine: the country's trees and fields in plan, on the bird's-eye's biomes and odds (`scatterIn` in src/prospect/birdseye/scatter.ts), kept off the town, the roads and the rivers.
export function scatterIn(world: World, F: PlanFrame, rng: Rng, radius: number, wall: ReadonlyArray<PlanPoint> | null): PlanScatter[] {
  const out: PlanScatter[] = [];
  const ways = [...world.roads.map((r) => r.points), ...world.rivers.map((r) => r.points)].filter((pts) => pts.some((p) => inView(F.to(p), 40)));
  const step = 0.5;
  const reach = (radius + 0.6) * (radius + 0.6);
  const W = world.elev.w;
  const spanX = F.turned === true ? Math.sqrt(F.halfW * F.halfW + F.halfH * F.halfH) : F.halfW;
  const spanY = F.turned === true ? spanX : F.halfH;
  for (let gy = F.c.y - spanY; gy <= F.c.y + spanY; gy += step) {
    for (let gx = F.c.x - spanX; gx <= F.c.x + spanX; gx += step) {
      const g = { x: gx + (rng.next() - 0.5) * 0.3, y: gy + (rng.next() - 0.5) * 0.3 };
      if (F.turned === true && !inView(F.to(g), 4)) continue;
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
        out.push({ kind: "field", quad, wash: rng.next() < 0.5 ? "grass" : "ground", slope: rng.next() < 0.5 ? 0.08 : 0.5 });
      } else if (biome === "marsh" && rng.next() < 0.3) {
        out.push({ kind: "marsh", x: p.x, y: p.y });
      }
    }
  }
  return out;
}
