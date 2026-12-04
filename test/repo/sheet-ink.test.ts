import { test } from "node:test";
import assert from "node:assert/strict";
import { FADED_SIGNS } from "../../scripts/lint/sheet-ink.ts";
import { sheetsOnDisk, SRC_CSS_FILES } from "../../scripts/lint/sheet-tokens.ts";
import { STYLES } from "../../scripts/build/served-sources.ts";
import { lintTsRoots } from "../../test-support/lint-roots.ts";
import { WITNESSES } from "../../test-support/lint-witnesses.ts";
import { type Plant, plantMessages, refusedLines, resolvedRule } from "../../test-support/source-shape-reports.ts";

const FADED = "vellum/css-no-faded-word";

const REFUSE = true;
const PASS = false;

type Found = { readonly lines: number[]; readonly stale: string[] };

const found = async (plant: Plant, path: string): Promise<Found> => {
  const mine = (
    await plantMessages(
      plant.map(([line]) => line),
      path,
    )
  ).filter((m) => m.ruleId === FADED);
  return {
    lines: [...new Set(mine.filter((m) => m.messageId !== "stale").map((m) => m.line))],
    stale: mine.filter((m) => m.messageId === "stale").map((m) => m.message.slice(0, m.message.indexOf(" is "))),
  };
};

test("no sheet and no CSS the code builds sets a faded ink as a word's colour: color or -webkit-text-fill-color naming --ink-faded or --ink-surveyor-faded in a var(), with or without a fallback, nested in rgb(from ...) or in another var()'s fallback, in any rule, pseudo-element or media block, while a border, a background, a stroke, a decoration or a custom property may still carry one (Issue #1190)", async () => {
  const plant: Plant = [
    [".a { color: var(--ink-faded); }", REFUSE],
    [".a::before { color: var(--ink-faded); }", REFUSE],
    [".a li::marker { color: var(--ink-faded); }", REFUSE],
    [".a { color: var(--ink-faded, black); }", REFUSE],
    [".a { color: rgb(from var(--ink-faded) r g b / 0.8); }", REFUSE],
    [".a { -webkit-text-fill-color: var(--ink-faded); }", REFUSE],
    [".a { color: var(--ink-surveyor-faded); }", REFUSE],
    ["@media print { .a { color: var(--ink-faded); } }", REFUSE],
    [".a, .b { color: var(--ink-faded); }", REFUSE],
    [".a { color: var(--x, var(--ink-faded)); }", REFUSE],
    [".a { COLOR: var(--ink-faded); }", REFUSE],
    [".a { color: VAR(--ink-faded); }", REFUSE],
    [".a { -WEBKIT-TEXT-FILL-COLOR: var(--ink-faded); }", REFUSE],
    [".a { border: 1px solid var(--ink-faded); }", PASS],
    [".a { background: var(--ink-faded); }", PASS],
    [".a { text-decoration-color: var(--ink-faded); }", PASS],
    [".a { stroke: var(--ink-faded); }", PASS],
    [".a { outline-color: var(--ink-faded); }", PASS],
    [":root { --road: rgb(from var(--ink-faded) r g b / 0.75); }", PASS],
    [".a { color: var(--ink-brown); }", PASS],
    [".a { color: var(--ink-faded-ish); }", PASS],
    ["/* color: var(--ink-faded), named in a comment */", PASS],
  ];
  const refused = refusedLines(plant);
  assert.ok(refused.length > 0 && refused.length < plant.length, "the plant cannot tell the rule from its negation");
  assert.deepEqual(
    (await found(plant, "src/styles/shared/house.css")).lines,
    refused,
    "BLIND SPOTS, declared, each a miss: a faded ink reaching color through a custom property of another name (--x: var(--ink-faded); color: var(--x)); a faded ink written raw, which vellum/css-token-by-name refuses instead; fill on SVG text, left alone because fill paints shapes too; a passing ink made faint by opacity, alpha or color-mix(); a passing ink on a ground it fails; CSS built outside SRC_CSS_FILES (a style a script writes inline, the handbook book's sheet in scripts/book/house.ts). It errs toward refusing: a color that paints no word, a container whose words all take their own ink or a currentColor feeding a border, is refused too, and is rewritten to name the ink on the property that paints",
  );
});

test("a FADED_SIGNS entry lets a faded word stand only in its own file and only where every arm of the rule is listed, and an entry that matches nothing in its file is stale (Issue #1190)", async () => {
  const listed: Plant = [
    [".stamp-body { color: var(--ink-faded); }", PASS],
    [".stamp-head { color: var(--ink-faded); }", REFUSE],
    [".stamp-body, .x { color: var(--ink-faded); }", REFUSE],
  ];
  assert.deepEqual(
    await found(listed, "src/styles/index.css"),
    { lines: [2, 3], stale: [] },
    "a listed rule passes, one unlisted arm reds the rule, and a listed entry the file still sets is not stale",
  );
  assert.deepEqual(
    await found([[".x { color: var(--ink-brown); }", PASS]], "src/styles/index.css"),
    { lines: [], stale: ["index.css :: .stamp-body"] },
    "an entry whose rule no longer sets a faded ink is stale",
  );
  assert.deepEqual(
    await found([[".stamp-body { color: var(--ink-faded); }", REFUSE]], "src/styles/shared/house.css"),
    { lines: [1], stale: [] },
    "an entry for another file sanctions nothing here, and is not this file's to call stale",
  );
});

test("every FADED_SIGNS entry names a sheet under src/styles/ or a module that builds CSS, so none names a file the lint never reads and so never reports stale (Issue #1190)", () => {
  const readable = new Set([...sheetsOnDisk().map((p) => p.slice(`${STYLES}/`.length)), ...SRC_CSS_FILES]);
  const entries = Object.keys(FADED_SIGNS);
  assert.ok(entries.length > 0, "FADED_SIGNS is empty, so this check reads nothing");
  for (const entry of entries) {
    const [file, selector] = entry.split(" :: ");
    assert.ok(selector, `${entry} is not written <file> :: <selector>`);
    assert.ok(
      readable.has(file!),
      `${entry} names ${file}, which is no sheet under src/styles/ and no module that builds CSS`,
    );
  }
});

test("vellum/css-no-faded-word resolves at error with FADED_SIGNS as its option on every sheet, a new room's included, and on no script (Issue #1190)", async () => {
  for (const file of [WITNESSES["src/styles/**/*.css"]!, "src/styles/zz-new-room/index.css"])
    assert.deepEqual(
      await resolvedRule(file, FADED),
      [2, { signs: FADED_SIGNS }],
      `${FADED} does not resolve with FADED_SIGNS on ${file}`,
    );
  for (const root of lintTsRoots())
    assert.equal(
      await resolvedRule(WITNESSES[`${root}/**/*.ts`]!, FADED),
      undefined,
      `${FADED} reaches a ${root} script`,
    );
});
