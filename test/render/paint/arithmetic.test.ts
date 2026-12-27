import { test } from "node:test";
import assert from "node:assert/strict";
import { roundTo } from "../../../src/render/paint/arithmetic.ts";

test("rounding to a step lands on the nearest step and never on negative zero (Issue #1615)", () => {
  assert.equal(roundTo(0.1234567, 1e6), 0.123457);
  assert.equal(roundTo(-0.4999999, 1e6), -0.5);
  assert.ok(Object.is(roundTo(-1e-9, 1e6), 0), "a value just below zero rounds to negative zero");
});
