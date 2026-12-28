import { test } from "node:test";
import assert from "node:assert/strict";
import { assertRuleReach } from "../../test-support/lint-rule-reach.ts";
import { WITNESSES } from "../../test-support/lint-witnesses.ts";
import { assertRefuses, plantMessages, resolvedRule, type Plant } from "../../test-support/source-shape-reports.ts";

const RULE = "vellum/package-import-declared";

const PASS = null;
const PLANT: ReadonlyArray<readonly [string, string | null]> = [
  ['import { parse } from "@eslint/css-tree";', PASS],
  ['import type { Program } from "estree";', PASS],
  ['export type Root = import("estree").Program;', PASS],
  ['import { Linter } from "eslint";', PASS],
  ['import { defineConfig } from "eslint/config";', PASS],
  ['import { zoom } from "d3-zoom";', PASS],
  ['import ts from "typescript";', PASS],
  ['export const loadTs = () => import("typescript");', PASS],
  ['import { readFileSync } from "node:fs";', PASS],
  ['import { join } from "path";', PASS],
  ['import { repoPath } from "./source-shape.ts";', PASS],
  ['import { abs } from "/opt/vellum/abs.ts";', PASS],
  ['import { getCollection } from "astro:content";', PASS],
  ['import { internal } from "#internal";', PASS],
  ["export const lazy = (name: string) => import(name);", PASS],
  ['// import pad from "left-pad";', PASS],
  ['export const named = "left-pad";', PASS],
  ['export { Linter as Lint } from "eslint";', PASS],
  ['import pad from "left-pad";', "left-pad"],
  ['import "left-pad/register";', "left-pad"],
  ['import type { RuleDefinition } from "@eslint/core";', "@eslint/core"],
  ['import { type Node as EsNode } from "estree";', "estree"],
  ['import { type Program as EsProgram, builders } from "estree";', "estree"],
  ['export const loadEstree = () => import("estree");', "estree"],
  ['export * from "left-pad";', "left-pad"],
  ['export type { RuleContext } from "@eslint/core";', "@eslint/core"],
  ['export const loadPad = () => import("left-pad");', "left-pad"],
  ["export const loadPadTemplate = () => import(`left-pad`);", "left-pad"],
  ['export type Pad = typeof import("left-pad");', "left-pad"],
  ['export type { Node as EsNode } from "estree";', PASS],
  ['export type * from "estree";', PASS],
  ['import { tokenize } from "@eslint/css-tree/lib/tokenizer";', PASS],
];
const REPORTED = PLANT.flatMap(([, name], i) => (name === null ? [] : [`${i + 1} ${name}`]));
const BLIND_SPOTS =
  'BLIND SPOTS, declared. Toward passing: a source computed at run time (import(name), a template with an expression); require, createRequire and import.meta.resolve("pkg"), which no file the lint reads uses as a loader (scan, 2026-10-16), and import x = require(...), which the type checker refuses here (TS1294 under erasableSyntaxOnly); a /// <reference types="pkg" /> directive, a comment, none in the roots; a subpath import (#name), which package.json\'s own imports field would map and it has none; every file the lint does not read, outside the roots Issue #653 ruling D bounds (the three configs at the root, the hooks under .claude/, the .astro pages, a sheet\'s @import, and design/, whose spike keeps its own package.json this rule never reads), none of which names a package undeclared against its own manifest today (scan, 2026-10-16); the reverse, a package declared and imported nowhere, which is no import; a bare Node built-in name (punycode, events, buffer, util, url) written in a file Vite bundles for the browser under src/site/, which Vite resolves to an installed npm package of that name where one is hoisted (punycode, pulled in by uri-js and declared nowhere) while the rule reads it as the built-in, none in the roots today. Toward red: a type-only import of a scoped package whose types come from a scoped twin (@types/scope__name), none declared today; a query on a bare package root (pkg?raw), read as part of the name, none today. Each toward-red item is loud and is fixed when it lands';

test("a bare import names a package package.json declares, a type-only import may name its @types twin instead, and a relative, absolute, node:, built-in or scheme source names none (Issue #826)", async () => {
  const messages = await plantMessages(
    PLANT.map(([line]) => line),
    "scripts/lint/package-imports.ts",
  );
  assert.ok(
    REPORTED.length > 0 && REPORTED.length < PLANT.length,
    "the plant holds no line to refuse or none to pass, so this test cannot tell the rule from its negation",
  );
  assert.deepEqual(
    messages.filter((m) => m.ruleId === RULE).map((m) => `${m.line} ${/^(\S+) is imported here/.exec(m.message)?.[1]}`),
    REPORTED,
    BLIND_SPOTS,
  );
});

test("the rule resolves at error on every TypeScript root the lint reads, at any depth and in a room not yet written, and on no sheet (Issue #826)", async () => {
  await assertRuleReach(RULE);
});

const INSTALLED_RULE = "vellum/src-package-installed";
const RUNS_IN_SRC: Plant = [
  ['import { encode } from "jpeg-js";', true],
  ['export { decode } from "jpeg-js";', true],
  ['export const loadJudge = () => import("jpeg-js");', true],
  ['import { type RawImageData } from "jpeg-js";', true],
  ['import ts from "typescript";', true],
  ['import pad from "left-pad";', true],
  ['import type { RawImageData } from "jpeg-js";', false],
  ['export type Judge = typeof import("jpeg-js");', false],
  ['import type { ZoomTransform } from "d3-zoom";', false],
  ['import { gsap } from "gsap";', false],
  ['import { zoomIdentity } from "d3-zoom";', false],
  ['import { readFileSync } from "node:fs";', false],
  ['import type { Painting } from "./paint.ts";', false],
];
const INSTALLED_BLIND_SPOTS =
  'BLIND SPOTS, declared, erring toward passing: a source computed at run time; require, createRequire and import.meta.resolve("pkg"), which no file under src/ uses as a loader (scan, 2026-12-27), and import x = require(...), which the type checker refuses here (TS1294 under erasableSyntaxOnly); a subpath import (#name), which package.json\'s own imports field would map and it has none; a bare Node built-in name (punycode, events, buffer, util, url) written in a file Vite bundles for the browser under src/site/, which Vite resolves to an installed package of that name where one is hoisted (punycode) while the rule reads it as the built-in, none under src/ (scan, 2026-12-27); a file the lint does not read, the .astro pages and their inline scripts, none of which names a package (scan, 2026-12-27); a path into node_modules written out; and a package reached through a module outside src/, which vellum/src-no-tooling-import refuses';

test("a file under src/ runs only a package package.json lists in dependencies, and takes a type alone from any other (Issue #1615)", async () => {
  await assertRefuses(RUNS_IN_SRC, "src/render/paint/jpeg.ts", INSTALLED_RULE, INSTALLED_BLIND_SPOTS);
});

test("the rule on what the product runs resolves at error on every script under src/, in a room not yet written too, and on no test or script (Issue #1615)", async () => {
  for (const file of [WITNESSES["src/**/*.ts"]!, "src/render/paint/jpeg.ts", "src/site/zz-new-room/part.ts"])
    assert.deepEqual(await resolvedRule(file, INSTALLED_RULE), [2], file);
  for (const file of [WITNESSES["test/**/*.ts"]!, WITNESSES["scripts/**/*.ts"]!])
    assert.equal(await resolvedRule(file, INSTALLED_RULE), undefined, file);
});
