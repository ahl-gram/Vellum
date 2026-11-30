import { test } from "node:test";
import assert from "node:assert/strict";
import { assertE2eOnlyReach } from "../../test-support/lint-rule-reach.ts";
import { type Plant, refusedLines, reportedLines } from "../../test-support/source-shape-reports.ts";

const RULE = "vellum/e2e-render-job-typed";

const REFUSE = true;
const PASS = false;
const PLANT: Plant = [
  ['import type { SuiteContext } from "../types.ts";', PASS],
  ["declare const ctx: SuiteContext;", PASS],
  ["declare const jobText: (job: unknown) => string;", PASS],
  ["declare const job: unknown;", PASS],
  [
    'await ctx.evaluate(`const p=window.__vellumRunJob({kind:"prospect",seed:42,overrides:{},index:1,hamlet:null,dress:"antique",year:null,view:"rise"}).then(()=>order.push("prospect"));`);',
    REFUSE,
  ],
  [
    'await ctx.evaluate(`window.__vellumRunInline({ kind: "draw", seed: 42, overrides: {}, render: { style: "antique", widthPx: 1500, legend: true } })`);',
    REFUSE,
  ],
  ['await ctx.evaluate("window.__vellumRunJob({kind:\\"atlas\\",seed:42,overrides:{},width:1500})");', REFUSE],
  ["await ctx.evaluate('window.__vellumRunJob({kind:\\'region\\',seed:42})');", REFUSE],
  ['export const asJson = \'{"kind":"ribbon","seed":42}\';', REFUSE],
  ['export const placeJob = `{kind:"draw",seed:${42},overrides:{}}`;', REFUSE],
  ['export const tour = `(async()=>window.__vellumRunInline({kind:"tour",seed:1,sites,survey,ports}))()`;', REFUSE],
  ['export const later = `${"x"}{kind:"draw"}`;', REFUSE],
  ['export const spaced = `{ kind :  "prospect" }`;', REFUSE],
  ['export const tick = "{kind:`draw`}";', REFUSE],
  ["await ctx.evaluate(`window.__vellumRunJob(${jobText(job)})`);", PASS],
  ["export const head = `{...${jobText(job)},sites,survey:r.survey,ports}`;", PASS],
  ['export const hold = `if (msg && msg.kind === "prospect") {}`;', PASS],
  ['export const act = `{kind:"click",css:"#go"}`;', PASS],
  ['export const drawn = { kind: "draw", seed: 42 };', PASS],
  ['// window.__vellumRunJob({kind:"draw"})', PASS],
  ['const k = "draw";', PASS],
  ['export const hidden = `{kind:"${k}"}`;', PASS],
  ['export const sub = `{subkind:"draw"}`;', PASS],
  ['export const label = "a draw job: kind draw";', PASS],
];
const REFUSED = refusedLines(PLANT);
const BLIND_SPOT =
  "BLIND SPOTS, declared, each with its direction: a kind reached through an interpolation, or one the page computes, spells no kind in the text (a miss); a job split by a + between kind: and its quoted value, or one written under a computed key such as ['kind'], spells no kind: and quoted kind in one string (a miss); a job written in Node and sent through JSON.stringify instead of jobText is no text at all, so only a type on the value reads it (a miss); the fields a page computes, written beside a typed head as the tour job's sites, survey and ports are, are read by nothing (a miss, by design); any string in an e2e file that spells a job kind after kind:, a check's label quoting a job among them, is refused though no page runs it (a false red); one report stands for every job in one string or one part of a template (a miss in the count, never in the verdict)";

test("a string in an e2e file that spells a render job's kind after kind: is refused, however it is quoted and wherever it stands, and a job sent as jobText's JSON is not (Issue #1545)", async () => {
  assert.ok(REFUSED.length > 0 && REFUSED.length < PLANT.length, "the plant cannot tell the rule from its negation");
  assert.deepEqual(await reportedLines(PLANT, "e2e/suites/health.ts", RULE), REFUSED, BLIND_SPOT);
  assert.deepEqual(
    await reportedLines(PLANT, "e2e/support/settle.ts", RULE),
    REFUSED,
    "a support module is held as a suite is",
  );
});

test("the rule resolves at error on every e2e file at any depth and on no other root or sheet", async () => {
  await assertE2eOnlyReach(RULE);
});
