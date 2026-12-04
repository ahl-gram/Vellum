import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createMatcher, nameOf, type NameRow } from "../../src/site/explorer/place-match.ts";
import { EXPLORER_NAMES, createShownNames, explorerRows } from "../../src/site/explorer/place-renames.ts";
import { placeId } from "../../src/world/outline-ids.ts";

const INDEX = readFileSync(new URL("../../src/world/outline-place-names.json", import.meta.url), "utf8");
const rows = JSON.parse(INDEX) as NameRow[];
const indexed = new Map<string, NameRow>(rows.map((row) => [row[0], row]));
const RUJIENA = placeId("ne-1159317685");

test("every name the Explorer gives is a new name for a place the name index holds (Issue #1142)", () => {
  assert.ok(EXPLORER_NAMES.size > 0, "witness: the table names a place");
  for (const [id, name] of EXPLORER_NAMES) {
    const row = indexed.get(id);
    assert.ok(row !== undefined, `${id} is in the name index`);
    assert.notEqual(row[1], name, id);
  }
});

test("the Explorer renames the 47 places the census found under another place's name, and no other (Issue #1142)", () => {
  assert.equal(EXPLORER_NAMES.size, 47);
  assert.deepEqual([...new Set([...EXPLORER_NAMES.keys()].map((id) => indexed.get(id)?.[1]))].sort(), [
    "Altai Republic",
    "Anseba",
    "Antananarivo",
    "Chitipa",
    "Cuyuni-Mazaruni",
    "Debub",
    "Demerara-Mahaica",
    "East Berbice-Corentyne",
    "Grand'Anse Praslin",
    "Halton",
    "Lankaran",
    "Maekel",
    "Mahaica-Berbice",
    "Mbarara",
    "Northern Red Sea",
    "Parwan",
    "Pomeroon-Supenaam",
    "Toamasina",
    "Upper Demerara-Berbice",
    "Upper Takutu-Upper Essequibo",
    "Urozgan",
    "Valmiera",
    "Washington",
  ]);
  const shown = explorerRows(rows);
  assert.deepEqual(
    shown.filter((row) => row[1] === "Valmiera").map((row) => row[0]),
    ["ne-1159317695"],
    "the city keeps its name",
  );
  const groups = new Map<string, number>();
  for (const row of shown) {
    const key = JSON.stringify([row[1], row[2], row[3]]);
    groups.set(key, (groups.get(key) ?? 0) + 1);
  }
  const alike = [...groups.values()].filter((n) => n > 1);
  assert.deepEqual([alike.length, alike.reduce((sum, n) => sum + n, 0)], [51, 102]);
});

test("the shown rows keep each place's id, kind, country and order, take the table's names, and leave the index's rows as they were (Issue #1142)", () => {
  const own = JSON.parse(INDEX) as NameRow[];
  const shown = explorerRows(own);
  assert.equal(JSON.stringify(own), JSON.stringify(JSON.parse(INDEX)));
  assert.equal(shown.length, own.length);
  shown.forEach((row, i) => {
    const source = own[i] as NameRow;
    assert.deepEqual([row[0], row[2], row[3]], [source[0], source[2], source[3]], source[0]);
    assert.equal(row[1], EXPLORER_NAMES.get(source[0]) ?? source[1], source[0]);
  });
});

test("the shape box's list and the name it writes back come from the shown rows, built once for each index it is handed (Issue #1142)", async () => {
  let handed: ReadonlyArray<NameRow> = rows;
  const ready = createShownNames(() => Promise.resolve(handed));
  const first = await ready();
  assert.deepEqual(
    first.match("rujiena").hits.map((hit) => [hit.id, hit.name]),
    [[RUJIENA, "Rūjiena"]],
  );
  assert.equal(nameOf(first.rows, RUJIENA), "Rūjiena");
  assert.equal(await ready(), first);
  handed = [...rows];
  assert.notEqual(await ready(), first);
});

test("a search for washington still lists the District of Columbia, beside the state, under the name a reader types for it (Issue #1142)", () => {
  const match = createMatcher(explorerRows(rows));
  assert.deepEqual(
    match("washington").hits.map((hit) => [hit.id, hit.name]),
    [
      [placeId("ne-1159309547"), "Washington"],
      [placeId("ne-1159315327"), "Washington, D.C."],
    ],
  );
});
