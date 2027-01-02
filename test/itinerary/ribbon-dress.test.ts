import test from "node:test";
import assert from "node:assert/strict";
import { generateWorld, defaultRecipe } from "../../src/world/generate.ts";
import { ribbonSvgFor } from "../../src/itinerary/finished.ts";
import { ribbonDress } from "../../src/itinerary/dress/context.ts";
import { layoutRibbon, RIBBON_MARGIN, RIBBON_W } from "../../src/itinerary/dress/layout.ts";
import { STYLES, type MapStyle } from "../../src/render/style.ts";
import { capitalJourneys, namedJourney } from "../../test-support/ribbon-fixtures.ts";

const SWEEP_SEEDS = [99, 15, 42];
const DRESSES = ["antique", "ink"] as const;

const worlds = SWEEP_SEEDS.map((seed) => ({ seed, world: generateWorld(defaultRecipe(seed)) }));
const sweep = worlds.flatMap(({ world }) => capitalJourneys(world));
const seed42 = worlds.find((w) => w.seed === 42)!.world;
const road42 = namedJourney(seed42, "Laukuwelua", "Homaitani");

function ribbonTokens(s: MapStyle): Set<string> {
  return new Set(
    [
      s.paper,
      s.ink,
      s.inkSoft,
      s.land,
      s.road,
      s.river,
      ...(s.limner ? [s.limner.vermilion] : []),
      ...Object.values(s.ribbonLimner ?? {}),
    ].map((c) => c.toLowerCase()),
  );
}

const hexesIn = (svg: string): string[] => (svg.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []).map((c) => c.toLowerCase());
const count = (svg: string, needle: string): number => svg.split(needle).length - 1;

test("the ribbon dresses in antique and ink alone, and only the antique is painted", () => {
  assert.notEqual(ribbonDress(STYLES.antique).paint, null, "the antique carries the limner's paint");
  assert.equal(ribbonDress(STYLES.ink).paint, null, "the ink dress is the plain impression");
  for (const style of Object.values(STYLES).filter((s) => !DRESSES.some((dress) => dress === s.name)))
    assert.throws(() => ribbonDress(style), RangeError, style.name);
});

test("every colour on every ribbon is a ribbon token, and the antique carries every pigment", () => {
  assert.ok(sweep.length >= 60, `the sweep is real: ${sweep.length} journeys`);
  const seen = new Set<string>();
  for (const dress of DRESSES) {
    const allowed = ribbonTokens(STYLES[dress]);
    for (const input of sweep) {
      const hexes = hexesIn(ribbonSvgFor(input, dress));
      assert.ok(hexes.length >= 3, `${dress} ${input.fromName} to ${input.toName}: the plate carries colour`);
      for (const c of hexes) {
        assert.ok(allowed.has(c), `${dress} ${input.fromName} to ${input.toName}: ${c} is not a ribbon token`);
        if (dress === "antique") seen.add(c);
      }
    }
  }
  const a = STYLES.antique;
  const pigments = [...Object.values(a.ribbonLimner!), a.limner!.vermilion, a.river, a.road].map((c) =>
    c.toLowerCase(),
  );
  for (const pigment of pigments) assert.ok(seen.has(pigment), `the antique sweep draws ${pigment} somewhere`);
});

test("the ink dress keeps the uncoloured impression", () => {
  const strips = layoutRibbon(road42).strips.length;
  const leagues = Math.floor(road42.totalLeagues);
  const ink = ribbonSvgFor(road42, "ink");
  assert.equal(count(ink, ">N</text>"), strips, "ink keeps the plain compass and its N, one a strip");
  assert.equal(count(ink, 'r="1.4"'), leagues, "ink keeps a dot at every league");
  assert.equal(count(ink, 'font-size="7"'), Math.floor(leagues / 5), "and a soft five at every fifth");
  const gamboge = `fill="${STYLES.antique.ribbonLimner!.gamboge}"`;
  for (const gone of ['font-size="5.2"', gamboge, "From Laukuwelua", "The Chiefdom of Rekekoa"]) {
    assert.equal(count(ink, gone), 0, `ink draws no ${gone}`);
  }
  const antique = ribbonSvgFor(road42, "antique");
  assert.ok(count(antique, "From Laukuwelua") > 0, "the antique holds the stages line");
  assert.ok(count(antique, 'font-size="5.2"') > 0, "and the numbered leagues");
  assert.equal(count(antique, ">N</text>"), 0, "and no plain compass");
  assert.equal(count(antique, 'r="1.4"'), 0, "and no league dots");
});

