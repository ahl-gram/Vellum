import { test } from "node:test";
import assert from "node:assert/strict";
import { createRng } from "../../src/core/rng.ts";
import { createNamer } from "../../src/society/names.ts";
import { SHORE_REDRAWS, hamletAt, hamletCandidates, hamletName, worldNameSet } from "../../src/society/hamlets.ts";
import { farmsteadCandidates } from "../../src/society/farmsteads.ts";
import { worldFor } from "../../test-support/seed-worlds.ts";
import type { World } from "../../src/world/types.ts";

const WHOLE = { u0: 0, v0: 0, u1: 1, v1: 1 };

const SHORE: Readonly<Record<string, RegExp>> = {
  thalassic: /(haven|port|mar|cove)$/i,
  norden: /(vik|fjord)$/i,
  tsuren: /saki$/i,
  oromi: /lua$/i,
};

function farmsteadNameAt(w: World, fx: number, fy: number): string | undefined {
  const { gridW, gridH } = w.recipe;
  return farmsteadCandidates(w, WHOLE).find(
    (c) => Math.floor(c.u * (gridW - 1)) === fx && Math.floor(c.v * (gridH - 1)) === fy,
  )?.name;
}

test("no hamlet, farmstead or mill on charts 26, 21, 24 and 42 ends in a word its tongue uses for the shore (Issue #1527)", () => {
  const charts: ReadonlyArray<readonly [number, string]> = [
    [26, "thalassic"],
    [21, "norden"],
    [24, "tsuren"],
    [42, "oromi"],
  ];
  for (const [seed, tongue] of charts) {
    const w = worldFor(seed);
    assert.equal(w.culture.id, tongue);
    const names = [...hamletCandidates(w, WHOLE), ...farmsteadCandidates(w, WHOLE)].map((c) => c.name);
    assert.ok(names.length > 1000, `chart ${seed} holds ${names.length} names`);
    const offenders = names.filter((n) => SHORE[tongue]!.test(n));
    assert.equal(
      offenders.length,
      0,
      `chart ${seed} (${tongue}): ${offenders.length} names end in a shore word, first five ${offenders.slice(0, 5).join(", ")}`,
    );
  }
});

test("a name that reads as the shore is drawn again: the spot keeps its place and takes the pinned new name (Issue #1527)", () => {
  const hamlets: ReadonlyArray<readonly [number, string, number, number, string, string]> = [
    [26, "thalassic", 11, 30, "Oriport", "Ner"],
    [26, "thalassic", 31, 10, "Theahaven", "Cia"],
    [26, "thalassic", 18, 28, "Thiacove", "Mariotale"],
    [26, "thalassic", 27, 5, "Cainimar", "Cilsai"],
    [21, "norden", 35, 5, "Hjerggevik", "Grugstad"],
    [21, "norden", 29, 5, "Hjofjord", "Dreirkbre"],
    [24, "tsuren", 34, 11, "Shasaki", "Rahawa"],
    [42, "oromi", 52, 10, "Poalua", "Momu"],
  ];
  for (const [seed, tongue, ix, iy, today, after] of hamlets) {
    const w = worldFor(seed);
    assert.equal(w.culture.id, tongue);
    assert.equal(hamletAt(w, ix, iy)?.name, after, `chart ${seed} hamlet ${ix},${iy} was ${today}`);
  }
  const farmsteads: ReadonlyArray<readonly [number, string, number, number, string, string]> = [
    [26, "thalassic", 129, 11, "Thioport", "Mearomor"],
    [42, "oromi", 181, 170, "Pailua", "Pautumaipua"],
  ];
  for (const [seed, tongue, fx, fy, today, after] of farmsteads) {
    const w = worldFor(seed);
    assert.equal(w.culture.id, tongue);
    assert.equal(farmsteadNameAt(w, fx, fy), after, `chart ${seed} farmstead ${fx},${fy} was ${today}`);
  }
});

test("a tongue whose words carry no shore keeps a name that ends in the same letters: Themar, chart 17 (Issue #1527)", () => {
  const w = worldFor(17);
  assert.equal(w.culture.id, "draket");
  assert.equal(hamletAt(w, 26, 10)?.name, "Themar");
});

test("a name drawn again also passes every taken name (Issue #1527)", () => {
  const w = worldFor(26);
  const taken = worldNameSet(w);
  const stream = () => createRng(26).fork("hamlet:11,30").fork("name");
  assert.equal(hamletName(stream(), w.culture, taken), "Ner");
  assert.equal(hamletName(stream(), w.culture, new Set([...taken, "ner"])), "Nas");
});

test("a shore name the redraws cannot replace is kept, never dropped (Issue #1527)", () => {
  const w = worldFor(26);
  const taken = worldNameSet(w);
  const stream = () => createRng(26).fork("hamlet:11,30").fork("name");
  const namer = createNamer(stream(), w.culture);
  let first = namer.name("settlement");
  while (taken.has(first.toLowerCase())) first = namer.name("settlement");
  assert.equal(first, "Oriport");
  const blocked = new Set(taken);
  for (let i = 0; i < SHORE_REDRAWS; i++) blocked.add(namer.name("settlement").toLowerCase());
  assert.equal(hamletName(stream(), w.culture, blocked), "Oriport");
});
