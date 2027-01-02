import { test } from "node:test";
import assert from "node:assert/strict";
import { createLabelArena, type LabelArena } from "../../src/render/context.ts";
import { boxOf, rotatedRect, textBox, WIDTH_FACTOR, type Box, type Pt } from "../../src/render/geometry.ts";
import { featureLabelsLayer } from "../../src/render/layers/feature-labels.ts";
import type { SettlementTier } from "../../src/render/layers/settlement-marks.ts";
import { nameSetting } from "../../src/render/layers/settlements.ts";
import { LETTER_WIDTHS, LETTERS, letterShare } from "../../src/render/letter-widths.ts";
import { STYLES } from "../../src/render/style.ts";
import { renderSvg } from "../../src/render/svg.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import type { World } from "../../src/world/types.ts";
import { antiqueCtxOf, projOf } from "../../test-support/antique-sheet.ts";
import { glyphPoly, textNodes } from "../../test-support/label-geometry.ts";

const WORLDS = new Map([19, 50, 62, 537].map((seed) => [seed, generateWorld(defaultRecipe(seed))]));
const SHEET = WORLDS.get(19)!;

const triesOf = (name: string, tier: SettlementTier) =>
  nameSetting(SHEET, projOf(SHEET), { ...SHEET.settlements[0]!, name }, tier, STYLES.antique.seatMark).tries;

const SIZES = {
  capital: [19, 0.8, "caps", "bold"],
  seat: [14, 0.5, "caps", "regular"],
  town: [13, 0, "mixed", "regular"],
  village: [10.5, 0, "mixed", "regular"],
  mill: [8.5, 0, "mixed", "regular"],
} as const;
type Sized = keyof typeof SIZES;

const oldRoom = (name: string, tier: Sized, at: { x: number; y: number; anchor: "start" | "middle" | "end" }): Box => {
  const [fs, ls, letters] = SIZES[tier];
  return textBox(at.x, at.y, name, fs, at.anchor, WIDTH_FACTOR[letters], ls);
};

// 2027-01-01: each name's width as Brave draws it in that face at the sheet's own size, less the space after its last letter; each is a place of charts 1 to 1200 that no other listed face's widths would give room enough. No capital of those charts needs the bold of the four faces that have none here.
const DRAWN: ReadonlyArray<readonly [face: string, width: number, tier: Sized, name: string]> = [
  ["Iowan Old Style, bold", 45.62, "capital", "Zaa"],
  ["Georgia, bold", 78.79, "capital", "Hjurn"],
  ["Iowan Old Style", 85.36, "seat", "Woureigo"],
  ["Palatino", 36.03, "seat", "Maa"],
  ["Avenir Next", 42.2, "town", "Oonge"],
  ["Georgia", 23.53, "town", "Imo"],
  ["Helvetica Neue", 29.39, "town", "Skok"],
  ["Arial", 23.14, "town", "Saa"],
  ["Georgia, slanted", 26.61, "village", "Mara"],
];

test("a place name's room holds its letters in the face that draws them widest (Issue #1640)", () => {
  const rooms = DRAWN.map(([face, width, tier, name]) => {
    const { at, box } = triesOf(name, tier)[0]!;
    return { face, name, width, before: oldRoom(name, tier, at).w, room: box.w };
  });
  const fitted = rooms.filter(({ width, before }) => before >= width);
  assert.deepEqual(fitted, [], "a witness here fits the room of its length alone, so it reads nothing");
  const short = rooms.filter(({ width, room }) => room < width);
  assert.deepEqual(short, [], "a name is wider than its room");
});

test("a place name's wider room is its letters' share and no more, from its own point and on its own line, in every spot", () => {
  const before = { start: 0, middle: 0.5, end: 1 } as const;
  for (const [, , tier, name] of DRAWN) {
    const tries = triesOf(name, tier);
    assert.equal(
      new Set(tries.map(({ at }) => at.anchor)).size,
      3,
      "a name is set from its start, its middle and its end",
    );
    const [fs, ls, letters, weight] = SIZES[tier];
    const printed = letters === "caps" ? name.toUpperCase() : name;
    const w = name.length * (fs * letterShare(printed, weight, WIDTH_FACTOR[letters]) + ls);
    for (const { at, box } of tries) {
      const { y, h } = oldRoom(name, tier, at);
      assert.deepEqual(box, { x: at.x - before[at.anchor] * w, y, w, h }, `${name}, set from its ${at.anchor}`);
    }
  }
});

test("a place name that fits the room of its length alone keeps that room in every spot", () => {
  const fits: ReadonlyArray<readonly [name: string, tier: Sized, printed?: string]> = [
    ["Tilli", "capital"],
    ["Weki", "seat"],
    ["Paukilua", "town"],
    ["Pelo", "village"],
    ["Mangkoa", "mill", "Mangkoa Mill"],
  ];
  assert.ok(
    letterShare("Mangkoa", "regular", 0) > WIDTH_FACTOR.mixed,
    "without its word the mill's name would not fit",
  );
  for (const [name, tier, printed = name] of fits)
    for (const { at, box } of triesOf(name, tier)) assert.deepEqual(box, oldRoom(printed, tier, at), printed);
});

