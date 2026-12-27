import { test } from "node:test";
import assert from "node:assert/strict";
import { globSync } from "node:fs";
import { resolve } from "node:path";
import { offList, plantMessages, real, resolvedRule } from "../../test-support/source-shape-reports.ts";

const ROOT = resolve(import.meta.dirname, "..", "..");
const EXACT_RULE = "vellum/paint-libm-clock-free";
const NOISE_RULE = "vellum/paint-no-house-noise";
const RULES = [EXACT_RULE, NOISE_RULE];
const AT = "src/render/paint/arithmetic.ts";

interface Refusal {
  line: number;
  messageId: string;
  message: string;
}

const refusals = async (lines: readonly string[], rules: readonly string[]): Promise<Refusal[]> =>
  (await plantMessages(lines, AT))
    .filter((m) => rules.includes(m.ruleId ?? ""))
    .map((m): Refusal => ({ line: m.line, messageId: m.messageId ?? "", message: m.message }));
const reports = async (lines: readonly string[], rule: string): Promise<Array<[number, string]>> =>
  (await refusals(lines, [rule])).map((r): [number, string] => [r.line, r.messageId]);

const REFUSED: ReadonlyArray<readonly [string, string]> = [
  ["libm", "export const sine = (x: number) => Math.sin(x);"],
  ["libm", "export const hypotenuse = (x: number, y: number) => Math.hypot(x, y);"],
  ["libm", "export const dice = () => Math.random();"],
  ["libm", "export const unread = Math.pow;"],
  ["libm", "const { cos } = Math; export const destructured = cos;"],
  ["libm", "export const whole = Math;"],
  ["libm", 'export const keyed = Math["floor"];'],
  ["power", "export const operator = (x: number) => x ** 2;"],
  ["power", "export const assigned = (x: number) => { let y = x; y **= 2; return y; };"],
  ["host", "export const stamp = () => new Date();"],
  ["host", "export const perf = () => performance.now();"],
  ["host", "export const fill = (buf: Uint8Array) => crypto.getRandomValues(buf);"],
  ["host", "export const shown = (n: number) => n.toLocaleString();"],
  ["host", "export const ordered = (a: string, b: string) => a.localeCompare(b);"],
  ["host", "export const where = () => import.meta.url;"],
  ["host", "export const halves = () => new Uint16Array(3);"],
  ["host", "export const viaGlobal = () => globalThis.Float32Array;"],
  ["ambient", "declare const hidden: number;"],
  ["ambient", "declare function stamped(): number;"],
  ["module", 'import { randomUUID } from "node:crypto";'],
  ["module", 'export const lazy = () => import("node:perf_hooks");'],
  ["module", "export const computed = (n: number) => import(`./x${n}.ts`);"],
];

const PASSED: readonly string[] = [
  "// Math.sin, performance.now() and 2 ** 3, named in a comment",
  'export const mention = "Math.hypot(2, 3), Date.now() and 2 ** 3";',
  "export const root = (x: number) => Math.sqrt(x);",
  "export const product = (a: number, b: number) => Math.imul(a, b);",
  "export const bytes = () => new Uint8Array(3);",
  "export const shorts = () => new Int16Array(3);",
  "export const words = () => new Int32Array(3);",
  "export const singles = () => new Float32Array(3);",
  "export const doubles = () => new Float64Array(3);",
  "export const annotated = (d: Date): number => (d === d ? 0 : 1);",
  "export type Sine = typeof Math.sin;",
  "export const square = (x: number) => x * x;",
  'import { fmix32 } from "../../core/rng.ts";',
];

// Restated on purpose, an oracle beside PAINT_GLOBALS in scripts/lint/paint-bounds.ts rather than read from it.
const APPROVED = [
  "Array",
  "Float32Array",
  "Float64Array",
  "Int16Array",
  "Int32Array",
  "Math",
  "Uint8Array",
  "undefined",
];
const BROWSER_SAMPLE = [
  "caches",
  "document",
  "importScripts",
  "indexedDB",
  "isSecureContext",
  "localStorage",
  "location",
  "matchMedia",
  "navigator",
  "origin",
  "postMessage",
  "requestAnimationFrame",
  "requestIdleCallback",
  "self",
  "window",
];
const OFF_LIST: ReadonlyArray<readonly [string, string]> = offList(
  [...Object.getOwnPropertyNames(globalThis), ...BROWSER_SAMPLE],
  APPROVED,
).map((name, i): [string, string] => ["host", `export const offGlobal${i} = (): unknown => ${name};`]);
const ON_LIST = APPROVED.filter((name) => name !== "Math").map(
  (name, i) => `export const onGlobal${i} = (): unknown => ${name};`,
);

