import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { assertRuleReach } from "../../test-support/lint-rule-reach.ts";
import { plantMessages, refusedLines, ruleLines } from "../../test-support/source-shape-reports.ts";
import { PROCESS_EXITS } from "../../scripts/lint/entry-guard.ts";

const ROOT = resolve(import.meta.dirname, "..", "..");
const RULE = "vellum/no-process-exit";
const INTERRUPT = "scripts/shared/jev/cli.ts";

const REFUSE = true;
const PASS = false;
const PLANT: ReadonlyArray<readonly [string, boolean]> = [
  ["export const run = async (): Promise<number> => 0;", PASS],
  ["process.exit(await run());", REFUSE],
  ["if (import.meta.main) process.exit(await run());", REFUSE],
  ["export const bail = (): never => process.exit(2);", REFUSE],
  ["setTimeout(() => process.exit(0), 1000);", REFUSE],
  ["export const quit = process.exit;", REFUSE],
  ['process["exit"](1);', REFUSE],
  ["process?.exit(1);", REFUSE],
  ['import { exit } from "node:process";', REFUSE],
  ['import { exit as leave } from "process";', REFUSE],
  ['import { "exit" as quoted } from "node:process";', REFUSE],
  ["process.exitCode = await run();", PASS],
  ["if (import.meta.main) process.exitCode = await run();", PASS],
  ['import { argv } from "node:process";', PASS],
  ['import { exit as quitting } from "./elsewhere.ts";', PASS],
  ["// process.exit(1), named in a comment", PASS],
  ['export const quoted = "process.exit(1)";', PASS],
  [
    'export const mocked = (t: { mock: { method(o: object, k: string): void } }): void => t.mock.method(process, "exit");',
    PASS,
  ],
  ["export const { exit: stop } = process;", PASS],
  ["export const proc = process; proc.exit(1);", PASS],
  ["globalThis.process.exit(1);", PASS],
  ['process.kill(process.pid, "SIGTERM");', PASS],
  ["process.abort();", PASS],
  ['import * as ns from "node:process"; ns.exit(1);', PASS],
  ['import dflt from "node:process"; dflt.exit(1);', PASS],
  ['import { default as alias } from "process"; alias.exit(2);', PASS],
  ['export { exit } from "node:process";', PASS],
  ['(await import("node:process")).exit(1);', PASS],
  ["(process as NodeJS.Process).exit(3);", PASS],
];
const REFUSED = refusedLines(PLANT);
const BLIND_SPOTS =
  "BLIND SPOTS, declared, each erring toward passing (a handbook/errata/guards.md row): process.exit reached through a destructured exit (const { exit } = process), through a copy of process (const proc = process; proc.exit()), through globalThis.process or a cast such as (process as NodeJS.Process).exit, through a namespace or a default import of node:process (import * as ns; import dflt from) or an import of it renamed to default, through a re-export of exit or a dynamic import of node:process; an end that is not process.exit, process.kill(process.pid) or process.abort(); and every file outside the lint's TypeScript roots, among them the footgun hook's launcher under .claude/ and the round tools under design/";

test("no module ends the process with process.exit, which drops what is still queued for a slow reader of its output: it sets process.exitCode and returns (Issue #1513)", async () => {
  assert.ok(
    REFUSED.length > 0 && REFUSED.length < PLANT.length,
    "the plant holds no line to refuse or none to pass, so this test cannot tell the rule from its negation",
  );
  assert.deepEqual(
    await ruleLines(
      PLANT.map(([line]) => line),
      "scripts/build/regen-hero-charts.ts",
      RULE,
    ),
    REFUSED,
    BLIND_SPOTS,
  );
});

const exitsAt = async (lines: readonly string[]) =>
  (await plantMessages(lines, INTERRUPT)).filter((m) => m.ruleId === RULE).map((m) => [m.line, m.messageId]);

test("scripts/shared/jev/cli.ts may end the process once, from its interrupt, and a second exit there is refused, as is a count left above its exits (Issue #1513)", async () => {
  assert.deepEqual(
    PROCESS_EXITS,
    { [INTERRUPT]: 1 },
    "a file joins PROCESS_EXITS only with a ruling: each count is an exit the lint lets stand, and this test names the one there is",
  );
  for (const key of Object.keys(PROCESS_EXITS))
    assert.ok(
      existsSync(join(ROOT, key)),
      `${key} is counted in PROCESS_EXITS but does not exist, so its allowance outlived a rename the stale report cannot see`,
    );
  assert.deepEqual(
    await exitsAt(["export const leave = (code: number): never => process.exit(code);"]),
    [],
    "the one counted exit is refused",
  );
  assert.deepEqual(
    await exitsAt([
      "export const leave = (code: number): never => process.exit(code);",
      "export const again = (): never => process.exit(1);",
    ]),
    [[2, "exit"]],
    "a second exit past the count is not refused",
  );
  assert.deepEqual(
    await exitsAt(['export const leave = "";']),
    [[1, "stale"]],
    "a count left above the file's exits is not reported",
  );
});

test("vellum/no-process-exit resolves at error on every TypeScript root the lint reads, at any depth and in a room not yet written, and on no sheet (Issue #1513)", async () => {
  await assertRuleReach(RULE);
});
