import { test } from "node:test";
import assert from "node:assert/strict";
import { edgeDistance, faultsOf, type MeasuredSheet } from "../../../test-support/paint-pins.ts";

test("a value on a rounding edge is no distance from it and one on a step is half a step away (Issue #1615)", () => {
  assert.equal(edgeDistance(0.5, 1), 0);
  assert.equal(edgeDistance(3, 1), 0.5);
  assert.equal(edgeDistance(0.25, 2), 0);
  assert.equal(edgeDistance(1, 64), 1 / 128);
});

const sheetOf = (sheet: string, land: string, coast: string): MeasuredSheet => ({
  sheet,
  parts: [
    { name: "land", hash: land, reads: `land of ${sheet}` },
    { name: "coast", hash: coast, reads: `coast of ${sheet}` },
  ],
});

test("a red names the stage, the sheet, the part, both hashes and what was read, for every part that differs and for no other (Issue #1615)", () => {
  const pinned = ["7 aaaaaaaa bbbbbbbb", "8 cccccccc dddddddd"];
  const measured = [
    sheetOf("7", "aaaaaaaa", "eeeeeeee"),
    sheetOf("8", "ffffffff", "dddddddd"),
    sheetOf("9", "11111111", "22222222"),
  ];
  assert.deepEqual(faultsOf("stage one", pinned, measured), [
    "stage one, sheet 7: coast is eeeeeeee here and bbbbbbbb in the pin. Here: coast of 7",
    "stage one, sheet 8: land is ffffffff here and cccccccc in the pin. Here: land of 8",
    "stage one, sheet 9: no pinned row",
  ]);
  assert.deepEqual(
    faultsOf("stage one", pinned, [sheetOf("7", "aaaaaaaa", "bbbbbbbb"), sheetOf("8", "cccccccc", "dddddddd")]),
    [],
  );
  assert.deepEqual(faultsOf("stage one", ["7 aaaaaaaa"], [sheetOf("7", "aaaaaaaa", "eeeeeeee")]), [
    "stage one, sheet 7: coast is eeeeeeee here and not pinned in the pin. Here: coast of 7",
  ]);
});
