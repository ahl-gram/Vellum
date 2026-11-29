import type { World } from "../world/types.ts";
import type { HamletCandidate, HamletPlace } from "../society/hamlets.ts";
import type { PlateSubject } from "./subject.ts";
import type { Arms } from "../society/heraldry.ts";
import { biomeName, type BiomeName } from "../climate/biomes.ts";
import { minMax } from "../core/grid.ts";
import { clamp } from "../core/math.ts";
import {
  BACKDROP_OFFSET,
  BACKDROP_SAMPLES,
  FOREGROUND_OFFSET,
  FOREGROUND_SAMPLES,
  TRANSECT_HALF_WIDTH,
  linePoints,
  sampleBilinear,
  viewDirection,
  viewRight,
  type ProspectView,
} from "./transect.ts";

export type ProspectKind = "capital" | "seat" | "town" | "village" | "hamlet";

export type ProspectInput = {
  readonly seed: number;
  readonly subject: PlateSubject;
  readonly name: string;
  readonly kind: ProspectKind;
  /** Raw placeSettlements score, unnormalized; hamlet scores use a slimmer capped formula and are NOT on the same scale. */
  readonly score: number;
  readonly harbor: boolean;
  readonly onRiver: boolean;
  readonly founded: number;
  readonly ruined: boolean;
  readonly ruinedYear: number | null;
  readonly realm: number;
  readonly realmName: string | null;
  readonly arms: Arms | null;
  readonly view: ProspectView;
  readonly siteRel: number;
  /** Sampled left to right as the viewer faces the backdrop. */
  readonly backdrop: ReadonlyArray<number>;
  /** Sampled left to right as the viewer faces the backdrop. */
  readonly foreground: ReadonlyArray<BiomeName>;
};

function biomeAt(world: World, x: number, y: number): BiomeName {
  const w = world.elev.w;
  const xi = clamp(Math.round(x), 0, w - 1);
  const yi = clamp(Math.round(y), 0, world.elev.h - 1);
  // world.biomes is a bare Uint8Array indexed x + y * w, never .at(x, y).
  return biomeName(world.biomes[xi + yi * w] as number);
}

export type Site = World["settlements"][number];

function transects(
  world: World,
  s: Site,
  view: ProspectView,
  rel: (e: number) => number,
): { backdrop: number[]; foreground: BiomeName[] } {
  const right = viewRight(view);
  const backdrop = linePoints(
    s.x + BACKDROP_OFFSET * view.dx,
    s.y + BACKDROP_OFFSET * view.dy,
    right,
    TRANSECT_HALF_WIDTH,
    BACKDROP_SAMPLES,
  ).map((p) => rel(sampleBilinear(world.elev, p.x, p.y)));
  const foreground = linePoints(
    s.x - FOREGROUND_OFFSET * view.dx,
    s.y - FOREGROUND_OFFSET * view.dy,
    right,
    TRANSECT_HALF_WIDTH,
    FOREGROUND_SAMPLES,
  ).map((p) => biomeAt(world, p.x, p.y));
  return { backdrop, foreground };
}

export function prospectKind(world: World, s: Site, index: number): ProspectKind {
  if (s.kind === "capital") return "capital";
  if (world.realms.seats.includes(index)) return "seat";
  return s.kind === "farmstead" || s.kind === "mill" ? "hamlet" : s.kind;
}

/** World sheets only: a region world carries no realm labels, arms, or chronicle, so a region-sourced input would silently degrade; region insets must resolve those through the parent world. */
export function buildProspectInput(world: World, index: number): ProspectInput {
  const s = world.settlements[index];
  if (s === undefined) {
    throw new RangeError(`settlement index ${index} out of range 0..${world.settlements.length - 1}`);
  }
  const ruinEvent = world.history.events.find((e) => e.kind === "ruin" && e.settlement === index);
  const ruinedYear = s.ruined ? (ruinEvent?.year ?? null) : null;
  return inputAt(world, s, { kind: "settlement", index }, prospectKind(world, s, index), ruinedYear);
}

export function hamletSiteOf(world: World, c: HamletCandidate, place: HamletPlace): Site {
  return {
    x: Math.round(c.u * (world.recipe.gridW - 1)),
    y: Math.round(c.v * (world.recipe.gridH - 1)),
    kind: "hamlet",
    harbor: place.sea,
    onRiver: place.river,
    score: c.score,
    name: c.name,
    founded: c.founded,
    ruined: false,
  };
}

export function landBehind(world: World, s: Site, band: ReadonlyArray<BiomeName>): ReadonlyArray<BiomeName> {
  const land = band.filter((b) => b !== "ocean" && b !== "beach");
  if (land.length > 0) return land;
  const own = biomeAt(world, s.x, s.y);
  return own === "ocean" || own === "beach" ? ["grassland"] : [own];
}

export function buildHamletInput(world: World, c: HamletCandidate, place: HamletPlace): ProspectInput {
  const site = hamletSiteOf(world, c, place);
  const input = inputAt(world, site, { kind: "hamlet", ix: place.ix, iy: place.iy }, "hamlet", null);
  return place.sea || place.river ? input : { ...input, foreground: landBehind(world, site, input.foreground) };
}

function inputAt(
  world: World,
  s: Site,
  subject: PlateSubject,
  kind: ProspectKind,
  ruinedYear: number | null,
): ProspectInput {
  const { elev, seaLevel } = world;
  const span = minMax(elev).max - seaLevel || 1;
  const rel = (e: number): number => (e - seaLevel) / span;

  const view = viewDirection(elev, seaLevel, s);
  const { backdrop, foreground } = transects(world, s, view, rel);

  const realm = world.realms.labels[s.x + s.y * elev.w] ?? -1;

  return {
    seed: world.recipe.seed,
    subject,
    name: s.name,
    kind,
    score: s.score,
    harbor: s.harbor,
    onRiver: s.onRiver,
    founded: s.founded,
    ruined: s.ruined,
    ruinedYear,
    realm,
    realmName: realm >= 0 ? (world.names.realms[realm] ?? null) : null,
    arms: realm >= 0 ? (world.arms[realm] ?? null) : null,
    view,
    siteRel: rel(elev.at(s.x, s.y)),
    backdrop,
    foreground,
  };
}
