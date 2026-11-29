import type { World } from "../world/types.ts";
import type { MapStyle } from "../render/style.ts";
import { renderSvg, type SvgNode } from "../render/svg.ts";
import type { HamletCandidate, HamletPlace } from "../society/hamlets.ts";
import { buildHamletInput, buildProspectInput, hamletSiteOf, type ProspectInput } from "./input.ts";
import { composeProspect } from "./compose.ts";
import { subjectId } from "./subject.ts";
import type { ProspectGeometry } from "./geometry.ts";
import { eraFor, plateCaption, type PlateCaption, type PlateEra } from "./caption.ts";
import { plateKey, type PlateKeyEntry } from "./key.ts";
import { NO_SURROUNDINGS, hamletSurroundings, plateSurroundings, type Surroundings } from "./surroundings.ts";
import { engraveE, type EngravedE } from "./dress/compose-e.ts";
import { hamletGeometry, hamletKeyEntries, layoutHamlet, withHamletKey } from "./dress/hamlet.ts";
import { composeWorldProspect } from "./plan-skyline.ts";

export type PlateOptions = {
  readonly idSuffix?: string;
  readonly surroundings?: Surroundings;
  readonly widthPx?: number;
  readonly world?: World;
};

type Engraving = EngravedE & {
  readonly g: ProspectGeometry;
  readonly era: PlateEra;
  readonly caption: PlateCaption;
  readonly key: ReadonlyArray<PlateKeyEntry>;
};

export function engravePlate(input: ProspectInput, style: MapStyle, year: number, opts: PlateOptions = {}): Engraving {
  const era = eraFor(input, year);
  const drawn =
    opts.world !== undefined
      ? composeWorldProspect(opts.world, input, era)
      : era === "before-founding"
        ? composeProspect(input, { era: "before-founding" })
        : composeProspect(era === "ruined" ? input : { ...input, ruined: false });
  const hamlet = era === "standing" && input.kind === "hamlet" ? layoutHamlet(input, drawn) : null;
  const g = hamlet === null ? drawn : hamletGeometry(drawn, input, hamlet);
  const surroundings = opts.surroundings ?? NO_SURROUNDINGS;
  const caption = plateCaption(input, drawn, era, year, surroundings.seaName);
  const today = plateKey(g, { input, surroundings, era });
  const key = hamlet === null ? today : withHamletKey(today, hamletKeyEntries(hamlet));
  const suffix = opts.idSuffix ?? `${style.name}-${g.seed}-${subjectId(g.subject)}`;
  const engraved = engraveE(style, {
    input,
    g,
    era,
    year,
    caption,
    key,
    surroundings,
    suffix,
    hamlet,
    ...(opts.widthPx === undefined ? {} : { widthPx: opts.widthPx }),
  });
  return { ...engraved, g, era, caption, key };
}

export function finishProspect(input: ProspectInput, style: MapStyle, year: number, opts: PlateOptions = {}): SvgNode {
  return engravePlate(input, style, year, opts).node;
}

export type EngravedProspect = {
  readonly svg: string;
  readonly era: PlateEra;
  readonly caption: PlateCaption;
  readonly key: ReadonlyArray<PlateKeyEntry>;
};

function engraveProspect(
  input: ProspectInput,
  style: MapStyle,
  year: number,
  opts: PlateOptions = {},
): EngravedProspect {
  const { node, era, caption, key } = engravePlate(input, style, year, opts);
  return { svg: renderSvg(node), era, caption, key };
}

export function engravedProspectPlate(world: World, index: number, style: MapStyle, year: number): EngravedProspect {
  return engraveProspect(buildProspectInput(world, index), style, year, {
    surroundings: plateSurroundings(world, index, year),
    world,
  });
}

export function engravedHamletPlate(
  world: World,
  c: HamletCandidate,
  place: HamletPlace,
  style: MapStyle,
  year: number,
): EngravedProspect {
  return engraveProspect(buildHamletInput(world, c, place), style, year, {
    surroundings: hamletSurroundings(world, hamletSiteOf(world, c, place), year),
  });
}

export function finishedPlateSvg(input: ProspectInput, style: MapStyle, year: number, opts: PlateOptions = {}): string {
  return renderSvg(finishProspect(input, style, year, opts));
}

export function prospectPlate(world: World, index: number, style: MapStyle, year: number, widthPx?: number): string {
  return finishedPlateSvg(buildProspectInput(world, index), style, year, {
    surroundings: plateSurroundings(world, index, year),
    world,
    ...(widthPx === undefined ? {} : { widthPx }),
  });
}
