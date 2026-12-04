import { test } from "node:test";
import assert from "node:assert/strict";
import { join, resolve } from "node:path";
import { eslint, ruleLines } from "../../test-support/source-shape-reports.ts";

const ROOT = resolve(import.meta.dirname, "..", "..");
const RULE = "vellum/e2e-throw-inside-step";

const reports = (lines: readonly string[], path: string): Promise<number[]> => ruleLines(lines, path, RULE);

const HEAD = [
  'import type { SuiteContext } from "../types.ts";',
  'import { makeStep } from "../support/step.ts";',
  'import { makeSettle, makeStable, STILL_ONLY } from "../support/settle.ts";',
  'import { sampleRow } from "../support/pixel.ts";',
  'import { deskKit, dnTablet } from "./cluster/desk-notice.ts";',
  'import { specimenKit } from "./specimen/kit.ts";',
  'import { drawerKit } from "./chart-drawer/kit.ts";',
  "export async function run(ctx: SuiteContext): Promise<void> {",
  "  const step = makeStep(ctx);",
];
const BODY = [
  "  await ctx.waitSettled();",
  '  await step("A", () => ctx.waitSettled());',
  '  if (ctx.PORT < 0) throw new Error("x");',
  "  try { await ctx.waitTurned(); } catch (e) { throw e; }",
  "  try { await ctx.waitTurned(); } catch {}",
  "  await sampleRow(ctx.send, 0, 0, 1);",
  "  const local = async (): Promise<void> => { await ctx.waitSettled(); };",
  "  await local();",
  '  await step("B", () => local());',
  "  await Promise.all([1].map(async () => { await ctx.waitSettled(); }));",
  "  const desk = deskKit(ctx);",
  "  await dnTablet(desk);",
  '  await step("DN5", () => dnTablet(desk));',
  "  const { brightest } = specimenKit({ ...ctx, settle: makeSettle(ctx) });",
  "  await brightest(1, 1);",
  '  try { await ctx.send("x", {}); } catch { await ctx.waitTurned(); }',
  '  try { await ctx.send("x", {}); } catch {} finally { await ctx.waitSettled(); }',
  '  const other = new Error("y");',
  '  try { await ctx.send("x", {}); } catch (e) { void e; throw other; }',
  "  const { brightest: bright } = specimenKit({ ...ctx, settle: makeSettle(ctx) });",
  "  await bright(1, 1);",
  "  await (async () => { await ctx.waitSettled(); })();",
  "  const rec = async (n: number): Promise<void> => { if (n > 0) await rec(n - 1); };",
  "  await rec(1);",
  "  const c1: () => Promise<void> = c2; const c2: () => Promise<void> = c1; await c1();",
  '  await step("F", async function () { await ctx.waitSettled(); });',
  "  const pause = makeSettle(ctx);",
  '  await pause("x" as never, () => true, "y");',
  '  await makeSettle(ctx)("x" as never, () => true, "y");',
  '  try { await ctx.send("x", {}); } catch (e) { [0].forEach(() => { throw e; }); }',
  '  await ctx["waitSettled"]();',
  "  const { waitSettled: w } = ctx;",
  "  await w();",
  "  const held = ctx.waitTurned;",
  "  await held();",
  "  await (ctx.PORT > 0 ? local : async (): Promise<void> => {})();",
  '  await desk["open"]("/");',
  '  const ta = async (n: number): Promise<void> => { if (n > 0) await tb(n - 1); throw new Error("x"); };',
  "  const tb = async (n: number): Promise<void> => { if (n > 0) await tc(n - 1); };",
  "  const tc = async (n: number): Promise<void> => { if (n > 0) await ta(n - 1); };",
  "  await ta(1);",
  "  await tb(1);",
  "  await tc(1);",
  '  await ctx.evaluate("1");',
  "  const stable = makeStable(makeSettle(ctx));",
  '  await stable("x" as never, "y", { departed: STILL_ONLY.carry });',
  "  const { stable: kept } = drawerKit({ ...ctx, settle: makeSettle(ctx) });",
  '  await kept("x" as never, "y", { departed: STILL_ONLY.carry });',
  "}",
];
const REPORTED = [
  1, 3, 4, 6, 8, 10, 12, 15, 16, 17, 19, 21, 22, 28, 29, 30, 31, 33, 35, 36, 37, 41, 42, 43, 46, 48,
].map((n) => n + HEAD.length);

test("in a suite's own run, a wait or a throw that can fail stands inside a step, the thrower read through the type checker into a support module, a part file or a destructured kit member (Issue #560)", async () => {
  assert.deepEqual(
    await reports([...HEAD, ...BODY], "e2e/suites/health.ts"),
    REPORTED,
    "BLIND SPOTS, declared, each with its direction: a function-typed member of a hand-written type, evaluate among them, is not followed (a miss); nor a function passed by reference, as to .then(fn) (a miss); nor .call and .bind (a miss); nor a new expression (a miss); nor a function reassigned after its declaration (a miss); nor a callee built by any operator but ?: (a miss); nor a function held behind an instantiation expression, as pick<number> (a miss); nor a function literal run in place or handed to a call behind as, satisfies or ! (a miss, Issue #1574); a member read that throws on a missing value is no call (a miss, the PR #680, #681, #682 and #725 rows' class); a step reached by any name but step is not a step (a false red); a function handed to a call that runs it later, as setTimeout does, is read as run in place (a false red); a rejection swallowed by .catch is not read as contained, as a swallowing try is (a false red)",
  );
});

test("each lint run reads its own program: the same plant at a second suite reports the same lines (Issue #560)", async () => {
  assert.deepEqual(await reports([...HEAD, ...BODY], "e2e/suites/cluster.ts"), REPORTED);
});

