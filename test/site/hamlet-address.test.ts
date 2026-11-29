import test from "node:test";
import assert from "node:assert/strict";
import { hamletPairs, prospectTarget, readHamletPlace } from "../../src/site/explorer/address.ts";
import { chartTarget, parseProspectAddress, ribbonTarget } from "../../src/site/prospect/address.ts";
import { emitTable, parseTableValue, prospectItemFrom } from "../../src/site/shared/table-address.ts";
import { filingAt, thumbJobFor } from "../../src/site/explorer/chart-drawer.ts";
import type { HamletPlace } from "../../src/society/hamlets.ts";

const POAKOA: HamletPlace = { ix: 35, iy: 19, sea: true, river: false };
const BASE = { seed: 42, overrides: {}, style: "antique", year: 1059, view: "rise" } as const;
const itemOf = () => prospectItemFrom({ ...BASE, index: null, hamlet: POAKOA })!;
const EMITTED = "k-p.seed-42.style-antique.hx-35.hy-19.sea-1.year-1059";

test("A1 a hamlet is spelt one way in a link and on the Chart Table, and read back the same (Issue #1200)", () => {
  for (const sea of [false, true]) {
    for (const river of [false, true]) {
      const p = { ix: 35, iy: 19, sea, river };
      const pairs = hamletPairs(p);
      assert.deepEqual(
        readHamletPlace((k) => pairs.find(([key]) => key === k)?.[1]),
        p,
        `sea ${sea}, river ${river}`,
      );
    }
  }

  const link = parseProspectAddress("#seed=42&hx=35&hy=19&sea=1");
  assert.deepEqual([link.hamlet, link.index], [POAKOA, null]);
  const both = parseProspectAddress("#seed=42&hx=35&hy=19&sea=1&i=3");
  assert.deepEqual([both.hamlet, both.index], [POAKOA, null], "a hamlet beats an i");
  for (const bad of ["#hx=-1&hy=19", "#hx=35&hy=1.5", "#hx=35"]) {
    assert.equal(parseProspectAddress(bad).hamlet, null, bad);
  }
  assert.equal(parseProspectAddress("#hx=35&hy=19&sea=yes").hamlet?.sea, false);

  const target = prospectTarget("#seed=42&style=antique", { kind: "hamlet", hamlet: POAKOA });
  assert.equal(target, "/prospect/#seed=42&style=antique&hx=35&hy=19&sea=1");
  assert.equal(chartTarget(target.replace("/prospect/", "")), "/explorer/#seed=42&style=antique");
  assert.equal(ribbonTarget("#seed=42&hx=35&hy=19&sea=1&i=3", 3), "/ribbon/#seed=42&a=3");

  const item = itemOf();
  assert.deepEqual([item.index, item.hamlet], [null, POAKOA]);
  assert.equal(emitTable([item]), EMITTED);
  assert.deepEqual(parseTableValue(EMITTED), [item]);
  assert.equal(
    prospectItemFrom({ ...BASE, index: 3, hamlet: POAKOA }),
    null,
    "a town and a hamlet at once names no plate",
  );
  assert.equal(prospectItemFrom({ ...BASE, index: null, hamlet: null }), null, "neither names no plate");
  assert.equal(prospectItemFrom({ ...BASE, index: null, hamlet: POAKOA, view: "above" })?.view, "rise");
  assert.deepEqual(parseTableValue(EMITTED.replace(".hy-19", "")), [], "a hamlet missing its hy is dropped");
  assert.deepEqual(parseTableValue(EMITTED.replace("sea-1", "sea-yes")), [], "a sea stated at other than 1 is dropped");
  assert.deepEqual(parseTableValue(EMITTED.replace("hx-35.hy-19.", "")), [], "a sea with no spot is dropped");
  assert.deepEqual(
    parseTableValue(EMITTED.replace("style-antique", "style-antique.i-3")),
    [item],
    "an i beside a hamlet is ignored",
  );
  assert.deepEqual(
    parseTableValue(EMITTED.replace(".year-1059", ".view-above.year-1059")),
    [item],
    "a hamlet's sheet is always from the rise",
  );
  assert.notEqual(
    emitTable([item]),
    emitTable([{ ...item, hamlet: { ...POAKOA, sea: false } }]),
    "the water makes a second sheet",
  );

  const filed = filingAt({
    turning: false,
    sheet: { seed: 42, overrides: {}, style: "ink", presentYear: 1059 },
    target: { kind: "hamlet", hamlet: POAKOA },
  });
  assert.deepEqual([filed?.index, filed?.hamlet], [null, POAKOA]);
  const job = thumbJobFor(item);
  assert.deepEqual(job.kind === "prospect" ? [job.index, job.hamlet] : null, [null, POAKOA]);
});
