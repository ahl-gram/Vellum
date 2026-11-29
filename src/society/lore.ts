import type { Rng } from "../core/rng.ts";
import { freshPicker, type FreshPick } from "../core/fresh-pick.ts";
import { BIOMES } from "../climate/biomes.ts";
import type { NamedSettlement, World } from "../world/types.ts";

export const AROMATIC_GOODS: Record<string, readonly string[]> = {
  thalassic: ["olive oil", "brined olives", "orange peel", "salt cod", "pine pitch"],
  norden: ["whale oil", "pine tar", "smoked herring", "tallow", "juniper smoke"],
  veshari: ["saffron", "rose attar", "cardamom", "sandalwood", "ripe dates"],
  sylvan: ["heather honey", "cider", "beeswax", "woodsmoke", "pressed apples"],
  tsuren: ["green tea", "cedar incense", "pickled plum", "toasted rice", "camphor"],
  oromi: ["palm wine", "coconut oil", "smoked fish", "frangipani", "copra"],
  draket: ["bitter ale", "pine pitch", "hot tar", "smoked mutton", "peat smoke"],
  zoryan: ["rye bread", "birch tar", "linden honey", "pine resin", "spiced kvass"],
  tezcal: ["cacao", "vanilla", "copal smoke", "roasted chili", "toasted maize"],
  ordai: ["fermented mare's milk", "steppe thyme", "roast mutton", "felt smoke", "wild garlic"],
};

const CARGO_GOODS: Record<string, readonly string[]> = {
  thalassic: ["salt cod", "pearl-shell", "amber", "dyed sailcloth", "olive oil"],
  norden: ["whale oil", "iron blooms", "pine tar", "sealskin", "smoked herring"],
  veshari: ["saffron", "indigo", "dates", "rose attar", "glazed tiles"],
  sylvan: ["heather honey", "cider", "willow-bark", "wool", "carved oak"],
  tsuren: ["lacquerware", "raw silk", "sea salt", "folded steel", "glazed porcelain"],
  oromi: ["dried fish", "black pearls", "feather cloaks", "obsidian", "palm wine"],
  draket: ["iron ingots", "black granite", "wolf pelts", "siege timber", "bitter ale"],
  zoryan: ["amber", "sable furs", "flax", "iron blooms", "beeswax"],
  tezcal: ["obsidian", "jade", "cacao", "quetzal feathers", "cochineal dye"],
  ordai: ["horsehide", "felt", "lacquered bows", "rock salt", "silver ingots"],
};

export const HARBOR_NOTES = [
  "Its quays smell of %a and old rope.",
  "A breakwater of grey stone shelters boats laden with %c.",
  "Pilots here will see a ship past the shoals for a fair price.",
  "The harbor bell rings whenever fog comes off the water.",
  "Ships water here before standing out to the deep.",
  "Half the town turns out when a sail crests the horizon.",
  "Chandlers along the front sell %c by the bale.",
  "The tide leaves the inner moorings dry by noon.",
  "Gulls quarrel over the offal thrown from the cleaning sheds.",
  "Its warehouses hold %c against the winter freight.",
  "A crooked light leans over the harbor mouth.",
  "Sailors swear the spray here tastes of %a.",
  "Nets hang drying along every seawall and railing.",
  "Foreign flags are common at its wharves in the trading season.",
];

export const RIVER_NOTES = [
  "Barges put in here loaded with %c.",
  "A weathered ferry crosses on a rope older than its ferryman.",
  "The mill wheel turns all year on the cold current.",
  "Floods leave the lower lanes ankle-deep each spring.",
  "Eels from this reach are said to be the realm's finest.",
  "The bridge toll is one coin, two for strangers.",
  "Rafts of timber are poled downstream past its landings.",
  "Willow baskets of %c wait at the landings for the spring rise.",
  "A fish weir bars the shallows just above the town.",
  "Watermen know every gravel bar between here and the sea.",
  "The river fog does not lift here until midmorning.",
  "Its smithy draws trade from a day's walk in any direction.",
  "Osiers cut from the banks are woven into %c.",
  "A drowned bell is said to toll under the deepest pool.",
];

export const INLAND_NOTES = [
  "Drovers rest their herds by the old market cross.",
  "Known along the road for its stubborn mules and honest scales.",
  "The inn keeps a fire lit for travelers come down from the hills.",
  "Little happens here, which suits its people well.",
  "Its wool travels three valleys away under the name %c.",
  "An old beacon tower watches the road from the rise.",
  "Pack trains halt here to shoe horses and mend harness.",
  "The threshing floor is the widest for a day's ride.",
  "Its market keeps to the old calendar of feast days.",
  "Shepherds bring %c down from the high pastures in autumn.",
  "A stone well at the crossroads has never run dry.",
  "Hedges divide its fields into a patchwork older than the realm.",
  "Travelers remember its bread and forget its name.",
  "Wolves are heard in the hills on the coldest nights.",
];

