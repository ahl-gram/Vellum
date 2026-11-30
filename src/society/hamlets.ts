import { createRng, type Rng } from "../core/rng.ts";
import type { Field } from "../core/grid.ts";
import { BIOMES } from "../climate/biomes.ts";
import { slopeField } from "../terrain/slope.ts";
import type { UvWindow } from "../terrain/heightfield.ts";
import { besideWater, onOrBesideRiver } from "../world/seat-settlements.ts";
import { landSnapRadius, snapToLand } from "../world/snap-to-land.ts";
import type { FeatureNames, NamedSettlement, World } from "../world/types.ts";
import { BIOME_APPEAL, EDGE_MARGIN } from "./sites.ts";
import { createNamer, type Culture } from "./names.ts";

export const HAMLET_LATTICE_WORLD_CELLS = 5;

export const HAMLET_SPACING_WORLD_CELLS = 2.5;

export const HAMLET_MAX_WINDOW_UV = 0.125;

// The fraction of its lattice cell a point may wander: at 0.7, neighbours jittered toward each other still keep 0.3 cells apart.
const JITTER = 0.7;

// The knob for overall density: flat grassland keeps roughly a third of its lattice points and steep desert almost none; recorded 2026-07-20 (Issue #171) over 16 seeds as a median of about 9 hamlets per deepest-band window centred on a settlement, the most in the low 20s.
const DENSITY = 0.22;

/** The same open-window inset region.ts applies when projecting settlements. */
const WINDOW_INSET = 0.02;

const MAX_ELEV_BAND = 0.6;

const NAME_DRAWS = 12;

// 2026-11-29, Issue #1527: over seeds 1 to 200, every hamlet and farmstead lattice point (802,387 names), a name with a shore ending was replaced within 11 more draws at worst; 24 keeps more than twice that.
export const SHORE_REDRAWS = 24;

const SHORE_ENDINGS: Readonly<Record<string, readonly string[]>> = {
  thalassic: ["haven", "port", "mar", "cove"],
  norden: ["vik", "fjord"],
  tsuren: ["saki"],
  oromi: ["lua"],
};

function readsAsShore(name: string, culture: Culture): boolean {
  const lower = name.toLowerCase();
  return (SHORE_ENDINGS[culture.id] ?? []).some((ending) => lower.endsWith(ending));
}

export type HamletCandidate = {
  readonly u: number;
  readonly v: number;
  readonly name: string;
  readonly score: number;
  readonly founded: number;
  readonly ix: number;
  readonly iy: number;
};

export type HamletKey = { readonly ix: number; readonly iy: number };

export type HamletPlace = HamletKey & { readonly sea: boolean; readonly river: boolean };

export function nameSetOf(settlements: ReadonlyArray<NamedSettlement>, n: FeatureNames): Set<string> {
  const taken = new Set<string>();
  for (const s of settlements) {
    taken.add(s.name.toLowerCase());
    if (s.formerName) taken.add(s.formerName.toLowerCase());
  }
  taken.add(n.sea.toLowerCase());
  if (n.range) taken.add(n.range.toLowerCase());
  if (n.forest) taken.add(n.forest.toLowerCase());
  for (const name of n.rivers.values()) taken.add(name.toLowerCase());
  for (const lake of n.lakes) taken.add(lake.name.toLowerCase());
  for (const realm of n.realms) taken.add(realm.toLowerCase());
  return taken;
}

export function worldNameSet(world: World): Set<string> {
  return nameSetOf(world.settlements, world.names);
}

/** Null when the namespace is too tight: the point is dropped, never renamed, or retry order would break window-independence. */
export function hamletName(rng: Rng, culture: Culture, taken: ReadonlySet<string>): string | null {
  const namer = createNamer(rng, culture);
  for (let i = 0; i < NAME_DRAWS; i++) {
    const name = namer.name("settlement");
    if (taken.has(name.toLowerCase())) continue;
    if (!readsAsShore(name, culture)) return name;
    for (let r = 0; r < SHORE_REDRAWS; r++) {
      const again = namer.name("settlement");
      if (!taken.has(again.toLowerCase()) && !readsAsShore(again, culture)) return again;
    }
    return name;
  }
  return null;
}

type HamletLattice = {
  readonly stepU: number;
  readonly stepV: number;
  readonly u0: number;
  readonly u1: number;
  readonly v0: number;
  readonly v1: number;
  readonly ix0: number;
  readonly ix1: number;
  readonly iy0: number;
  readonly iy1: number;
};

function hamletLattice(world: World, window: UvWindow): HamletLattice {
  const { gridW, gridH } = world.recipe;
  const stepU = HAMLET_LATTICE_WORLD_CELLS / (gridW - 1);
  const stepV = HAMLET_LATTICE_WORLD_CELLS / (gridH - 1);
  const du = window.u1 - window.u0;
  const dv = window.v1 - window.v0;
  const u0 = window.u0 + du * WINDOW_INSET;
  const u1 = window.u1 - du * WINDOW_INSET;
  const v0 = window.v0 + dv * WINDOW_INSET;
  const v1 = window.v1 - dv * WINDOW_INSET;

  const ix0 = Math.max(0, Math.floor(u0 / stepU) - 1);
  const ix1 = Math.floor(u1 / stepU) + 1;
  const iy0 = Math.max(0, Math.floor(v0 / stepV) - 1);
  const iy1 = Math.floor(v1 / stepV) + 1;
  return { stepU, stepV, u0, u1, v0, v1, ix0, ix1, iy0, iy1 };
}

export type HamletGround = { readonly slope: Field; readonly span: number };

export function hamletGround(world: World): HamletGround {
  let worldMax = -Infinity;
  for (const v of world.elev.data) worldMax = Math.max(worldMax, v);
  return { slope: slopeField(world.elev), span: Math.max(1e-9, worldMax - world.seaLevel) };
}

