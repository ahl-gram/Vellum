import { marshTufts } from "../src/render/layers/glyphs.ts";
import { layOut } from "../src/render/map-renderer.ts";
import { paint, type Painting } from "../src/render/paint/paint.ts";
import {
  READING_STEPS,
  readSheet,
  toStep,
  type PaintReading,
  type PaintSource,
  type RoundedPart,
} from "../src/render/paint/reading.ts";
import type { PaintView } from "../src/render/paint/view.ts";
import { defaultRecipe, generateWorld } from "../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor } from "../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../src/world/region.ts";
import type { World } from "../src/world/types.ts";
import { TEST_LOOK } from "./paint-look.ts";
import { edgeDistance } from "./paint-pins.ts";

export const CLOSE_UP = "close-up-34";
export const PAINTED = ["42", "61", "47", "34", CLOSE_UP] as const;
export const viewOf = (sheet: string): PaintView => ({ scale: 1.5, zoom: sheet === CLOSE_UP ? 2.6 : 1 });

const closeUpWorld = (): World => {
  const whole = generateWorld(defaultRecipe(34));
  const window = lodWindowFor(0.4375, 0.75, LOD_BANDS[2]!.sizeUV);
  return generateRegionWorld(whole, {
    window,
    gridW: 320,
    gridH: 240,
    title: regionTitle(whole, window),
    detail: true,
  });
};

export const sourceOf = (sheet: string): PaintSource => {
  const world = sheet === CLOSE_UP ? closeUpWorld() : generateWorld(defaultRecipe(Number(sheet)));
  const { ctx, labelled } = layOut(world, { style: "antique", widthPx: 1500 });
  return {
    world,
    proj: ctx.proj,
    coast: ctx.coastRings,
    names: labelled.nameBoxes,
    reeds: marshTufts(ctx, labelled.nameBoxes),
  };
};

export type Nearest = {
  readonly part: RoundedPart;
  readonly index: number;
  readonly value: number;
  readonly distance: number;
};
export type SheetReading = {
  readonly reading: PaintReading;
  readonly raw: Readonly<Record<RoundedPart, ReadonlyArray<number>>>;
  readonly nearest: ReadonlyArray<Nearest>;
};

const read = (sheet: string): SheetReading => {
  const raw: Record<RoundedPart, number[]> = {
    land: [],
    temperature: [],
    rivers: [],
    coast: [],
    towns: [],
    names: [],
    reeds: [],
    reedSizes: [],
  };
  const nearest = new Map<RoundedPart, Nearest>();
  const reading = readSheet(sourceOf(sheet), (part, value) => {
    const index = raw[part].push(value) - 1;
    const distance = edgeDistance(value, READING_STEPS[part]);
    if (distance < (nearest.get(part)?.distance ?? Infinity)) nearest.set(part, { part, index, value, distance });
    return toStep(part, value);
  });
  return { reading, raw, nearest: [...nearest.values()] };
};

const kept = new Map<string, SheetReading>();

export const readingOf = (sheet: string): SheetReading => {
  const held = kept.get(sheet);
  if (held !== undefined) return held;
  const fresh = read(sheet);
  if ((PAINTED as ReadonlyArray<string>).includes(sheet)) kept.set(sheet, fresh);
  return fresh;
};

const painted = new Map<string, Painting>();

export const paintingOf = (sheet: string): Painting => {
  const painting = painted.get(sheet) ?? paint(readingOf(sheet).reading, TEST_LOOK, viewOf(sheet));
  painted.set(sheet, painting);
  return painting;
};
