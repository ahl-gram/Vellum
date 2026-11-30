// Issue #1200 design round: a close-up's hamlet, found on the close-up and set on the MAIN chart at its fixed lattice spot, the way revision 1 of the plan builds it (hamletSiteOf, buildHamletInput, hamletSurroundings), with no source edited.
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import { createChainCache, type ChainCache } from "../../../src/world/detail-chain.ts";
import { hamletCandidates, HAMLET_LATTICE_WORLD_CELLS } from "../../../src/society/hamlets.ts";
import { besideWater, onOrBesideRiver } from "../../../src/world/seat-settlements.ts";
import { buildProspectInput, type ProspectInput } from "../../../src/prospect/input.ts";
import { plateSurroundings, type Surroundings } from "../../../src/prospect/surroundings.ts";
import { biomeName, type BiomeName } from "../../../src/climate/biomes.ts";
import { treatmentFor } from "../../../src/prospect/foreground.ts";
import type { UvWindow } from "../../../src/terrain/heightfield.ts";
import type { NamedSettlement, World } from "../../../src/world/types.ts";

export const REGION_GRID = { gridW: 320, gridH: 240 } as const;

export type Hamlet = {
  readonly name: string;
  readonly ix: number;
  readonly iy: number;
  readonly x: number;
  readonly y: number;
  readonly score: number;
  readonly founded: number;
  readonly sea: boolean;
  readonly river: boolean;
  readonly mainSea: boolean;
  readonly mainRiver: boolean;
  readonly regionIndex: number;
};

const worlds = new Map<number, World>();
export function worldOf(seed: number): World {
  const hit = worlds.get(seed);
  if (hit) return hit;
  const w = generateWorld(defaultRecipe(seed));
  worlds.set(seed, w);
  return w;
}

export function regionOf(world: World, window: UvWindow, chainCache: ChainCache = createChainCache()): World {
  return generateRegionWorld(world, { window, ...REGION_GRID, title: regionTitle(world, window), detail: true, chainCache });
}

/** Every hamlet the close-up at `window` draws, with its lattice spot, its world cell, the water its close-up drew beside it and the water the main chart sets beside that cell. */
export function hamletsOn(world: World, region: World): Hamlet[] {
  const { gridW, gridH } = world.recipe;
  const stepU = HAMLET_LATTICE_WORLD_CELLS / (gridW - 1);
  const stepV = HAMLET_LATTICE_WORLD_CELLS / (gridH - 1);
  const window = region.region!.window;
  const cands = new Map(hamletCandidates(world, window).map((c) => [c.name, c] as const));
  const out: Hamlet[] = [];
  region.settlements.forEach((s, ri) => {
    if (s.kind !== "hamlet") return;
    const c = cands.get(s.name);
    if (c === undefined) throw new Error(`no candidate named ${s.name} on this window`);
    const x = Math.round(c.u * (gridW - 1));
    const y = Math.round(c.v * (gridH - 1));
    out.push({
      name: s.name,
      ix: Math.floor(c.u / stepU),
      iy: Math.floor(c.v / stepV),
      x,
      y,
      score: c.score,
      founded: c.founded,
      sea: s.harbor,
      river: s.onRiver,
      mainSea: besideWater(world.elev, world.seaLevel, x, y),
      mainRiver: onOrBesideRiver(world.riverCells, gridW, gridH, x, y),
      regionIndex: ri,
    });
  });
  return out;
}

export type Water = { readonly sea: boolean; readonly river: boolean };

/** The plan's fork label for a hamlet's plate streams (`subjectStream` in its `src/prospect/subject.ts`). */
export const subjectStream = (h: Pick<Hamlet, "ix" | "iy">): string => `hamlet:${h.ix},${h.iy}`;
/** The plan's id suffix tail (`subjectId`) and grain term (`subjectGrain`). */
export const subjectId = (h: Pick<Hamlet, "ix" | "iy">): string => `hamlet-${h.ix}-${h.iy}`;
export const subjectGrain = (h: Pick<Hamlet, "ix" | "iy">): number => h.ix * 7 + h.iy * 13;

export const ownBiome = (world: World, h: Pick<Hamlet, "x" | "y">): BiomeName =>
  biomeName(world.biomes[h.x + h.y * world.elev.w] as number);

export type HamletPlateInput = {
  readonly input: ProspectInput;
  readonly surroundings: Surroundings;
  readonly site: NamedSettlement;
};

/** How the round reads the ground in front of a hamlet its close-up draws inland: `today` as the engine reads it; `fields` the round's arm that never dresses such a hamlet as the strand, taking the open fields where its band would pick the strand; `land` the arm that drops the main chart's coast (its open sea and its beach) from the band and reads what land is left, else the hamlet's own cell unless that is beach too, else the open fields. */
export type GroundMode = "today" | "fields" | "land";

const STRAND_FREE: BiomeName = "grassland";

export function bandFor(world: World, h: Pick<Hamlet, "x" | "y">, band: ReadonlyArray<BiomeName>, mode: GroundMode): ReadonlyArray<BiomeName> {
  if (mode === "today") return band;
  if (mode === "fields") return treatmentFor(band) === "strand" ? [STRAND_FREE] : band;
  const land = band.filter((b) => b !== "ocean" && b !== "beach");
  if (land.length > 0) return land;
  const own = ownBiome(world, h);
  return own === "beach" || own === "ocean" ? [STRAND_FREE] : [own];
}

/**
 * The hamlet set on the main chart at its rounded world cell with the water its close-up drew, as `hamletSiteOf` and `buildHamletInput` in the plan build it. Today's `buildProspectInput` is reached through a world with the hamlet appended, then `index` is swapped for the plan's fork label, so the plate draws on the very streams the build would.
 * `ground` applies only to a hamlet drawn with no water beside it.
 */
export function hamletInput(world: World, h: Hamlet, water: Water, ground: GroundMode = "today"): HamletPlateInput {
  const site: NamedSettlement = {
    x: h.x,
    y: h.y,
    kind: "hamlet",
    harbor: water.sea,
    onRiver: water.river,
    score: h.score,
    name: h.name,
    founded: h.founded,
    ruined: false,
  };
  const at = world.settlements.length;
  const w2: World = { ...world, settlements: [...world.settlements, site] };
  const base = buildProspectInput(w2, at);
  const foreground = water.sea || water.river ? base.foreground : bandFor(world, h, base.foreground, ground);
  const input = { ...base, index: subjectStream(h) as unknown as number, foreground };
  const surroundings: Surroundings = { ...plateSurroundings(w2, at, world.title.year), roadTowns: [], roadCount: 0 };
  return { input, surroundings, site };
}
