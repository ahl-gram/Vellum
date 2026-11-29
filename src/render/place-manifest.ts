import type { World } from "../world/types.ts";
import type { SettlementKind } from "../society/sites.ts";
import type { HistoricalEvent } from "../society/history.ts";
import { roadMask, roadReachable } from "../itinerary/route.ts";
import type { HamletPlace } from "../society/hamlets.ts";
import { createProjection, marginFor } from "./transform.ts";

export type PlaceMark = {
  readonly idx: number;
  readonly worldIdx: number | null;
  readonly hamlet: HamletPlace | null;
  readonly name: string;
  readonly formerName?: string;
  readonly kind: SettlementKind;
  readonly founded: number;
  readonly ruined: boolean;
  readonly seat: boolean;
  readonly roads: boolean;
  readonly nx: number;
  readonly ny: number;
  readonly gx: number;
  readonly gy: number;
};

export type PlaceManifest = {
  readonly places: ReadonlyArray<PlaceMark>;
  readonly events: ReadonlyArray<HistoricalEvent>;
  readonly cultureId: string;
  readonly presentYear: number;
  readonly widthPx: number;
  readonly heightPx: number;
  readonly marginPx: number;
};

function worldIdxOf(world: World, idx: number): number | null {
  return world.region === undefined ? idx : (world.region.parentIdx[idx] ?? null);
}

function hamletOf(world: World, idx: number): HamletPlace | null {
  const key = world.region?.hamletKeys[idx] ?? null;
  const s = world.settlements[idx];
  return key === null || s === undefined ? null : { ix: key.ix, iy: key.iy, sea: s.harbor, river: s.onRiver };
}

export type PlateTarget =
  | { readonly kind: "settlement"; readonly index: number }
  | { readonly kind: "hamlet"; readonly hamlet: HamletPlace };

export function plateTargetOf(mark: Readonly<PlaceMark>): PlateTarget | null {
  return mark.worldIdx === null ? null : { kind: "settlement", index: mark.worldIdx };
}

export function regionPlaceManifest(parent: World, region: World, widthPx: number): PlaceManifest {
  const manifest = buildPlaceManifest(region, widthPx);
  const mask = roadMask(parent);
  return {
    ...manifest,
    places: manifest.places.map((p) => ({
      ...p,
      roads: p.worldIdx !== null && roadReachable(parent, mask, p.worldIdx).length > 0,
    })),
  };
}

export function buildPlaceManifest(world: World, widthPx: number): PlaceManifest {
  const margin = marginFor(widthPx);
  const proj = createProjection(world.elev.w, world.elev.h, widthPx, margin);
  const seats = new Set(world.realms.seats);
  const mask = roadMask(world);
  const places: PlaceMark[] = world.settlements.map((s, idx) => ({
    idx,
    worldIdx: worldIdxOf(world, idx),
    hamlet: hamletOf(world, idx),
    name: s.name,
    ...(s.formerName === undefined ? {} : { formerName: s.formerName }),
    kind: s.kind,
    founded: s.founded,
    ruined: s.ruined,
    seat: seats.has(idx),
    roads: roadReachable(world, mask, idx).length > 0,
    nx: proj.px(s.x) / proj.widthPx,
    ny: proj.py(s.y) / proj.heightPx,
    gx: s.x,
    gy: s.y,
  }));
  return {
    places,
    events: world.history.events,
    cultureId: world.culture.id,
    presentYear: world.title.year,
    widthPx,
    heightPx: proj.heightPx,
    marginPx: margin,
  };
}
