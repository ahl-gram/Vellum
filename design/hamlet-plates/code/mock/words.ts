// Issue #1200 design round: the words a hamlet's plate and its room can truly carry. The epithet on the plate's banderole by the water its close-up drew, the engraver's note on the room's slip from lines a few households can bear, and the room's fixed lines that today say "town". Every line here is the round's draft for the sitting, not ruled copy.
import { createRng } from "../../../src/core/rng.ts";
import { freshPicker } from "../../../src/core/fresh-pick.ts";
import { AROMATIC_GOODS, createLoreWriter } from "../../../src/society/lore.ts";
import { BIOMES } from "../../../src/climate/biomes.ts";
import { treatmentFor, type Treatment } from "../../../src/prospect/foreground.ts";
import type { ProspectInput } from "../../../src/prospect/input.ts";
import type { Surroundings } from "../../../src/prospect/surroundings.ts";
import type { NamedSettlement, World } from "../../../src/world/types.ts";

/** `HABITAT` in src/prospect/caption.ts, copied: the words for the ground in front of a place. */
const HABITAT: Record<Treatment, string> = {
  fields: "of the open fields",
  forest: "under the greenwood",
  pines: "under the pinewood",
  palms: "under the palms",
  strand: "of the strand",
  marsh: "of the fens",
  scrub: "of the bare hills",
};

const lowerThe = (name: string): string => name.replace(/^The /, "the ");
const seaOf = (s: Surroundings): string => (s.seaName === null ? "the sea" : lowerThe(s.seaName));

/** Direction A: today's picture, with the hamlet's water in its words. */
export function epithetA(_today: string, input: ProspectInput, _g: unknown, s: Surroundings): string {
  const habitat = HABITAT[treatmentFor(input.foreground)];
  if (input.harbor) return `a fisher hamlet upon ${seaOf(s)}`;
  if (input.onRiver) return `a river hamlet ${habitat}`;
  return `a hamlet ${habitat}`;
}

/** Direction B: the words follow its picture, which draws a ford for a river hamlet. */
export function epithetB(today: string, input: ProspectInput, g: unknown, s: Surroundings): string {
  if (!input.harbor && input.onRiver) return "a hamlet at the ford";
  return epithetA(today, input, g, s);
}

export const HAMLET_SEA_NOTES = [
  "Its boats are drawn up on the shingle above the tide line.",
  "Nets hang drying between the cottages and the water.",
  "Its few hearths smell of %a and the sea.",
  "When the boats are out, someone always keeps watch from the strand.",
  "A lantern in the last cottage is the only light on this shore.",
  "Driftwood is gathered after every storm and stacked against the walls.",
  "The gulls know when the boats come in before the children do.",
  "The catch is salted here and carried inland on foot.",
  "The spring tides come up to the doorsteps.",
];

export const HAMLET_RIVER_NOTES = [
  "Stepping stones cross the shallows when the river runs low.",
  "Washing is beaten on the flat stones below the cottages.",
  "Eel traps hang from the alders along its bank.",
  "A punt is kept for anyone who needs the far side.",
  "The spring flood reaches the byre door most years.",
  "Osiers cut from the bank are woven into baskets by the fire.",
  "A heron fishes the reach, and nobody grudges it.",
  "Its cottages smell of %a and river mist.",
];

export const HAMLET_INLAND_NOTES = [
  "A handful of households share one well and one oven.",
  "Little happens here, which suits its people well.",
  "Its geese warn of strangers long before its dogs do.",
  "Its cottages smell of %a and woodsmoke.",
  "Every hand turns out at harvest, and the children glean after.",
  "One hedge, older than the realm, divides its two best fields.",
  "Travellers seldom come this way, and those who do are fed.",
  "Its sheep know the way home better than its shepherd does.",
  "The nearest market is a long morning's walk away.",
];

/** `BIOME_NOTES` in src/society/lore.ts, copied: the line a place's own ground adds. */
const BIOME_NOTES: Partial<Record<number, string>> = {
  [BIOMES.marsh]: "Reed-cutters work the fens at low water.",
  [BIOMES.desert]: "Wells here are deep, and guarded jealously.",
  [BIOMES.taiga]: "Snow lies on the rooftops half the year.",
  [BIOMES.jungle]: "The forest takes back any field left fallow a season.",
  [BIOMES.tundra]: "Winters here are measured in lamp-oil.",
};

/** The engraver's note as the plan's job writes it today for a hamlet: the lore writer on the room's own fork, which reads a hamlet as a town. */
export function noteToday(world: World, site: NamedSettlement): string {
  return createLoreWriter(world, createRng(world.recipe.seed).fork("seed-of-the-day")).settlementNote(site);
}

/** The round's note: one line from the hamlet lists by its water, on the same fork and picker, then the ground's line as the writer adds it. */
export function noteHamlet(world: World, site: NamedSettlement): string {
  const rng = createRng(world.recipe.seed).fork("seed-of-the-day");
  const pick = freshPicker(rng);
  const aromatic = AROMATIC_GOODS[world.culture.id] ?? AROMATIC_GOODS["thalassic"]!;
  const list = site.harbor ? HAMLET_SEA_NOTES : site.onRiver ? HAMLET_RIVER_NOTES : HAMLET_INLAND_NOTES;
  const raw = pick(list);
  const line = raw.includes("%a") ? raw.replace("%a", pick(aromatic)) : raw;
  const biome = world.biomes[site.x + site.y * world.elev.w] as number;
  const extra = BIOME_NOTES[biome];
  return extra !== undefined && rng.next() < 0.7 ? `${line} ${extra}` : line;
}

/** The room's fixed lines: today's (`DRAWN.rise` in src/site/prospect/note-lines.ts and the slip's `where` in src/pages/prospect/index.astro) and the round's for a hamlet. */
export const DRAWN_TODAY = "drawn side-on from the town's own ground";
export const DRAWN_HAMLET = "drawn side-on from the hamlet's own ground";
