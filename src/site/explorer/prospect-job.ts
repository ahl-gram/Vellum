// The prospect job's engine glue, shared by ./worker.ts and the backup copy in ./inline-jobs.ts so the two transports cannot drift apart.
import type { ProspectDress } from "../../prospect/dress/context.ts";
import { engravedHamletPlate, engravedProspectPlate } from "../../prospect/finished.ts";
import { hamletSiteOf } from "../../prospect/input.ts";
import { hamletAt, type HamletPlace } from "../../society/hamlets.ts";
import { engravedBirdseyePlate } from "../../prospect/birdseye/plate.ts";
import { engravedPlanPlate } from "../../prospect/plan-view/plate.ts";
import { createRng } from "../../core/rng.ts";
import { createLoreWriter } from "../../society/lore.ts";
import { roadMask, roadReachable } from "../../itinerary/route.ts";
import type { PlateEra } from "../../prospect/caption.ts";
import { STYLES } from "../../render/style.ts";
import type { NamedSettlement, World } from "../../world/types.ts";
import type { PlateView } from "../shared/address-grammar.ts";

export type PlateDress = ProspectDress;

export function resolveProspectIndex(world: World, index: number | null): number {
  if (index != null && Number.isInteger(index) && index >= 0 && index < world.settlements.length) {
    return index;
  }
  const capital = world.settlements.findIndex((s) => s.kind === "capital");
  return capital >= 0 ? capital : 0;
}

export interface ProspectSpec {
  readonly index: number | null;
  readonly hamlet: HamletPlace | null;
  readonly dress: PlateDress;
  readonly year: number | null;
  readonly view: PlateView;
}

export interface PlateKeyRow {
  readonly letter: string;
  readonly label: string;
}

export interface ProspectPlateResult {
  readonly svg: string;
  readonly name: string;
  readonly index: number | null;
  readonly hamlet: HamletPlace | null;
  readonly year: number;
  readonly presentYear: number;
  readonly title: string;
  readonly formerName?: string;
  readonly era: PlateEra;
  readonly epithet: string;
  readonly founded: number;
  readonly key: ReadonlyArray<PlateKeyRow>;
  readonly note: string;
  readonly roads: boolean;
  readonly view: PlateView;
}

const ENGRAVE: Readonly<Record<PlateView, typeof engravedProspectPlate>> = {
  rise: engravedProspectPlate,
  above: engravedBirdseyePlate,
  plan: engravedPlanPlate,
};

const settlementNote = (world: World, s: NamedSettlement): string =>
  createLoreWriter(world, createRng(world.recipe.seed).fork("seed-of-the-day")).settlementNote(s);

export function prospectResultFor(world: World, spec: ProspectSpec): ProspectPlateResult {
  const year = spec.year ?? world.title.year;
  const c = spec.hamlet === null ? null : hamletAt(world, spec.hamlet.ix, spec.hamlet.iy);
  if (spec.hamlet !== null && c !== null) {
    const plate = engravedHamletPlate(world, c, spec.hamlet, STYLES[spec.dress], year);
    return {
      svg: plate.svg,
      name: c.name,
      index: null,
      hamlet: spec.hamlet,
      year,
      presentYear: world.title.year,
      title: world.title.title,
      era: plate.era,
      epithet: plate.caption.epithet,
      founded: c.founded,
      key: plate.key.map(({ letter, label }) => ({ letter, label })),
      note: settlementNote(world, hamletSiteOf(world, c, spec.hamlet)),
      roads: false,
      view: "rise",
    };
  }
  const index = resolveProspectIndex(world, spec.hamlet === null ? spec.index : null);
  const s = world.settlements[index]!;
  const plate = ENGRAVE[spec.view](world, index, STYLES[spec.dress], year);
  return {
    svg: plate.svg,
    name: s.name,
    ...(s.formerName === undefined ? {} : { formerName: s.formerName }),
    index,
    hamlet: null,
    year,
    presentYear: world.title.year,
    title: world.title.title,
    era: plate.era,
    epithet: plate.caption.epithet,
    founded: s.founded,
    key: plate.key.map(({ letter, label }) => ({ letter, label })),
    note: settlementNote(world, s),
    roads: roadReachable(world, roadMask(world), index).length > 0,
    view: spec.view,
  };
}
