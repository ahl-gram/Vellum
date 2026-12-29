import { test } from "node:test";
import assert from "node:assert/strict";
import { kitClassesFrom, OWNED_SHEETS } from "../../scripts/lint/sheet-owners.ts";
import { sheetsOnDisk } from "../../scripts/lint/sheet-tokens.ts";
import { STYLES } from "../../scripts/build/served-sources.ts";
import { lintTsRoots } from "../../test-support/lint-roots.ts";
import { WITNESSES } from "../../test-support/lint-witnesses.ts";
import { type Plant, refusedLines, reportedLines, resolvedRule } from "../../test-support/source-shape-reports.ts";

const INTRO = "vellum/css-house-owns-intro";
const CONTROLS = "vellum/css-house-owns-controls";
const KIT = "vellum/css-kit-not-redressed";
const ROW = "vellum/css-kit-owns-contents-row";
const SELECT = "vellum/css-kit-owns-select-dress";
const ENGINE = "vellum/css-engine-dress-one-home";
const HOST_ID = "vellum/css-engine-no-host-id";
const EVERY_BUTTON = "vellum/css-every-button-yields";

const REFUSE = true;
const PASS = false;

const assertRule = async (
  plant: Plant,
  rule: string,
  refusedAt: string,
  passedAt: readonly string[],
): Promise<void> => {
  const refused = plant.flatMap(([, r], i) => (r ? [i + 1] : []));
  assert.ok(
    refused.length > 0 && refused.length < plant.length,
    `${rule}'s plant cannot tell the rule from its negation`,
  );
  assert.deepEqual(await reportedLines(plant, refusedAt, rule), refused, `${rule} at ${refusedAt}`);
  for (const path of passedAt)
    assert.deepEqual(
      await reportedLines(plant, path, rule),
      [],
      `${rule} reports at ${path}, the file that owns the rule`,
    );
};

test("no sheet but src/styles/shared/house.css binds the intro voice: a colour, a face or a style on a rule naming the intro class (Issue #324, Issue #709, Issue #779 part 2d)", async () => {
  const plant: Plant = [
    [".intro { color: var(--ink-faded); }", REFUSE],
    [".hunt-intro.intro { font-style: normal; }", REFUSE],
    [".intro a { font-family: serif; }", REFUSE],
    [".x, .intro { font: italic 1rem serif; }", REFUSE],
    [".intro { text-align: left; }", PASS],
    [".intro { background-color: red; }", PASS],
    [".x:not(.intro) { color: red; }", PASS],
    [".introduction { color: red; }", PASS],
    ["/* .intro { color: red; } */", PASS],
  ];
  await assertRule(plant, INTRO, "src/styles/index.css", ["src/styles/shared/house.css"]);
});

test("no sheet but src/styles/shared/house.css dresses the controls: a background on a list with a select arm and a button arm (Issue #324, Issue #709, Issue #779 part 2d)", async () => {
  const plant: Plant = [
    ["select, button { background: var(--parchment); }", REFUSE],
    [".x select, .x button { background-color: red; }", REFUSE],
    ["button, select:hover { background-image: none; }", REFUSE],
    ["select, button { color: red; }", PASS],
    ["select { background: red; }", PASS],
    [".x select, .y { background: red; }", PASS],
    ["select .button { background: red; }", PASS],
    [".x select button { background: red; }", PASS],
  ];
  await assertRule(plant, CONTROLS, "src/styles/print-room/index.css", ["src/styles/shared/house.css"]);
});

const KIT_PLANT: Plant = [
  [".legend .legend-head { display: block; color: red; }", REFUSE],
  [".slip-head h2 { color: var(--ink-brown); }", REFUSE],
  [".legend-btn .room { color: red; }", REFUSE],
  ...["sheet", "map-viewport", "map", "zoom-in", "zoom-out", "zoom-reset", "zoom-touch"].map(
    (id) => [`#${id} .legend-head { color: red; }`, REFUSE] as const,
  ),
  ...[
    "background-color",
    "background-image",
    "border-top",
    "outline",
    "outline-color",
    "font-weight",
    "letter-spacing",
    "text-decoration",
    "text-transform",
  ].map((property) => [`.slip { ${property}: inherit; }`, REFUSE] as const),
  [".cr-num { color: red; }", REFUSE],
  ["label .legend-head { color: red; }", REFUSE],
  [".legend select .legend-head { color: red; }", REFUSE],
  [".slip { background-position: 0 0; }", PASS],
  ...["select", "input", "option", "optgroup", "textarea", "label"].map(
    (element) => [`.legend-head ${element} { color: red; }`, PASS] as const,
  ),
  [".slip:not(.page-own) { color: red; }", PASS],
  [".legend-head, .slip .cr-num { font-style: italic; }", REFUSE],
  [".zoom-btn { box-shadow: none; }", REFUSE],
  [".folded { opacity: 0.5; }", REFUSE],
  [":is(.slip, .legend) { border: 0; }", REFUSE],
  [".slip { top: 9rem; bottom: 4rem; }", PASS],
  [".legend-head select { color: red; }", PASS],
  [".contents li.on .cr-num { color: red; }", PASS],
  ["#pr-page .cr-num { color: red; }", PASS],
  [".control, .primary, .status, .chrome, .intro { color: red; }", PASS],
  [".strip { color: red; }", PASS],
];

