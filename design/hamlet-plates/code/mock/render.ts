// Issue #1200 design round: one place's plates in every direction, as data the build writes out.
import { STYLES } from "../../../src/render/style.ts";
import type { Hamlet } from "./hamlet-site.ts";
import { hamletInput, hamletsOn, regionOf, subjectGrain, subjectId, subjectStream, worldOf, type GroundMode } from "./hamlet-site.ts";
import { engraveHamlet, type Direction, type Plate } from "./engrave.ts";
import { directionB } from "./hamlet-b.ts";
import { epithetA, epithetB, noteHamlet, noteToday } from "./words.ts";
import type { Place } from "./places.ts";
import type { World } from "../../../src/world/types.ts";
import { treatmentFor } from "../../../src/prospect/foreground.ts";

export type Dress = "antique" | "ink";
export const DRESSES: ReadonlyArray<Dress> = ["antique", "ink"];

export type Arm = { readonly id: string; readonly label: string; readonly direction: Direction; readonly ground: GroundMode; readonly words: "today" | "hamlet" };

export const CONTROL: Arm = { id: "control", label: "Today's engine (the control)", direction: {}, ground: "today", words: "today" };
export const A: Arm = { id: "a", label: "A: today's picture, a hamlet's words", direction: { epithet: epithetA }, ground: "today", words: "hamlet" };
export const B: Arm = { id: "b", label: "B: a hamlet drawn as a hamlet", direction: directionB(epithetB), ground: "today", words: "hamlet" };

const groundArms = (base: Arm, dir: string, place: Place): ReadonlyArray<Arm> =>
  place.strand === undefined
    ? []
    : place.strand === "agree"
      ? [{ ...base, id: `${base.id}-fields`, label: `${dir}, the open fields (the land behind the coast gives the same)`, ground: "fields" }]
      : [
          { ...base, id: `${base.id}-fields`, label: `${dir}, the strand read as the open fields`, ground: "fields" },
          { ...base, id: `${base.id}-land`, label: `${dir}, the land behind the coast`, ground: "land" },
        ];

export const armsFor = (place: Place): ReadonlyArray<Arm> => [CONTROL, A, ...groundArms(A, "A", place), B, ...groundArms(B, "B", place)];

export type Drawn = {
  readonly place: Place;
  readonly world: World;
  readonly hamlet: Hamlet;
  readonly arm: Arm;
  readonly dress: Dress;
  readonly plate: Plate;
  readonly note: string;
  readonly epithet: string;
  readonly treatment: string;
};

export function findHamlet(place: Place): { world: World; hamlet: Hamlet; closeUpTitle: string } {
  const world = worldOf(place.seed);
  const region = regionOf(world, place.window);
  const hamlet = hamletsOn(world, region).find((h) => h.name === place.name);
  if (hamlet === undefined) throw new Error(`${place.name} is not drawn on ${place.closeUp} at ${JSON.stringify(place.window)}`);
  return { world, hamlet, closeUpTitle: region.title.title };
}

export function draw(place: Place, world: World, hamlet: Hamlet, arm: Arm, dress: Dress, widthPx?: number): Drawn {
  const water = { sea: hamlet.sea, river: hamlet.river };
  const { input, surroundings, site } = hamletInput(world, hamlet, water, arm.ground);
  const subject = { stream: subjectStream(hamlet), id: subjectId(hamlet), grain: subjectGrain(hamlet) };
  const plate = engraveHamlet(input, STYLES[dress], world.title.year, surroundings, subject, arm.direction, widthPx);
  const note = arm.words === "today" ? noteToday(world, site) : noteHamlet(world, site);
  const treatment = treatmentFor(input.foreground);
  return { place, world, hamlet, arm, dress, plate, note, epithet: plate.caption.epithet, treatment };
}
