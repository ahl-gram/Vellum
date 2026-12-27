import { defineConfig, includeIgnoreFile } from "eslint/config";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import css from "@eslint/css";
import cssCommentForm from "./scripts/lint/css-comment-form.ts";
import tsCommentForm from "./scripts/lint/ts-comment-form.ts";
import sourceShape from "./scripts/lint/source-shape.ts";
import sourceShapeConsole from "./scripts/lint/source-shape-console.ts";
import errorCast from "./scripts/lint/error-cast.ts";
import emDashString from "./scripts/lint/em-dash-string.ts";
import narrowWidth from "./scripts/lint/narrow-width.ts";
import e2eCdpHelpers from "./scripts/lint/e2e-cdp-helpers.ts";
import e2eSteps from "./scripts/lint/e2e-steps.ts";
import e2eSleep from "./scripts/lint/e2e-sleep.ts";
import e2eRenderJobs from "./scripts/lint/e2e-render-jobs.ts";
import importBounds from "./scripts/lint/import-bounds.ts";
import paintBounds from "./scripts/lint/paint-bounds.ts";
import siteShape from "./scripts/lint/site-shape.ts";
import paramExcuse from "./scripts/lint/param-excuse.ts";
import commentCitation from "./scripts/lint/comment-citation.ts";
import splitArguments, { OLDER_CALLS, SPLIT_FILES } from "./scripts/lint/split-arguments.ts";
import sheetTokens, { SRC_CSS_FILES } from "./scripts/lint/sheet-tokens.ts";
import sheetOwners from "./scripts/lint/sheet-owners.ts";
import sharedBindings, { SHARED_BINDINGS } from "./scripts/lint/shared-bindings.ts";
import packageImports from "./scripts/lint/package-imports.ts";
import wordForWord from "./scripts/lint/word-for-word.ts";
import entryGuard from "./scripts/lint/entry-guard.ts";
import { ACCEPTED_COPIES } from "./scripts/review/copy-hunt/accepted-copies.ts";
import skippableChecks, { SKIPPABLE_TESTS } from "./scripts/lint/skippable-checks.ts";
import sheetMotion, {
  CHART_INSTRUMENTS,
  INLINE_BLOCKS_OUTSIDE_MARKER_LISTS,
  SANCTIONED_LIFTS,
  TIPPING_LINKS,
  TIPS_AWAITING_A_RULING,
} from "./scripts/lint/sheet-motion.ts";
import sheetInk, { FADED_SIGNS } from "./scripts/lint/sheet-ink.ts";

const vellum = { meta: cssCommentForm.meta, rules: { ...cssCommentForm.rules, ...tsCommentForm.rules, ...sourceShape.rules, ...sourceShapeConsole.rules, ...errorCast.rules, ...emDashString.rules, ...narrowWidth.rules, ...e2eCdpHelpers.rules, ...importBounds.rules, ...siteShape.rules, ...paramExcuse.rules, ...commentCitation.rules, ...splitArguments.rules, ...e2eSteps.rules, ...e2eSleep.rules, ...e2eRenderJobs.rules, ...sheetTokens.rules, ...sheetOwners.rules, ...sheetMotion.rules, ...sheetInk.rules, ...sharedBindings.rules, ...packageImports.rules, ...skippableChecks.rules, ...wordForWord.rules, ...entryGuard.rules, ...paintBounds.rules } };
const TS_ROOTS = ["e2e/**/*.ts", "scripts/**/*.ts", "src/**/*.ts", "test/**/*.ts", "test-support/**/*.ts"];
const PAGE_ELEMENT_PARAMETERS = ["drawerEls", "ghostEl", "innerEl", "legendEl", "logEls", "mapEl", "noteEl", "pillEl", "roomEls", "sheetEl", "slipEl", "statusEl", "targetEl", "viewportEl"];
const site = (...paths: string[]): string[][] => paths.map((path) => ["src/**/*.ts", path]);
const HOME_PURE = ["drift.ts", "station-flight.ts", "stations.ts", "camera.ts", "ceremony.ts", "coords.ts", "valve.ts"];
const PURE_MESSAGE = "a pure module of home reads no document, no window and no global object they hang from: app.ts owns the page, and these run under node --test (Issue #458)";