test("no page sheet re-dresses the kit: a colour, border, shadow, face or tracking on an arm of kit classes alone, unless the arm names the page's own id or its subject is the page's own form control (Issue #487, Issue #779 part 2d)", async () => {
  await assertRule(KIT_PLANT, KIT, "src/styles/specimen/index.css", [
    "src/styles/shared/atelier.css",
    "src/styles/shared/house.css",
    "src/styles/shared/motion.css",
    "src/styles/shared/shell.css",
    "src/styles/shared/fonts.css",
    "src/styles/shared/chart-of-the-atelier.css",
    "src/styles/shared/top-line.css",
    "src/styles/shared/atelier-split.css",
  ]);
  assert.deepEqual(
    await reportedLines(KIT_PLANT, "src/styles/home-noscript.css", KIT),
    await reportedLines(KIT_PLANT, "src/styles/specimen/index.css", KIT),
    "home's scripts-off sheet is a page sheet, read as every page sheet is",
  );
});

test("the kit's classes are every class an atelier sheet names, less the house sheets' own and the strip, with the road's room (Issue #487, Issue #779 part 2d)", () => {
  assert.deepEqual(
    [...kitClassesFrom([".a, .b .c:hover { color: red; } .strip {} @media print { .d {} }"], [".b {}"])].sort(),
    ["a", "c", "d", "room"],
  );
  assert.ok(
    !kitClassesFrom([".slip { top: 0; }"], [".slip { color: red; }"]).has("slip"),
    "a class a house sheet names too is not the kit's alone",
  );
});

test("no sheet but src/styles/shared/atelier.css dresses the kit's contents row or the corner's select (Issue #487, Issue #779 part 2d)", async () => {
  const row: Plant = [
    [".cr-num { color: var(--ink-dark); }", REFUSE],
    [".contents .cr-text { margin: 0; }", REFUSE],
    [".x, .cr-num { color: red; }", REFUSE],
    [".cr-text { color: red; }", REFUSE],
    [".contents .cr-num { color: red; }", REFUSE],
    [".contents li.on .cr-num { color: red; }", PASS],
    ['.itinerary .cr-num::after { content: " lg"; }', PASS],
    [".cr-numeral { color: red; }", PASS],
  ];
  for (const sheet of [
    "src/styles/print-room/index.css",
    "src/styles/prospect/index.css",
    "src/styles/ribbon/index.css",
  ])
    await assertRule(row, ROW, sheet, ["src/styles/shared/atelier.css"]);
  const select: Plant = [
    [".folio-controls select.control { appearance: none; }", REFUSE],
    [".folio-controls select.control { -webkit-appearance: none; }", REFUSE],
    [".folio-controls select.control { background-image: none; }", REFUSE],
    [".folio-controls select.control { background: none; }", REFUSE],
    [".folio-controls select.control { width: 7.4rem; }", PASS],
    [".folio-controls select.control option { appearance: none; }", PASS],
    [".folio-controls select.control, .x { appearance: none; }", REFUSE],
    [".folio .folio-controls select.control { appearance: none; }", REFUSE],
    ["body .folio-controls select.control { background-image: none; }", REFUSE],
    [".my-folio-controls select.control { appearance: none; }", PASS],
  ];
  for (const sheet of ["src/styles/print-room/index.css", "src/styles/ribbon/index.css"])
    await assertRule(select, SELECT, sheet, ["src/styles/shared/atelier.css"]);
});

test("the engine's dressing has one home, src/styles/shared/living-chart.css, which names no host's id (Issue #302, Issue #779 part 2d)", async () => {
  const hooks: Plant = [
    [".pc-name { font-weight: 700; }", REFUSE],
    [".place-overlay { inset: 0; }", REFUSE],
    [".place-hit:hover { color: red; }", REFUSE],
    ["#place-card { color: red; }", REFUSE],
    ['.living-chart g[data-ink="ruin"] { fill: red; }', REFUSE],
    [".voyage-wake { stroke: red; }", REFUSE],
    [".ages-range:focus-visible { outline: 0; }", REFUSE],
    ["button:not(.lf-station):not(.place-hit):hover { color: red; }", PASS],
    [".pcx, .voyager, .my-pc-name, .place-hits { color: red; }", PASS],
    ["/* .pc-name and #map, named in a comment */", PASS],
  ];
  await assertRule(hooks, ENGINE, "src/styles/explorer/index.css", ["src/styles/shared/living-chart.css"]);
  const ids: Plant = [
    ["#map .place-overlay { inset: 0; }", REFUSE],
    [".x:not(#map) { color: red; }", REFUSE],
    ["#place-card.flip-h { left: 0; }", PASS],
    [".place-overlay { inset: 0; }", PASS],
    ["/* #map, named in a comment */", PASS],
  ];
  await assertRule(ids, HOST_ID, "src/styles/shared/living-chart.css", ["src/styles/explorer/index.css"]);
});