export const CAPITAL_NOTES = [
  "Here the court keeps its ledgers, levies, and grudges.",
  "Its walls were raised thrice and breached only once.",
  "All roads on this chart, sooner or later, lead here.",
  "The realm's coin is struck behind these gates.",
  "Envoys wait weeks in its antechambers for a single audience.",
  "Its archives hold charters no living hand can read.",
  "The great bell is rung only for a death or a crowning.",
  "Banners of every vassal hang in its council hall.",
];

const CAPITAL_DETAILS = [
  "Caravans arrive heavy with %c and leave heavier with tax.",
  "Its markets set the price that lesser towns must follow.",
  "Guildhalls crowd the square below the citadel.",
  "Watchmen call the hours from its gate-towers through the night.",
  "Money-changers keep their benches along the colonnade.",
  "Petitioners throng its steps on court days.",
];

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

const REALM_MOODS = [
  "keeps its own counsel",
  "pays its tithes late",
  "claims the better fishing grounds",
  "remembers older borders",
  "mints a thinner coin",
  "guards its mountain passes jealously",
  "has not forgiven the last war",
  "weds its daughters to settle its debts",
  "answers letters from the capital slowly",
  "swears fealty with one hand on its sword",
];

const RUIN_NOTES = [
  "Founded in the year %y, it was given up long ago; only wind moves in its lanes.",
  "A dead place now, its people gone these many years; the chronicle marks it a ruin.",
  "Nothing remains but stones and gulls; it was abandoned after the troubles.",
  "Raised in hope in the year %y, it stands empty, its wells choked with leaves.",
];

const BIOME_NOTES: Partial<Record<number, string>> = {
  [BIOMES.marsh]: "Reed-cutters work the fens at low water.",
  [BIOMES.desert]: "Wells here are deep, and guarded jealously.",
  [BIOMES.taiga]: "Snow lies on the rooftops half the year.",
  [BIOMES.jungle]: "The forest takes back any field left fallow a season.",
  [BIOMES.tundra]: "Winters here are measured in lamp-oil.",
};

export type LoreWriter = {
  settlementNote(s: NamedSettlement): string;
  realmNote(realmName: string): string;
};

function foundingYearsByName(world: World): Map<string, number> {
  const foundingYear = new Map<string, number>();
  for (const e of world.history.events) {
    if (e.kind === "founding" && e.settlement !== undefined) {
      foundingYear.set(world.settlements[e.settlement]!.name, e.year);
    }
  }
  return foundingYear;
}

function createFill(
  freshPick: FreshPick,
  aromatic: readonly string[],
  cargo: readonly string[],
): (template: string) => string {
  return (template: string): string => {
    let out = template;
    if (out.includes("%a")) out = out.replace("%a", freshPick(aromatic));
    if (out.includes("%c")) out = out.replace("%c", freshPick(cargo));
    return out;
  };
}

type NoteKit = {
  readonly world: World;
  readonly rng: Rng;
  readonly freshPick: FreshPick;
  readonly fill: (template: string) => string;
  readonly foundingYear: ReadonlyMap<string, number>;
};

function settlementNoteFor(kit: NoteKit, s: NamedSettlement): string {
  const { world, rng, freshPick, fill, foundingYear } = kit;
  if (s.ruined) {
    return freshPick(RUIN_NOTES).replace("%y", String(s.founded));
  }
  const parts: string[] = [];
  if (s.kind === "capital") {
    parts.push(freshPick(CAPITAL_NOTES));
    parts.push(fill(freshPick(CAPITAL_DETAILS)));
  } else if (s.kind === "hamlet") {
    parts.push(fill(freshPick(s.harbor ? HAMLET_SEA_NOTES : s.onRiver ? HAMLET_RIVER_NOTES : HAMLET_INLAND_NOTES)));
  } else if (s.harbor) {
    parts.push(fill(freshPick(HARBOR_NOTES)));
  } else if (s.onRiver) {
    parts.push(fill(freshPick(RIVER_NOTES)));
  } else {
    parts.push(fill(freshPick(INLAND_NOTES)));
  }
  const founded = foundingYear.get(s.name);
  if (founded !== undefined) {
    parts.push(`Its founding is set down in the year ${founded}.`);
  }
  const biome = world.biomes[s.x + s.y * world.elev.w] as number;
  const biomeNote = BIOME_NOTES[biome];
  if (biomeNote && s.kind !== "capital" && rng.next() < 0.7) {
    parts.push(biomeNote);
  }
  return parts.join(" ");
}

export function createLoreWriter(world: World, rng: Rng): LoreWriter {
  const aromatic = AROMATIC_GOODS[world.culture.id] ?? AROMATIC_GOODS["thalassic"]!;
  const cargo = CARGO_GOODS[world.culture.id] ?? CARGO_GOODS["thalassic"]!;
  const freshPick = freshPicker(rng);
  const kit: NoteKit = {
    world,
    rng,
    freshPick,
    fill: createFill(freshPick, aromatic, cargo),
    foundingYear: foundingYearsByName(world),
  };

  return {
    settlementNote(s: NamedSettlement): string {
      return settlementNoteFor(kit, s);
    },
    realmNote(realmName: string): string {
      return `${realmName} ${freshPick(REALM_MOODS)}.`;
    },
  };
}