export function hamletSite(world: World, ground: HamletGround, wx: number, wy: number): number | null {
  const { gridW, gridH } = world.recipe;
  const { data } = world.elev;
  if (wx < EDGE_MARGIN || wy < EDGE_MARGIN || wx >= gridW - EDGE_MARGIN || wy >= gridH - EDGE_MARGIN) {
    return null;
  }
  const i = wx + wy * gridW;
  const e = data[i] as number;
  if (e <= world.seaLevel) return null;
  const biome = world.biomes[i] as number;
  if (biome === BIOMES.snow || biome === BIOMES.alpine) return null;
  if ((e - world.seaLevel) / ground.span > MAX_ELEV_BAND) return null;

  return 1 - Math.min(1, (ground.slope.data[i] as number) * 8) + (BIOME_APPEAL[biome] ?? 0.3);
}

function hamletAtPoint(
  world: World,
  ground: HamletGround,
  taken: ReadonlySet<string>,
  ix: number,
  iy: number,
): HamletCandidate | null {
  const { gridW, gridH } = world.recipe;
  // One fork per lattice cell, FIXED draw order within it: reordering draws re-rolls every hamlet.
  const r = createRng(world.recipe.seed).fork(`hamlet:${ix},${iy}`);
  const roll = r.next();
  const ju = r.next();
  const jv = r.next();
  const u = (ix + 0.5 + (ju - 0.5) * JITTER) * (HAMLET_LATTICE_WORLD_CELLS / (gridW - 1));
  const v = (iy + 0.5 + (jv - 0.5) * JITTER) * (HAMLET_LATTICE_WORLD_CELLS / (gridH - 1));

  const wx = Math.round(u * (gridW - 1));
  const wy = Math.round(v * (gridH - 1));
  const score = hamletSite(world, ground, wx, wy);
  if (score === null || roll >= DENSITY * score) return null;

  const tooNear = world.settlements.some(
    (s) => Math.hypot(s.x - u * (gridW - 1), s.y - v * (gridH - 1)) < HAMLET_SPACING_WORLD_CELLS,
  );
  if (tooNear) return null;

  const name = hamletName(r.fork("name"), world.culture, taken);
  if (name === null) return null;

  const presentYear = world.title.year;
  const founded = presentYear - 8 - r.fork("age").int(Math.max(1, Math.min(240, presentYear - 16)));

  return { u, v, name, score, founded, ix, iy };
}

export function hamletAt(world: World, ix: number, iy: number): HamletCandidate | null {
  if (!Number.isInteger(ix) || !Number.isInteger(iy) || ix < 0 || iy < 0) return null;
  return hamletAtPoint(world, hamletGround(world), worldNameSet(world), ix, iy);
}

export function hamletSpotAt(
  world: World,
  ground: HamletGround,
  taken: ReadonlySet<string>,
  ix: number,
  iy: number,
): { readonly x: number; readonly y: number } | null {
  const c = hamletAtPoint(world, ground, taken, ix, iy);
  return c === null ? null : { x: c.u * (world.recipe.gridW - 1), y: c.v * (world.recipe.gridH - 1) };
}

export function hamletCandidates(world: World, window: UvWindow): HamletCandidate[] {
  const ground = hamletGround(world);
  const taken = worldNameSet(world);
  const lattice = hamletLattice(world, window);
  const { u0, u1, v0, v1 } = lattice;
  const out: HamletCandidate[] = [];
  for (let iy = lattice.iy0; iy <= lattice.iy1; iy++) {
    for (let ix = lattice.ix0; ix <= lattice.ix1; ix++) {
      const hamlet = hamletAtPoint(world, ground, taken, ix, iy);
      if (hamlet && hamlet.u >= u0 && hamlet.u <= u1 && hamlet.v >= v0 && hamlet.v <= v1) out.push(hamlet);
    }
  }
  return out;
}

export function placeHamlets(
  world: World,
  window: UvWindow,
  land: { readonly elev: Field; readonly seaLevel: number; readonly riverCells: Uint8Array },
): NamedSettlement[] {
  return placeHamletsKeyed(world, window, land).map((p) => p.settlement);
}

export function placeHamletsKeyed(
  world: World,
  window: UvWindow,
  land: { readonly elev: Field; readonly seaLevel: number; readonly riverCells: Uint8Array },
): ReadonlyArray<{ readonly settlement: NamedSettlement; readonly ix: number; readonly iy: number }> {
  const candidates = hamletCandidates(world, window);
  if (candidates.length === 0) return [];
  const { elev, seaLevel, riverCells } = land;
  const gridW = elev.w;
  const gridH = elev.h;
  const du = window.u1 - window.u0;
  const dv = window.v1 - window.v0;

  const radius = landSnapRadius(gridW, window, world.recipe.gridW);

  const out: { settlement: NamedSettlement; ix: number; iy: number }[] = [];
  for (const c of candidates) {
    const gx = Math.round(((c.u - window.u0) / du) * (gridW - 1));
    const gy = Math.round(((c.v - window.v0) / dv) * (gridH - 1));
    const cell = snapToLand(elev, seaLevel, gx, gy, radius);
    if (cell === null) continue;
    const settlement: NamedSettlement = {
      x: cell.x,
      y: cell.y,
      kind: "hamlet",
      harbor: besideWater(elev, seaLevel, cell.x, cell.y),
      onRiver: onOrBesideRiver(riverCells, gridW, gridH, cell.x, cell.y),
      score: c.score,
      name: c.name,
      founded: c.founded,
      ruined: false,
    };
    out.push({ settlement, ix: c.ix, iy: c.iy });
  }
  return out;
}
