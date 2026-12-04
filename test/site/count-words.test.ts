import test from "node:test";
import assert from "node:assert/strict";
import { fullLine, refusalLine } from "../../src/site/explorer/chart-drawer.ts";
import { PLATE_STEPS, plateCapLine } from "../../src/site/explorer/portfolio/how-plate.ts";
import { countWord } from "../../src/site/shared/count-words.ts";
import { TABLE_CAP } from "../../src/site/shared/table-address.ts";

test("CW1 every count the Chart Table can hold has a word, so no line that counts the table falls back to figures (Issue #1296)", () => {
  for (let n = 0; n <= TABLE_CAP; n += 1)
    assert.match(
      countWord(n),
      /^[a-z]+$/,
      `${n} has no word: COUNT in src/site/shared/count-words.ts stops short of TABLE_CAP`,
    );
});

test("CW2 the full table's refusal counts the cap it is given in words, and the Explorer's refusal is given TABLE_CAP (Issue #1296)", () => {
  assert.equal(fullLine(5), "the table is full: five sheets lie on it");
  assert.equal(refusalLine("full"), fullLine(TABLE_CAP));
  assert.equal(refusalLine("full", "prospect"), fullLine(TABLE_CAP));
});

test("CW3 the Portfolio plate's row ii closes on the cap it is given, in words, and the plate is given TABLE_CAP (Issue #1296)", () => {
  assert.equal(plateCapLine(5), "chart's right edge, up to five.");
  assert.equal(PLATE_STEPS[1].lines[2], plateCapLine(TABLE_CAP));
});