const BLIND =
  "the rule's blind spots, each a miss and not a false alarm: a paint scoped under an ancestor (.panel button:hover), which reaches only the buttons inside its scope; a paint scoped under the root (body button:hover, html button:hover, :root button:not(.x):hover), which does reach every button but carries a combinator or a root class, so it is read as scoped; a paint written by CSS nesting (button { &:hover { ... } });a paint over every button written without the type (:hover:not(a), [type]:hover); paint other than the ground and the ink (a border, an outline, a shadow) and the lift, which the house hover owns at (0,3,1); a declaration raised by !important or an @layer. A sheet linked before src/styles/shared/house.css that dresses a button with one class ties the wash and loses, which the rule cannot see and the built-pages order test holds instead";

test("a rule that paints the ground or the ink of every button weighs no more than one class, its exclusions held in :where(), so a button a sheet dresses with a class of its own keeps that dress under the hand (Issue #1552)", async () => {
  const plant: Plant = [
    ["button:not(.lf-station):not(.place-hit):hover { background: var(--parchment-bright); }", REFUSE],
    ["button:not(.lf-station, .place-hit):hover { background-color: red; }", REFUSE],
    ["button:where(:not(.lf-station):not(.place-hit)):hover { background: red; }", REFUSE],
    ["button:hover { color: red; }", REFUSE],
    ['button[type="button"]:active { background-image: none; }', REFUSE],
    [":is(button:not(.x)):focus-visible { background: red; }", REFUSE],
    ["a.control:hover, button:not(.x):hover { color: red; }", REFUSE],
    ["@media (hover: hover) { button:not(.x):hover { background: red; } }", REFUSE],
    [":where(button:not(.lf-station):not(.place-hit)):hover { background: var(--parchment-bright); }", PASS],
    ["button { background: var(--control-cream); }", PASS],
    ["button:not(.lf-station):not(.place-hit):hover { transform: translateY(var(--raise)); }", PASS],
    ["button.primary:hover { background: var(--ink-press); }", PASS],
    [".lf-legend-btn:hover { background: var(--ink-dark); }", PASS],
    ["#pp-view button:hover { background: red; }", PASS],
    ["nav button:hover { background: red; }", PASS],
    [":where(button.x):hover { background: red; }", PASS],
    ["/* button:not(.x):hover { background: red; } */", PASS],
    ["button:not(.x) { background: red; }", REFUSE],
    ["button:is(:hover, :focus-visible) { color: red; }", REFUSE],
    ['button[type="button"] { background: red; }', REFUSE],
    ["button:where(:hover) { background: red; }", PASS],
    ["button#x:hover { background: red; }", PASS],
    ["button:not(a) { background: red; }", PASS],
    ["button:is(a, span) { color: red; }", PASS],
  ];
  assert.ok(
    refusedLines(plant).length > 0 && refusedLines(plant).length < plant.length,
    "the plant cannot tell the rule from its negation",
  );
  assert.deepEqual(await reportedLines(plant, "src/styles/shared/house.css", EVERY_BUTTON), refusedLines(plant), BLIND);
  assert.deepEqual(
    await reportedLines(plant, "src/styles/index.css", EVERY_BUTTON),
    refusedLines(plant),
    "a page's own sheet is held as the house sheet is",
  );
});

test("every sheet the owner rules key on or read is a sheet under src/styles/, so a moved sheet cannot switch a rule off or empty the kit in silence (Issue #768)", () => {
  const onDisk = new Set(sheetsOnDisk());
  const owned = Object.entries(OWNED_SHEETS);
  assert.ok(owned.length > 0, "OWNED_SHEETS names no sheet, so this check reads nothing");
  for (const [role, key] of owned)
    assert.ok(onDisk.has(`${STYLES}/${key}`), `OWNED_SHEETS.${role} is ${key}, which is no sheet under src/styles/`);
});

test("the eight owner rules resolve at error on every sheet and on no script (Issue #779 part 2d, Issue #1552)", async () => {
  for (const rule of [INTRO, CONTROLS, KIT, ROW, SELECT, ENGINE, HOST_ID, EVERY_BUTTON]) {
    for (const file of [WITNESSES["src/styles/**/*.css"]!, "src/styles/zz-new-room/index.css"])
      assert.deepEqual(await resolvedRule(file, rule), [2], `${rule} does not resolve at error on ${file}`);
    for (const root of lintTsRoots())
      assert.equal(
        await resolvedRule(WITNESSES[`${root}/**/*.ts`]!, rule),
        undefined,
        `${rule} reaches a ${root} script`,
      );
  }
});