test("the ribbon's bottom line gives the web address, and at its longest stays inside the frame (Issue #1657)", () => {
  const longest = { ...road42, seed: 4294967295, worldName: "W".repeat(45) };
  for (const dress of DRESSES) {
    const words = `VELLUMWORLDS.COM · CHART № 42 · ${road42.worldName.toUpperCase()}`;
    assert.equal(count(ribbonSvgFor(road42, dress), `>${words}</text>`), 1, `${dress}: ${words}`);
    const line = /<text ([^>]*)>([^<]*CHART № 4294967295[^<]*)<\/text>/.exec(ribbonSvgFor(longest, dress))!;
    const [x, size, spacing] = ["x", "font-size", "letter-spacing"].map((n) =>
      Number(new RegExp(`(?:^| )${n}="([^"]*)"`).exec(line[1]!)![1]),
    );
    const atWholeEms = line[2]!.length * (size! + spacing!);
    assert.ok(line[1]!.includes('text-anchor="middle"'), `${dress}: the line is set from its middle`);
    const [left, right] = [x! - atWholeEms / 2, x! + atWholeEms / 2];
    assert.ok(
      left > RIBBON_MARGIN && right < RIBBON_W - RIBBON_MARGIN,
      `${dress}: the line could run ${left.toFixed(0)} to ${right.toFixed(0)}`,
    );
  }
});

// 2027-01-02: the most a letter of a chart's margin line rises and falls in shares of its size, as Brave draws the same faces; what was swept is at LINE_RISE in src/render/layers/frame.ts.
const LETTER = { rise: 0.731, fall: 0.196 };
// How far a strip's ink reaches past its outline at its ends; what was measured is at PAD_BOTTOM in src/site/ribbon/ink.ts.
const STRIP_INK = 1.35;
const INK_STRIP = new RegExp(
  `<rect x="[\\d.]+" y="([\\d.]+)" width="[\\d.]+" height="([\\d.]+)" fill="none" stroke="${STYLES.ink.ink}" stroke-width="1.1"`,
  "g",
);
const PAINTED_STRIP = new RegExp(`<path d="([^"]*Z)" fill="none" stroke="${STYLES.antique.ink}" stroke-width="1"`, "g");

test("the ribbon's bottom line stands clear of the strips above it and the frame's inner rule below (Issue #1657)", () => {
  for (const dress of DRESSES) {
    const svg = ribbonSvgFor(road42, dress);
    const [, y, size] = / y="([\d.]+)"[^>]*font-size="([\d.]+)"[^>]*>VELLUMWORLDS/.exec(svg)!.map(Number);
    const rules = [
      ...svg.matchAll(/<rect x="(\d+)" y="\1" width="\d+" height="(\d+)" fill="none"[^>]*stroke-width="([\d.]+)"/g),
    ];
    assert.equal(rules.length, 2, `${dress}: the frame's two rules were read`);
    const rule = Math.min(...rules.map(([, at, height, width]) => Number(at) + Number(height) - Number(width) / 2));
    const outlines =
      dress === "ink"
        ? [...svg.matchAll(INK_STRIP)].map(([, y0, h]) => Number(y0) + Number(h))
        : [...svg.matchAll(PAINTED_STRIP)].map(([, d]) =>
            Math.max(...[...d!.matchAll(/[ML]\S+ ([\d.]+)/g)].map(([, at]) => Number(at))),
          );
    assert.equal(outlines.length, layoutRibbon(road42).strips.length, `${dress}: every strip's outline was read`);
    const strips = Math.max(...outlines) + STRIP_INK;
    const [top, foot] = [y! - LETTER.rise * size!, y! + LETTER.fall * size!];
    assert.ok(top > strips, `${dress}: the line's top at ${top.toFixed(2)}, the strips' foot at ${strips.toFixed(2)}`);
    assert.ok(foot < rule, `${dress}: the line's foot at ${foot.toFixed(2)}, the rule at ${rule.toFixed(2)}`);
  }
});
