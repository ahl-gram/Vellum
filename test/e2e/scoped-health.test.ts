import { test } from "node:test";
import assert from "node:assert/strict";
import { scopedHealth } from "../../e2e/support/room.ts";
import type { SuiteContext } from "../../e2e/types.ts";
import { checkInto, type CheckedCode } from "../../test-support/ctx-fakes.ts";

const ERROR = "EXCEPTION: TypeError: boom";
const CANCELLED = "EXCEPTION: AbortError: Transition was skipped";
const FAVICON = "404 http://127.0.0.1:8765/favicon.ico";
const MISSING = "404 http://127.0.0.1:8765/engine.js";

const fresh = (consoleErrors: string[] = [], http4xx: string[] = []) => {
  const checked: CheckedCode[] = [];
  const ctx: Pick<SuiteContext, "check" | "consoleErrors" | "http4xx"> = {
    check: checkInto(checked),
    consoleErrors,
    http4xx,
  };
  return { ctx, checked, consoleErrors, http4xx };
};

test("a gate charges only what arrives after it is made, less the expected view-transition cancellations (Issue #1370)", () => {
  const { ctx, checked, consoleErrors } = fresh([ERROR], [MISSING]);
  const gate = scopedHealth(ctx);
  consoleErrors.push(CANCELLED);
  gate.check("S1a the cancellation is dropped");
  consoleErrors.push(ERROR);
  gate.check("S1b a new error is charged");
  assert.deepEqual(checked, [
    { code: "S1a", ok: true },
    { code: "S1b", ok: false },
  ]);
});

test("a gate excuses a favicon 4xx by default and counts it when made with the favicon counted, and either rule charges any other 4xx (Issue #1370)", () => {
  const excused = fresh();
  const gateOne = scopedHealth(excused.ctx);
  excused.http4xx.push(FAVICON);
  gateOne.check("F1 a favicon 4xx is excused");
  excused.http4xx.push(MISSING);
  gateOne.check("F2 any other 4xx is charged");
  assert.deepEqual(excused.checked, [
    { code: "F1", ok: true },
    { code: "F2", ok: false },
  ]);

  const counted = fresh();
  const gateTwo = scopedHealth(counted.ctx, { favicon: "counted" });
  counted.http4xx.push(FAVICON);
  gateTwo.check("F3 a favicon 4xx is counted");
  assert.deepEqual(counted.checked, [{ code: "F3", ok: false }]);
});

test("checkApart judges the console and the 4xx in two checks, the console first, each failing on its own half alone (Issue #1370)", () => {
  const consoleOnly = fresh();
  const gateOne = scopedHealth(consoleOnly.ctx, { favicon: "counted" });
  consoleOnly.consoleErrors.push(ERROR);
  gateOne.checkApart("C1 console", "C2 http");
  assert.deepEqual(consoleOnly.checked, [
    { code: "C1", ok: false },
    { code: "C2", ok: true },
  ]);

  const httpOnly = fresh();
  const gateTwo = scopedHealth(httpOnly.ctx, { favicon: "counted" });
  httpOnly.http4xx.push(FAVICON);
  gateTwo.checkApart("C3 console", "C4 http");
  assert.deepEqual(httpOnly.checked, [
    { code: "C3", ok: true },
    { code: "C4", ok: false },
  ]);
});

test("checkApart under the default rule excuses a favicon 4xx as check does, and charges any other (Issue #1370)", () => {
  const { ctx, checked, consoleErrors, http4xx } = fresh();
  const gate = scopedHealth(ctx);
  http4xx.push(FAVICON);
  consoleErrors.push(ERROR);
  gate.checkApart("P1 console", "P2 http");
  http4xx.push(MISSING);
  gate.checkApart("P3 console", "P4 http");
  assert.deepEqual(checked, [
    { code: "P1", ok: false },
    { code: "P2", ok: true },
    { code: "P3", ok: false },
    { code: "P4", ok: false },
  ]);
});