const BLIND_SPOTS =
  "BLIND SPOTS, declared: a module outside src/render/paint/ is not read, so a helper that carries a sine in passes here and is caught by the Linux pins alone, erring toward passing; the Function constructor reached through a value's constructor chain ([].constructor.constructor), erring toward passing; a host read through a value the rule does not name (a caught error's stack, a locale member whose name is assembled from pieces, a host value read off a Date handed in), erring toward passing; a TypeScript value position read as a type (an instantiation expression), erring toward passing; an erased binding other than a declare line or a type-only import (an import alias, which npm run check refuses first, TS1294), erring toward passing; Math behind a cast or a non-null mark ((Math as M).floor, Math!.floor), erring toward reporting; and, of this test's oracle, a browser global this Node lacks and BROWSER_SAMPLE does not name, wrongly approved in PAINT_GLOBALS, erring toward passing";

test("the painter refuses libm, the exponent, the clock, chance, the locale, every global outside its approved built-ins, import.meta, an ambient declaration and a Node module, while its own exact arithmetic and its five typed arrays pass (Issue #1615)", async () => {
  const refused = [...REFUSED, ...OFF_LIST];
  assert.ok(
    OFF_LIST.length > 50,
    `only ${OFF_LIST.length} off-list globals were found, so the oracle reads almost nothing`,
  );
  const plant = [...refused.map(([, line]) => line), ...PASSED, ...ON_LIST];
  const expected = refused.map(([arm], i): [number, string] => [i + 1, arm]);
  assert.deepEqual(await reports(plant, EXACT_RULE), expected, BLIND_SPOTS);
});

const NOISE_REFUSED: readonly string[] = [
  'import { gradientNoise } from "../../noise/gradient.ts";',
  'export { fbm2 } from "../../noise/fbm.ts";',
  'export const lazy = () => import("../../noise/gradient.ts");',
  'import type { Noise2 } from "../../noise/gradient.ts";',
];
const NOISE_PASSED: readonly string[] = [
  'import { makeNoise } from "./noise.ts";',
  'import { fmix32 } from "../../core/rng.ts";',
  'export const mention = "../../noise/gradient.ts";',
];

test("the painter imports nothing under src/noise/, by any form of import, and its own noise passes (Issue #1615)", async () => {
  const expected = NOISE_REFUSED.map((_, i): [number, string] => [i + 1, "found"]);
  assert.deepEqual(await reports([...NOISE_REFUSED, ...NOISE_PASSED], NOISE_RULE), expected);
});

test("both painter rules resolve at error on every file under src/render/paint/ and one nested deeper, and on nothing outside it (Issue #1615)", async () => {
  const files = globSync("src/render/paint/**/*.ts", { cwd: ROOT });
  assert.ok(files.length > 0, "src/render/paint/ holds no file, so this sweep reads nothing");
  const inside = [...(await Promise.all(files.map(real))), "src/render/paint/nested/deeper/part.ts"];
  const unresolved: string[] = [];
  for (const file of inside)
    for (const rule of RULES)
      if (JSON.stringify(await resolvedRule(file, rule)) !== "[2]") unresolved.push(`${rule} on ${file}`);
  assert.deepEqual(unresolved, [], "a painter rule does not resolve at error on these files");
  for (const file of ["src/render/map-renderer.ts", "src/core/rng.ts", "src/prospect/compose.ts"])
    for (const rule of RULES)
      assert.equal(await resolvedRule(await real(file), rule), undefined, `${rule} reaches ${file}, outside its scope`);
});

const ARMS: ReadonlyArray<readonly [string, string]> = [
  ["host", "export const stamp = () => new Date();"],
  ["libm", "export const sine = (x: number) => Math.sin(x);"],
  ["power", "export const operator = (x: number) => x ** 2;"],
  ["module", 'import { randomUUID } from "node:crypto";'],
  ["ambient", "declare const hidden: number;"],
  ["found", 'import { gradientNoise } from "../../noise/gradient.ts";'],
];

test("every refusal of the painter's rules names Painter byte pins, and the two list refusals name their list and the file that holds it (Issue #1615)", async () => {
  const found = await refusals(
    ARMS.map(([, line]) => line),
    RULES,
  );
  assert.deepEqual(
    found.map((r): [number, string] => [r.line, r.messageId]),
    ARMS.map(([arm], i): [number, string] => [i + 1, arm]),
  );
  for (const { messageId, message } of found)
    assert.ok(message.includes("Painter byte pins"), `${messageId} does not name Painter byte pins`);
  const text = (id: string): string => found.find((r) => r.messageId === id)!.message;
  assert.ok(text("host").includes("PAINT_GLOBALS in scripts/lint/paint-bounds.ts"), "host names no list or file");
  assert.ok(text("libm").includes("EXACT_MATH in scripts/lint/source-shape.ts"), "libm names no list or file");
});
