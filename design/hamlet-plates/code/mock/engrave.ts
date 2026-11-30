// Issue #1200 design round: the plate pipeline of `engravePlate` (src/prospect/finished.ts) and `engraveE` (src/prospect/dress/compose-e.ts), copied so a hamlet's plate is drawn as the plan builds it: its streams on the fork label `hamlet:<ix>,<iy>`, its ids on `hamlet-<ix>-<iy>`, its parchment grain on `ix*7 + iy*13`. Hooks let a direction change the geometry, the epithet, the key and the picture; with no hook the plate is today's engine, byte for byte apart from those three subject spellings.
import { createRng } from "../../../src/core/rng.ts";
import type { SvgNode } from "../../../src/render/svg.ts";
import { renderSvg } from "../../../src/render/svg.ts";
import type { MapStyle } from "../../../src/render/style.ts";
import type { ProspectInput } from "../../../src/prospect/input.ts";
import { composeProspect } from "../../../src/prospect/compose.ts";
import { VIEW_X0, VIEW_X1, type ProspectGeometry } from "../../../src/prospect/geometry.ts";
import { eraFor, plateCaption, type PlateCaption, type PlateEra } from "../../../src/prospect/caption.ts";
import { plateKey, type PlateKeyEntry } from "../../../src/prospect/key.ts";
import type { Surroundings } from "../../../src/prospect/surroundings.ts";
import { createLettering, runBox, type Lettering } from "../../../src/prospect/letter/letter.ts";
import { engraver, type Engraver } from "../../../src/prospect/dress/burin.ts";
import { LIFT, RISE_BOTTOM, skylineOf } from "../../../src/prospect/dress/rise.ts";
import {
  banderole,
  cardinalWords,
  chartRoundel,
  footerLine,
  frameNodes,
  horizonTowns,
  keyPanel,
  keyTags,
  tagSpec,
  titleCartouche,
  wreathedArms,
} from "../../../src/prospect/dress/furniture.ts";
import { bandText, cardinalsFor, furnitureGroup, plateSheet } from "../../../src/prospect/dress/plate-sheet.ts";
import { picture, type Layer } from "./picture.ts";

export type Subject = { readonly stream: string; readonly id: string; readonly grain: number };

export type Direction = {
  /** The geometry the picture draws, from the engine's own. */
  readonly geometry?: (g: ProspectGeometry, input: ProspectInput) => ProspectGeometry;
  readonly epithet?: (today: string, input: ProspectInput, g: ProspectGeometry, s: Surroundings) => string;
  /** Key entries a direction adds for what it draws (geometry coordinates, as the engine's). */
  readonly keyFeatures?: (g: ProspectGeometry, input: ProspectInput) => ReadonlyArray<PlateKeyEntry>;
  readonly layer?: Layer;
};

export type Plate = {
  readonly svg: string;
  readonly era: PlateEra;
  readonly caption: PlateCaption;
  readonly key: ReadonlyArray<PlateKeyEntry>;
  readonly g: ProspectGeometry;
};

function keyWith(g: ProspectGeometry, input: ProspectInput, surroundings: Surroundings, era: PlateEra, d: Direction): ReadonlyArray<PlateKeyEntry> {
  const today = plateKey(g, { input, surroundings, era });
  const extra = era === "standing" && d.keyFeatures ? d.keyFeatures(g, input) : [];
  if (extra.length === 0) return today;
  const placed = today.filter((k) => k.x !== null);
  const plain = today.filter((k) => k.x === null);
  return [...placed, ...extra, ...plain].slice(0, 8).map((k, i) => ({ ...k, letter: String(i + 1) }));
}

export function engraveHamlet(
  input: ProspectInput,
  style: MapStyle,
  year: number,
  surroundings: Surroundings,
  subject: Subject,
  d: Direction = {},
  widthPx?: number,
): Plate {
  const era = eraFor(input, year);
  const g0 =
    era === "before-founding"
      ? composeProspect(input, { era: "before-founding" })
      : composeProspect(era === "ruined" ? input : { ...input, ruined: false });
  const g = era === "standing" && d.geometry ? d.geometry(g0, input) : g0;
  const caption0 = plateCaption(input, g0, era, year, surroundings.seaName);
  const caption =
    era === "standing" && d.epithet ? { ...caption0, epithet: d.epithet(caption0.epithet, input, g0, surroundings) } : caption0;
  const key = keyWith(g, input, surroundings, era, d);
  const suffix = `${style.name}-${g.seed}-${subject.id}`;
  const node = engraveE(style, { input, g, era, year, caption, key, surroundings, suffix, subject, layer: era === "standing" ? d.layer : undefined, widthPx });
  return { svg: renderSvg(node), era, caption, key, g };
}

