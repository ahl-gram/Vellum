import { test } from "node:test";
import assert from "node:assert/strict";
import { createLabelArena, type LabelArena } from "../../src/render/context.ts";
import { centroidOf, textBox, WIDTH_FACTOR, type Box } from "../../src/render/geometry.ts";
import { featureLabelsLayer } from "../../src/render/layers/feature-labels.ts";
import type { SettlementTier } from "../../src/render/layers/settlement-marks.ts";
import { nameSetting } from "../../src/render/layers/settlements.ts";
import { LETTER_WIDTHS, LETTERS, letterShare } from "../../src/render/letter-widths.ts";
import { STYLES } from "../../src/render/style.ts";
import { renderSvg } from "../../src/render/svg.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import type { World } from "../../src/world/types.ts";
import { antiqueCtxOf, projOf } from "../../test-support/antique-sheet.ts";
import { textNodes } from "../../test-support/label-geometry.ts";

const SHEET = generateWorld(defaultRecipe(42));

const triesOf = (name: string, tier: SettlementTier) =>
  nameSetting(SHEET, projOf(SHEET), { ...SHEET.settlements[0]!, name }, tier, STYLES.antique.seatMark).tries;

const SIZES = {
  capital: [19, 0.8, "caps"],
  seat: [14, 0.5, "caps"],
  town: [13, 0, "mixed"],
  village: [10.5, 0, "mixed"],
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

test("a place name that fits the room of its length alone keeps that room in every spot", () => {
  const fits: ReadonlyArray<readonly [string, Sized]> = [
    ["Tilli", "capital"],
    ["Weki", "seat"],
    ["Paukilua", "town"],
    ["Pelo", "village"],
  ];
  for (const [name, tier] of fits)
    for (const { at, box } of triesOf(name, tier)) assert.deepEqual(box, oldRoom(name, tier, at), name);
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

type Claim = { readonly x: number; readonly y: number; readonly w: number };

function claimsOf(world: World): {
  readonly claims: ReadonlyArray<Claim>;
  readonly names: ReturnType<typeof textNodes>;
} {
  const arena = createLabelArena();
  const claims: Claim[] = [];
  const recording: LabelArena = {
    ...arena,
    tryClaim: (box, pad) => {
      const won = arena.tryClaim(box, pad);
      if (won) claims.push({ x: box.x + box.w / 2, y: box.y + box.h / 2, w: box.w });
      return won;
    },
    tryClaimPoly: (poly, footprint, maxFrac) => {
      const won = arena.tryClaimPoly(poly, footprint, maxFrac);
      if (won) claims.push({ ...centroidOf(poly), w: Math.hypot(poly[1]!.x - poly[0]!.x, poly[1]!.y - poly[0]!.y) });
      return won;
    },
  };
  const { node } = featureLabelsLayer(antiqueCtxOf(world, recording), null);
  return { names: textNodes(renderSvg(node)), claims };
}

test("a river's, a lake's and a wood's name are each given the room their slanted letters take (Issue #1640)", () => {
  const witnesses = [
    [62, "Wadi Marannaa", 78.98, 10.5],
    [537, "Lake Waramo", 73.8, 11.5],
    [50, "Deep Gangoog", 88.69, 12.5],
  ] as const;
  for (const [seed, name, width, fs] of witnesses) {
    const { claims, names } = claimsOf(generateWorld(defaultRecipe(seed)));
    const drawn = names.find((n) => n.text === name);
    assert.ok(drawn, `chart ${seed} letters ${name}`);
    const far = (c: Claim): number => Math.hypot(c.x - drawn.x, c.y - drawn.y);
    const claim = claims.toSorted((a, b) => far(a) - far(b))[0]!;
    assert.ok(far(claim) < fs, `${name}: a claim stands where the name is drawn`);
    assert.ok(name.length * fs * WIDTH_FACTOR.mixed < width, `${name}: the room of a length alone is too small`);
    assert.ok(claim.w >= width, `${name} is ${width} wide and its room is ${claim.w.toFixed(2)}`);
  }
});
