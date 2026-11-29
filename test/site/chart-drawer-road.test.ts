import test from "node:test";
import assert from "node:assert/strict";
import { holdRoad } from "../../src/site/shared/primer/hand-road.ts";
import { stepAddress } from "../../src/site/shared/primer/hand-steps.ts";
import { emitTable, tableHash } from "../../src/site/shared/table-address.ts";
import { drawer } from "../../test-support/chart-drawer-harness.ts";
import { installShim } from "../../test-support/element-shim.ts";
import { stepOf } from "../../test-support/hand-steps.ts";
import { surveyAt } from "../../test-support/table-address-fixtures.ts";

installShim();

test("PK52 the Chart Table's road leaves for the Portfolio through the pointing hand: while the hand holds the step whose road it is, the address it leaves for carries that step's key, and otherwise it is the room's own (Issue #1258 ruling 1)", () => {
  const { table, els } = drawer();
  const sheets = [surveyAt(1)];
  table.restore(sheets);
  const HASH = "#seed=42";
  const location = { href: "", hash: HASH };
  (globalThis as { window?: unknown }).window = { location };
  (els.road as unknown as { matches: (css: string) => boolean }).matches = (css) => css === "#table-road";
  const portfolio = `/explorer/portfolio/${tableHash(HASH, emitTable(sheets))}`;
  els.road.fire("click");
  assert.equal(location.href, `./portfolio/${tableHash(HASH, emitTable(sheets))}`, "no step held: the room's own road");
  const release = holdRoad(stepOf("explorer-to-portfolio"), () => `/explorer/?step=explorer-to-portfolio${HASH}`);
  els.road.fire("click");
  release();
  assert.equal(location.href, stepAddress("explorer-to-portfolio", portfolio), "the held step rides along");
});