test("each report names what its call reaches for", async () => {
  const plant = [
    'import type { SuiteContext } from "../types.ts";',
    "export async function run(ctx: SuiteContext): Promise<void> {",
    "  const local = async (): Promise<void> => { await ctx.waitSettled(); };",
    "  await local();",
    "  await ctx.waitTurned();",
    '  await ctx["waitSettled"]();',
    "  await (ctx.PORT > 0 ? local : local)();",
    '  if (ctx.PORT < 0) throw new Error("x");',
    "}",
  ];
  const [result] = await eslint.lintText(plant.join("\n"), { filePath: join(ROOT, "e2e/suites/health.ts") });
  assert.deepEqual(
    result!.messages.filter((m) => m.ruleId === RULE).map((m) => m.message.split(" outside every step")[0]),
    [
      "a suite calls local, which can throw,",
      "a suite calls waitTurned, which can throw,",
      "a suite calls waitSettled, which can throw,",
      "a suite calls a function, which can throw,",
      "a suite throws",
    ],
  );
});

test("a run written as a const arrow is a run", async () => {
  const plant = [
    'import type { SuiteContext } from "../types.ts";',
    "export const run = async (ctx: SuiteContext): Promise<void> => {",
    "  await ctx.waitSettled();",
    "};",
  ];
  assert.deepEqual(await reports(plant, "e2e/suites/health.ts"), [3]);
});

test("a suite's top level and a part file's are their own regions too, and a file outside e2e/suites/ is not read", async () => {
  const plant = [
    'import type { SuiteContext } from "../types.ts";',
    "declare const ctx: SuiteContext;",
    "await ctx.waitSettled();",
  ];
  assert.deepEqual(await reports(plant, "e2e/suites/health.ts"), [3]);
  const part = ['import type { SuiteContext } from "../../types.ts";', ...plant.slice(1)];
  assert.deepEqual(await reports(part, "e2e/suites/cluster/trail.ts"), [3], "a part file is read as a suite is");
  assert.deepEqual(
    await reports(plant, "e2e/support/room.ts"),
    [],
    "a support module is read only where a suite calls it",
  );
});

test("a thrower held behind as, !, satisfies or an angle-bracket assertion is read through it, in a declaration's value, a held wait and a callee (Issue #1564)", async () => {
  const plant = [
    'import type { SuiteContext } from "../types.ts";',
    'import { deskKit } from "./cluster/desk-notice.ts";',
    "export async function run(ctx: SuiteContext): Promise<void> {",
    "  const desk = deskKit(ctx);",
    "  const viaAs = (async (): Promise<void> => { await ctx.waitSettled(); }) as () => Promise<void>;",
    "  await viaAs();",
    "  const viaBang = (async (): Promise<void> => { await ctx.waitSettled(); })!;",
    "  await viaBang();",
    "  const viaSatisfies = (async (): Promise<void> => { await ctx.waitSettled(); }) satisfies () => Promise<void>;",
    "  await viaSatisfies();",
    "  const viaAngle = <() => Promise<void>>(async (): Promise<void> => { await ctx.waitSettled(); });",
    "  await viaAngle();",
    "  const turn = ctx.waitTurned satisfies () => Promise<void>;",
    "  await turn();",
    '  await (desk.open satisfies (path: string) => Promise<void>)("/");',
    "}",
  ];
  assert.deepEqual(await reports(plant, "e2e/suites/health.ts"), [6, 8, 10, 12, 14, 15]);
});

test("a function literal behind as, satisfies, ! or an angle-bracket assertion is read where it runs in place or is handed to a call, and is a step's body where it is step's second argument (Issue #1574)", async () => {
  const plant = [
    'import type { SuiteContext } from "../types.ts";',
    'import { makeStep } from "../support/step.ts";',
    "export async function run(ctx: SuiteContext): Promise<void> {",
    "  const step = makeStep(ctx);",
    "  await ((async () => { await ctx.waitSettled(); }) as () => Promise<void>)();",
    "  await ((async () => { await ctx.waitSettled(); }) satisfies () => Promise<void>)();",
    "  await ((async () => { await ctx.waitSettled(); })!)();",
    "  await (<() => Promise<void>>(async () => { await ctx.waitSettled(); }))();",
    "  [1].map((async () => { await ctx.waitSettled(); }) as () => Promise<void>);",
    "  [1].map((async () => { await ctx.waitSettled(); }) satisfies () => Promise<void>);",
    "  [1].map((async () => { await ctx.waitSettled(); })!);",
    "  [1].map(<() => Promise<void>>(async () => { await ctx.waitSettled(); }));",
    '  await step("A", (async () => { await ctx.waitSettled(); }));',
    '  await step("B", (async () => { await ctx.waitSettled(); }) as () => Promise<void>);',
    '  await step("C", (async () => { await ctx.waitSettled(); }) satisfies () => Promise<void>);',
    '  await step("D", (async () => { await ctx.waitSettled(); })!);',
    '  await step("E", <() => Promise<void>>(async () => { await ctx.waitSettled(); }));',
    "}",
  ];
  assert.deepEqual(await reports(plant, "e2e/suites/health.ts"), [5, 6, 7, 8, 9, 10, 11, 12]);
});

test("a run held behind satisfies is a run (Issue #1574)", async () => {
  const plant = [
    'import type { SuiteContext } from "../types.ts";',
    "export const run = (async (ctx: SuiteContext): Promise<void> => {",
    "  await ctx.waitSettled();",
    "}) satisfies (ctx: SuiteContext) => Promise<void>;",
  ];
  assert.deepEqual(await reports(plant, "e2e/suites/health.ts"), [3]);
});