export default defineConfig(
  includeIgnoreFile(fileURLToPath(new URL(".gitignore", import.meta.url)), "the .gitignore: build output, generated trees and scratch"),
  {
    name: "Issue #653 ruling D: no JavaScript source anywhere",
    files: ["**/*.cjs", "**/*.js", "**/*.jsx", "**/*.mjs"],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    linterOptions: { noInlineConfig: true },
    rules: {
      "no-restricted-syntax": ["error", { selector: "Program", message: "JavaScript is not written here: the house is TypeScript (CLAUDE.md, One language, one pipeline), and design/ is the one archive whose round tools keep their JavaScript (Issue #653 ruling D)." }],
    },
  },
  {
    name: "Issue #653 ruling D: design/ archives its round tools as they ran",
    files: ["design/**/*.cjs", "design/**/*.js", "design/**/*.jsx", "design/**/*.mjs"],
    linterOptions: { noInlineConfig: false, reportUnusedDisableDirectives: "off" },
    rules: { "no-restricted-syntax": "off" },
  },
  {
    files: TS_ROOTS,
    extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: {
      "max-depth": ["error", 4],
      "max-lines": ["error", { max: 400, skipBlankLines: true, skipComments: true }],
      "no-empty": ["error", { allowEmptyCatch: true }],
      "no-param-reassign": ["error", { props: true, ignorePropertyModificationsFor: PAGE_ELEMENT_PARAMETERS }],
      "@typescript-eslint/no-floating-promises": [
        "error",
        { allowForKnownSafeCalls: [{ from: "package", package: "node:test", name: ["test", "suite"] }] },
      ],
      "@typescript-eslint/no-unnecessary-condition": "error",
      "@typescript-eslint/prefer-readonly": "error",
      "@typescript-eslint/switch-exhaustiveness-check": "error",
    },
  },
  {
    name: "Issue #779: the strict rules adopted one at a time",
    files: TS_ROOTS,
    rules: {
      "@typescript-eslint/no-deprecated": "error",
      "@typescript-eslint/return-await": ["error", "error-handling-correctness-only"],
      "@typescript-eslint/no-non-null-asserted-nullish-coalescing": "error",
      "@typescript-eslint/related-getter-setter-pairs": "error",
      "@typescript-eslint/unified-signatures": "error",
      "@typescript-eslint/no-useless-constructor": "error",
      "@typescript-eslint/no-extraneous-class": "error",
      "@typescript-eslint/prefer-return-this-type": "error",
      "@typescript-eslint/prefer-reduce-type-parameter": "error",
      "@typescript-eslint/no-invalid-void-type": "error",
      "@typescript-eslint/no-generated-empty-object-type": "error",
      "@typescript-eslint/restrict-template-expressions": ["error", { allowAny: false, allowBoolean: true, allowNever: false, allowNullish: true, allowNumber: true, allowRegExp: true }],
      "@typescript-eslint/no-misused-spread": "error",
      "@typescript-eslint/no-unnecessary-template-expression": "error",
      "@typescript-eslint/no-unnecessary-type-arguments": "error",
      "@typescript-eslint/restrict-plus-operands": ["error", { allowAny: false, allowBoolean: false, allowNullish: true, allowNumberAndString: true, allowRegExp: false }],
      "@typescript-eslint/use-unknown-in-catch-callback-variable": "error",
      "@typescript-eslint/no-confusing-void-expression": ["error", { ignoreArrowShorthand: true, ignoreVoidOperator: false, ignoreVoidReturningFunctions: false }],
      "@typescript-eslint/no-useless-default-assignment": "error",
      "@typescript-eslint/no-import-type-side-effects": "error",
    },
  },
  {
    name: "the house's rules on every stylesheet",
    files: ["src/styles/**/*.css"],
    plugins: { css, vellum },
    language: "css/css",
    languageOptions: { tolerant: true },
    rules: {
      "vellum/css-comment-issue-form": "error",
      "vellum/css-comment-one-line": "error",
      "vellum/css-comment-no-js-module": "error",
      "vellum/css-no-narrow-width": "error",
      "vellum/css-comment-citation-resolves": "error",
      "vellum/css-token-by-name": "error",
      "vellum/css-shadow-by-token": "error",
      "vellum/css-var-declared": "error",
      "vellum/css-no-faded-word": ["error", { signs: FADED_SIGNS }],
      "vellum/css-house-owns-intro": "error",
      "vellum/css-house-owns-controls": "error",
      "vellum/css-kit-not-redressed": "error",
      "vellum/css-kit-owns-contents-row": "error",
      "vellum/css-kit-owns-select-dress": "error",
      "vellum/css-engine-dress-one-home": "error",
      "vellum/css-engine-no-host-id": "error",
      "vellum/css-every-button-yields": "error",
      "vellum/css-lift-by-token": ["error", { sanctioned: SANCTIONED_LIFTS }],
      "vellum/css-tip-goes-somewhere": [
        "error",
        { links: TIPPING_LINKS, instruments: CHART_INSTRUMENTS, awaiting: TIPS_AWAITING_A_RULING },
      ],
      "vellum/css-inline-block-bullet": ["error", { outside: INLINE_BLOCKS_OUTSIDE_MARKER_LISTS }],
    },
  },
  {
    name: "the house's rules on every TypeScript root",
    files: TS_ROOTS,
    plugins: { vellum },
    rules: {
      "vellum/ts-comment-no-js-module": "error",
      "vellum/ts-comment-issue-form": "error",
      "vellum/template-silent-escape": "error",
      "vellum/test-no-test-import": "error",
      "vellum/no-error-cast": "error",
      "vellum/ts-comment-citation-resolves": "error",
      "vellum/param-excuse-holds-element": ["error", { names: PAGE_ELEMENT_PARAMETERS }],
      "vellum/package-import-declared": "error",
      "vellum/no-word-for-word-copy": ["error", { root: import.meta.dirname, roots: TS_ROOTS.map((glob) => glob.slice(0, glob.indexOf("/"))), accepted: ACCEPTED_COPIES }],
      "vellum/no-argv-entry-path": "error",
      "vellum/no-process-exit": "error",
    },
  },
  {
    name: "Issue #981: no em-dash is written in a string in shipped code",
    files: ["src/**/*.ts", "scripts/**/*.ts", "e2e/**/*.ts"],
    plugins: { vellum },
    rules: { "vellum/no-em-dash-in-string": ["error", { allow: { "e2e/harness.ts": 1 } }] },
  },
  {
    name: "Issue #675: the living-chart engine takes its elements from the host",
    files: [["src/**/*.ts", "src/site/shared/living-chart/**"]],
    plugins: { vellum },
    rules: { "vellum/engine-no-id-lookup": "error" },
  },
  {
    name: "the house's rules on every site script",
    files: [["src/**/*.ts", "src/site/**"]],
    plugins: { vellum },
    rules: {
      "vellum/worker-spawn-static": "error",
      "vellum/contents-row-builder-only": "error",
      "vellum/prospect-item-through-builder": "error",
      "vellum/shared-binding-imported": ["error", { required: SHARED_BINDINGS }],
    },
  },
  {
    name: "the house's rules on world generation",
    files: site("src/world/**", "src/society/**", "src/hydrology/**", "src/core/**", "src/terrain/**", "src/climate/**", "src/noise/**"),
    plugins: { vellum },
    rules: { "vellum/world-no-philology": "error" },
  },
  {
    name: "Issue #124: the philologist's glass",
    files: site("src/society/philology.ts"),
    plugins: { vellum },
    rules: { "vellum/philology-no-entropy": "error" },
  },
  {
    name: "the house's rules on the founding modules",
    files: site("src/world/founding/**"),
    plugins: { vellum },
    rules: { "vellum/founding-locale-clock-free": "error" },
  },
  {
    name: "the house's rules on home's modules",
    files: site("src/site/home/**"),
    plugins: { vellum },
    rules: { "vellum/home-client-no-engine": "error" },
  },
  {
    name: "Issue #458: home's pure modules",
    files: site(...HOME_PURE.map((file) => `src/site/home/${file}`)),
    rules: {
      "no-restricted-globals": [
        "error",
        ...["document", "window", "globalThis", "self"].map((name) => ({ name, message: PURE_MESSAGE })),
      ],
      "no-restricted-properties": [
        "error",
        ...["document", "window"].map((property) => ({ property, message: PURE_MESSAGE })),
      ],
    },
  },
  {
    name: "the house's rules on the Hunt's modules",
    files: site("src/site/seed-of-the-day/**"),
    plugins: { vellum },
    rules: { "vellum/hunt-fixed-world": "error" },
  },
  {
    name: "the house's rules on the chart rooms' modules",
    files: site("src/site/reading-room/**", "src/site/shared/reading-frame/**", "src/site/print-room/**", "src/site/prospect/**", "src/site/ribbon/**", "src/site/writing-room/**"),
    plugins: { vellum },
    rules: { "vellum/room-no-scroll": "error" },
  },
  {
    name: "Issue #311: the prospect stage",
    files: site("src/site/reading-room/prospect-stage.ts"),
    plugins: { vellum },
    rules: { "vellum/stage-no-status": "error" },
  },
  {
    name: "Issue #709: the modules that build CSS write no token's colour raw",
    files: site(...SRC_CSS_FILES),
    plugins: { vellum },
    rules: { "vellum/css-builder-token-by-name": "error" },
  },
  {
    name: "Issue #654: the split builders",
    files: site(...SPLIT_FILES),
    plugins: { vellum },
    rules: { "vellum/split-arguments-by-name": ["error", { excused: OLDER_CALLS }] },
  },
  {
    name: "Issue #728: the reading frame looks nothing up by id and imports nothing from the Explorer",
    files: [["src/**/*.ts", "src/site/shared/reading-frame/**"]],
    plugins: { vellum },
    rules: { "vellum/frame-no-id-lookup": "error", "vellum/frame-no-explorer-import": "error" },
  },
  {
    name: "Issue #728: the Explorer and home bind no zoom press through the kit's document-wide binding",
    files: [["src/**/*.ts", "src/site/explorer/**"], ["src/**/*.ts", "src/site/home/**"]],
    plugins: { vellum },
    rules: { "vellum/explorer-no-glass-keys": "error" },
  },
  {
    name: "Issue #759: the prospect layer and the builder of its pinned fixtures read no clock, no entropy and nothing libm computes",
    files: [["src/**/*.ts", "src/prospect/**"], ["test-support/**/*.ts", "test-support/prospect-fixtures.ts"]],
    plugins: { vellum },
    rules: { "vellum/prospect-libm-clock-free": "error" },
  },
  {
    name: "Issue #1615: the painter reads no clock, no entropy, nothing libm computes and none of the house noise",
    files: site("src/render/paint/**"),
    plugins: { vellum },
    rules: { "vellum/paint-libm-clock-free": "error", "vellum/paint-no-house-noise": "error" },
  },
  {
    name: "the house's rules on every e2e script",
    files: ["e2e/**/*.ts"],
    plugins: { vellum },
    rules: {
      "vellum/e2e-cancellation-roster": "error",
      "vellum/e2e-cdp-through-helper": "error",
      "vellum/e2e-console-read-through-drop": "error",
      "vellum/e2e-render-job-typed": "error",
      "vellum/e2e-sleep-inside-poll": "error",
      "vellum/e2e-throw-inside-step": "error",
    },
  },
  {
    name: "the house's rules on every unit test",
    files: [["test/**/*.ts", "test/**/*.test.ts"]],
    plugins: { vellum },
    rules: { "vellum/test-unskippable-check": ["error", { excused: SKIPPABLE_TESTS }] },
  },
  {
    name: "the house's rules on every script under src/",
    files: ["src/**/*.ts"],
    plugins: { vellum },
    rules: {
      "vellum/no-narrow-width": "error",
      "vellum/src-no-tooling-import": "error",
      "vellum/src-package-installed": "error",
    },
  },
);