type Parts = {
  readonly input: ProspectInput;
  readonly g: ProspectGeometry;
  readonly era: PlateEra;
  readonly year: number;
  readonly caption: PlateCaption;
  readonly key: ReadonlyArray<PlateKeyEntry>;
  readonly surroundings: Surroundings;
  readonly suffix: string;
  readonly subject: Subject;
  readonly layer: Layer | undefined;
  readonly widthPx: number | undefined;
};

function fixedFurniture(p: Parts, e: Engraver, letters: Lettering, standing: boolean) {
  const tags = p.key.flatMap((k) =>
    k.x === null || k.y === null
      ? []
      : [{ n: k.letter, x: Math.max(VIEW_X0 + 8, Math.min(VIEW_X1 - 8, k.x)), y: Math.max(40, k.y + LIFT) }],
  );
  const cartouche = [titleCartouche(e, letters, p.input.name, 44), banderole(e, letters, bandText(p.caption, p.era, p.input.founded), 70)];
  const medals = [
    ...(standing && p.surroundings.realmProclaimed && p.input.arms !== null ? [wreathedArms(e, p.input.arms, p.suffix)] : []),
    chartRoundel(e, letters, p.input.seed, p.year),
  ];
  const key = [keyPanel(e, letters, p.key, RISE_BOTTOM), keyTags(e, letters, tags)];
  const margin = [cardinalWords(e, letters, cardinalsFor(p.input.view)), footerLine(e, letters, p.caption.yearLine, p.input.seed)];
  const tagClear = tags.map((t) => {
    const b = runBox(tagSpec(e, t));
    return { x0: b.x0 - 2, x1: b.x1 + 2, y0: b.top - 2, y1: b.bottom + 2 };
  });
  return { cartouche, medals, key, margin, tagClear };
}

function engraveE(style: MapStyle, p: Parts): SvgNode {
  const e = engraver(style);
  const letters = createLettering(p.suffix);
  const fork = (name: string) => createRng(p.g.seed).fork(`prospect:${p.subject.stream}:e:${name}`);
  const standing = p.era !== "before-founding";
  const { cartouche, medals, key, margin, tagClear } = fixedFurniture(p, e, letters, standing);
  const avoid = [...cartouche, ...medals, ...key, ...margin].flatMap((i) => i.boxes);
  const roadTowns = standing ? p.surroundings.roadTowns : [];
  const named = horizonTowns(e, createLettering(p.suffix), roadTowns, p.key, { ...skylineOf(p.g), birds: [], avoid });
  const pic = picture(
    e,
    {
      g: p.g,
      kind: p.input.kind,
      era: p.era,
      arms: p.input.arms,
      roadCount: p.surroundings.roadCount,
      beast: p.surroundings.beast !== null,
      clear: [...tagClear, ...named.boxes],
    },
    { sky: fork("sky"), town: fork("town"), water: fork("water"), rise: fork("rise"), figures: fork("figures") },
    fork("beast"),
    p.layer === undefined ? undefined : { draw: p.layer, rng: fork("hamlet"), input: p.input },
  );
  const towns = horizonTowns(e, letters, roadTowns, p.key, { ...pic.vignette, avoid });
  const furniture = [
    furnitureGroup(`pt-${p.suffix}`, [towns]),
    furnitureGroup(`pc-${p.suffix}`, cartouche),
    furnitureGroup(`pd-${p.suffix}`, medals),
    furnitureGroup(`pk-${p.suffix}`, key),
    furnitureGroup(`pm-${p.suffix}`, margin),
    ...frameNodes(e),
  ];
  return plateSheet({
    suffix: p.suffix,
    ...(p.widthPx === undefined ? {} : { widthPx: p.widthPx }),
    label: `The prospect of ${p.input.name}, chart ${p.input.seed}`,
    e,
    letters,
    grain: (p.g.seed * 31 + p.subject.grain) % 9973,
    picture: pic.nodes,
    furniture,
  });
}
