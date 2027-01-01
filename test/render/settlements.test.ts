import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { generateRegionWorld, windowAround } from "../../src/world/region.ts";
import { drawInTwoParts, renderMap } from "../../src/render/map-renderer.ts";
import { FONT_SIZE } from "../../src/render/layers/settlements.ts";
import { buildPlaceManifest } from "../../src/render/place-manifest.ts";
import { STYLES, type StyleName } from "../../src/render/style.ts";

const multi = generateWorld(defaultRecipe(42, { gridW: 160, gridH: 120 }));
const single = generateWorld(defaultRecipe(3, { gridW: 160, gridH: 120 }));

const count = (svg: string, needle: string): number => svg.split(needle).length - 1;
const ALL_STYLES = Object.keys(STYLES) as StyleName[];
const HALOED: Readonly<Record<StyleName, boolean>> = {
  antique: true,
  topographic: true,
  ink: false,
  nautical: false,
  painted: true,
};

test("fixtures have the expected realm shape", () => {
  assert.ok(multi.realms.seats.length > 1, "seed 42 should be multi-realm");
  assert.equal(single.realms.seats.length, 1, "seed 3 should be single-realm");
});

test("a multi-realm chart marks one grand capital and one seat per other realm", () => {
  const svg = renderMap(multi, { style: "antique" });
  assert.equal(count(svg, 'class="settlement-capital"'), 1, "exactly one grand capital");
  assert.equal(
    count(svg, 'class="settlement-seat"'),
    multi.realms.seats.length - 1,
    "one seat mark per non-capital realm",
  );
});

test("every style tiers the seat glyph (decision B)", () => {
  for (const style of ALL_STYLES) {
    const svg = drawInTwoParts(multi, { style }).lines;
    assert.equal(count(svg, 'class="settlement-capital"'), 1, `${style}: one grand capital`);
    assert.equal(count(svg, 'class="settlement-seat"'), multi.realms.seats.length - 1, `${style}: seats tiered`);
  }
});

test("seats are haloed in their realm tint only under political-tint styles", () => {
  for (const style of ALL_STYLES.filter((s) => HALOED[s])) {
    const svg = drawInTwoParts(multi, { style }).lines;
    assert.equal(
      count(svg, 'class="seat-halo"'),
      multi.realms.seats.length,
      `${style}: grand capital + each seat haloed`,
    );
    const fills = [...svg.matchAll(/class="seat-halo"[^>]*?\bfill="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(fills.length, multi.realms.seats.length, `${style}: each halo carries a fill`);
    for (const f of fills) {
      assert.ok(STYLES[style].realmTints.includes(f!), `${style}: halo fill ${f} is a realm tint`);
    }
  }
  for (const style of ALL_STYLES.filter((s) => !HALOED[s])) {
    const svg = drawInTwoParts(multi, { style }).lines;
    assert.equal(count(svg, 'class="seat-halo"'), 0, `${style}: no colored halo`);
    assert.equal(
      count(svg, 'class="settlement-seat"'),
      multi.realms.seats.length - 1,
      `${style}: but seats still tier their glyph`,
    );
  }
});

test("a single-realm chart shows the grand capital with no seats or halos", () => {
  for (const style of ALL_STYLES.filter((s) => HALOED[s])) {
    const svg = drawInTwoParts(single, { style }).lines;
    assert.equal(count(svg, 'class="settlement-capital"'), 1, `${style}: the lone capital`);
    assert.equal(count(svg, 'class="settlement-seat"'), 0, `${style}: no seats`);
    assert.equal(count(svg, 'class="seat-halo"'), 0, `${style}: no halos`);
  }
});

test("seat labels are set in caps, below the grand capital in size (decisions A + 3)", () => {
  const svg = renderMap(multi, { style: "antique" });
  const seat = multi.settlements[multi.realms.seats[1]!]!;
  assert.ok(svg.includes(seat.name.toUpperCase()), "a provincial seat name appears in caps");
  assert.ok(FONT_SIZE.capital > FONT_SIZE.seat, "grand capital larger than a seat");
  assert.ok(FONT_SIZE.seat >= FONT_SIZE.town, "seat at least as large as a town");
  assert.ok(FONT_SIZE.town > FONT_SIZE.village, "town larger than a village");
});

test("the legend gains a Realm seat key only when multi-realm (decision C)", () => {
  const multiLegend = renderMap(multi, { style: "antique", legend: true });
  assert.ok(multiLegend.includes("Realm seat"), "multi-realm legend names the seat");
  const singleLegend = renderMap(single, { style: "antique", legend: true });
  assert.ok(!singleLegend.includes("Realm seat"), "single-realm legend omits the seat row");
});

const SETTLE_TIER_RANK: Record<string, number> = { capital: 0, seat: 1, town: 2, village: 3 };
function expectedGroupOrder(w: typeof multi): number[] {
  const seats = new Set(w.realms.seats);
  const tierOf = (kind: string, i: number): string => (kind === "capital" ? "capital" : seats.has(i) ? "seat" : kind);
  // A stable sort by tier rank, mirroring settlementsLayer: within a tier the original world-index order is kept, so equal ranks stay ascending.
  return w.settlements
    .map((s, i) => ({ i, rank: SETTLE_TIER_RANK[tierOf(s.kind, i)]! }))
    .sort((a, b) => a.rank - b.rank)
    .map((o) => o.i);
}

test("every settlement is wrapped in an addressable g.settlement carrying its WORLD index (#93)", () => {
  const svg = renderMap(multi, { style: "antique" });
  const seq = [...svg.matchAll(/<g class="settlement" data-idx="(\d+)">/g)].map((m) => Number(m[1]));
  assert.equal(seq.length, multi.settlements.length, "one wrapper per settlement");
  assert.deepEqual(
    seq,
    expectedGroupOrder(multi),
    "data-idx follows the world-index space, in tier-sorted document order",
  );
});

test("region sheets stamp data-tier/data-name; world sheets stay golden-clean (#162)", () => {
  const worldSvg = renderMap(multi, { style: "antique" });
  assert.equal(count(worldSvg, "data-tier="), 0, "no data-tier on a world sheet");
  assert.equal(count(worldSvg, "data-name="), 0, "no data-name on a world sheet");

  const cap = multi.settlements.find((s) => s.kind === "capital")!;
  const region = generateRegionWorld(multi, {
    window: windowAround(multi, cap, 0.45),
    gridW: 160,
    gridH: 160,
    title: "The Environs",
  });
  const regionSvg = renderMap(region, { style: "antique" });
  assert.ok(count(regionSvg, "data-tier=") > 0, "region sheets stamp data-tier for Sub 9");
  assert.ok(count(regionSvg, "data-name=") > 0, "region sheets stamp data-name for Sub 9");
  assert.ok(regionSvg.includes(`data-name="${cap.name}"`), "the projected capital's name is stamped on its wrapper");
});

test("g.settlement data-idx aligns with the manifest place idx space, in every style (#93)", () => {
  const manifestIdx = [...buildPlaceManifest(multi, 1500).places.map((p) => p.idx)].sort((a, b) => a - b);
  for (const style of ALL_STYLES) {
    const svg = drawInTwoParts(multi, { style }).lines;
    const ids = [...svg.matchAll(/<g class="settlement" data-idx="(\d+)">/g)]
      .map((m) => Number(m[1]))
      .sort((a, b) => a - b);
    assert.deepEqual(ids, manifestIdx, `${style}: the addressable glyph groups share the manifest's index space`);
  }
});