test("every face a style draws its names in has a width for every letter", () => {
  const faces = new Set(
    Object.values(STYLES).flatMap((style) =>
      style.fontFamily
        .split(",")
        .map((face) => face.trim())
        .filter((face) => face.startsWith("'"))
        .map((face) => face.slice(1, -1)),
    ),
  );
  assert.ok(faces.size > 0, "the styles name their faces in quotes");
  assert.deepEqual(Object.keys(LETTER_WIDTHS).toSorted(), [...faces].toSorted());
  for (const [face, rows] of Object.entries(LETTER_WIDTHS))
    assert.deepEqual([rows.regular.length, rows.bold.length], [LETTERS.length, LETTERS.length], face);
});

test("a letter the widths do not hold is given a full em", () => {
  assert.equal(letterShare("\u00c9", "regular", 0), 1);
  assert.equal(letterShare("\u00c9\u00c9", "bold", 0), 1);
});

type Room = { readonly asks: ReadonlyArray<Pt>; readonly w: number; readonly keeps: Box };

function featureNamesOf(world: World): {
  readonly rooms: ReadonlyArray<Room>;
  readonly names: ReturnType<typeof textNodes>;
} {
  const arena = createLabelArena();
  const rooms: Room[] = [];
  const noting = (asks: ReadonlyArray<Pt>, claim: () => boolean): boolean => {
    const held = arena.claimed().length;
    const won = claim();
    const kept = arena.claimed().slice(held);
    const w = Math.hypot(asks[1]!.x - asks[0]!.x, asks[1]!.y - asks[0]!.y);
    if (won) rooms.push({ asks, w, keeps: boxOf(kept.flatMap((box) => rotatedRect(box, 0, 0, 0))) });
    return won;
  };
  const recording: LabelArena = {
    ...arena,
    tryClaim: (box, pad) => noting(rotatedRect(box, 0, 0, 0), () => arena.tryClaim(box, pad)),
    tryClaimPoly: (poly, footprint, maxFrac) => noting(poly, () => arena.tryClaimPoly(poly, footprint, maxFrac)),
  };
  const { node } = featureLabelsLayer(antiqueCtxOf(world, recording), null);
  return { names: textNodes(renderSvg(node)), rooms };
}

// 2027-01-01: a sheet prints a river's place and its turn to a tenth, so a corner of its room is off by half a tenth each way and by half a tenth of a degree over its reach from the point it turns on; over the 2126 river, lake and wood names of charts 1 to 200 the worst stands 0.105 off, 0.91 of this, and no name has a second room within it.
const printedOff = (reach: number): number => Math.hypot(0.05, 0.05) + (reach * 0.05 * Math.PI) / 180;

function roomOf(seed: number, name: string): Room {
  const { rooms, names } = featureNamesOf(WORLDS.get(seed)!);
  const drawn = names.find((n) => n.text === name);
  assert.ok(drawn, `chart ${seed} letters ${name}`);
  const pivot = drawn.rotate ? { x: drawn.rotate.ox, y: drawn.rotate.oy } : drawn;
  const own = rooms.find(({ asks, w }) => {
    const letters = glyphPoly(drawn, w / name.length / drawn.fontSize);
    return asks.slice(0, 2).every(({ x, y }, i) => {
      const reach = Math.hypot(x - pivot.x, y - pivot.y);
      return Math.hypot(x - letters[i]!.x, y - letters[i]!.y) <= printedOff(reach);
    });
  });
  assert.ok(own, `${name}: no room stands where the name is drawn`);
  return own;
}

test("a river's, a lake's and a wood's name are each given the room their slanted letters take, where they stand (Issue #1640)", () => {
  const witnesses = [
    [62, "Wadi Marannaa", 78.98, 10.5],
    [537, "Lake Waramo", 73.8, 11.5],
    [50, "Deep Gangoog", 88.69, 12.5],
  ] as const;
  for (const [seed, name, width, fs] of witnesses) {
    const { asks, keeps, w } = roomOf(seed, name);
    assert.ok(name.length * fs * WIDTH_FACTOR.mixed < width, `${name}: the room of a length alone is too small`);
    assert.ok(w >= width, `${name} is ${width} wide and its room is ${w.toFixed(2)}`);
    const share = name.length * fs * letterShare(name, "regular", WIDTH_FACTOR.mixed);
    assert.ok(
      Math.abs(w - share) < 1e-9,
      `${name}: its letters' share is ${share.toFixed(2)} and its room is ${w.toFixed(2)}`,
    );
    const asked = boxOf(asks);
    const off = (["x", "y", "w", "h"] as const).map((side) => Math.abs(keeps[side] - asked[side]));
    assert.ok(Math.max(...off) < 1e-9, `${name}: the room it keeps is not the room it asks for`);
  }
});

test("a river's, a lake's and a wood's name that fits the room of its length alone keeps that room", () => {
  const fits = [
    [537, "The Waters of Noang", 10.5],
    [537, "The Eye of Pamemoa", 11.5],
    [19, "The Thewold", 12.5],
  ] as const;
  for (const [seed, name, fs] of fits) {
    const words = name.split(" ");
    const others = [
      letterShare(name, "bold", 0),
      ...[words[0]!, words.at(-1)!].map((w) => letterShare(w, "regular", 0)),
    ];
    assert.ok(
      Math.min(...others) > WIDTH_FACTOR.mixed,
      `${name} would not fit in bold, or by its first word or its last`,
    );
    const room = name.length * fs * WIDTH_FACTOR.mixed;
    const { w } = roomOf(seed, name);
    assert.ok(Math.abs(w - room) < 1e-9, `${name} fits ${room.toFixed(2)} and its room is ${w.toFixed(2)}`);
  }
});
