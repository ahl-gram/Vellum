import test from "node:test";
import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import { LADDERS } from "../../src/site/shared/primer/ladders.ts";
import {
  handStepFor,
  type HandStep,
  sealWhen,
  stepAddress,
  stepIdOf,
  useWatches,
  withoutStep,
} from "../../src/site/shared/primer/hand-steps.ts";
import { refusalLine } from "../../src/site/explorer/chart-drawer.ts";
import { buildNote, markDone } from "../../src/site/shared/primer/hand-note.ts";
import { headOf, onward } from "../../src/site/shared/primer/hand-words.ts";
import { EAR_OPEN } from "../../src/site/shared/primer/explorer-sheet.ts";
import { wordsHold } from "../../src/site/shared/primer/judge.ts";
import { parseTable } from "../../src/site/shared/table-address.ts";
import { SLIDER_STEPS, STEPS, stepOf } from "../../test-support/hand-steps.ts";

const DESK = { touch: false, motion: true };

test("PK1 stepIdOf reads the step key from a search string and refuses one the store could not hold", () => {
  assert.equal(stepIdOf("?step=explorer-islands"), "explorer-islands");
  assert.equal(stepIdOf("?seed=1&step=a-b"), "a-b");
  for (const search of ["", "?step=", "?step=Bad_Id", "?step=a%20b"]) assert.equal(stepIdOf(search), null, search);
});

test("PK2 handStepFor finds the step addressed to this room, and refuses an id no ladder has and one addressed to another room", () => {
  assert.equal(handStepFor(STEPS, "explorer-islands", "/explorer/")?.id, "explorer-islands");
  assert.equal(handStepFor(STEPS, "prospect-enter", "/explorer/")?.id, "prospect-enter");
  assert.equal(handStepFor(STEPS, "no-such-step", "/explorer/"), null);
  assert.equal(handStepFor(STEPS, "prospect-year", "/explorer/"), null);
});

test("PK3 stepAddress writes the root-absolute Try it address, the key before the hash", () => {
  assert.equal(
    stepAddress("explorer-islands", "/explorer/#seed=42&type=archipelago"),
    "/explorer/?step=explorer-islands#seed=42&type=archipelago",
  );
  assert.equal(stepAddress("a", "/x/?k=1#h"), "/x/?k=1&step=a#h");
  assert.equal(stepAddress("a", "/x/"), "/x/?step=a");
  assert.throws(() => stepAddress("a", "x/"), /a's address is not root-absolute: x\//);
});

test("PK4 withoutStep drops the key alone and keeps every other key and the hash", () => {
  assert.equal(withoutStep("/explorer/", "?step=a", "#seed=42"), "/explorer/#seed=42");
  assert.equal(withoutStep("/x/", "?a=1&step=b&c=2", "#h"), "/x/?a=1&c=2#h");
  assert.equal(withoutStep("/x/", "", ""), "/x/");
  assert.equal(
    withoutStep("/x/", "?stepper=1&step=a&steps=2", ""),
    "/x/?stepper=1&steps=2",
    "a key that only starts with step stays",
  );
});

test("PK5 handSteps places every step once in ladder order, with its lesson, its place, its lesson's steps and the next step, and survives JSON unchanged", () => {
  const ids = LADDERS.flatMap((l) => l.lessons.flatMap((lesson) => lesson.steps.map((s) => s.id)));
  assert.deepEqual(
    STEPS.map((s) => s.id),
    ids,
  );
  const islands = stepOf("explorer-islands");
  assert.equal(islands.lesson, "The Land");
  assert.equal(islands.n, 2);
  assert.equal(islands.of, 6);
  assert.equal(islands.siblings.length, 6);
  assert.equal(islands.siblings[1], "explorer-islands");
  assert.deepEqual(islands.next, {
    id: "explorer-sizes",
    at: "/explorer/#seed=42&type=archipelago&islands=20",
    word: "sizes",
  });
  assert.deepEqual(stepOf("explorer-held").next, {
    id: "explorer-sea-level",
    at: stepOf("explorer-sea-level").at,
    word: "sea level",
  });
  const explorer = LADDERS[0]!.lessons.flatMap((l) => l.steps);
  assert.equal(stepOf(explorer.at(-1)!.id).next, null);
  assert.deepEqual(JSON.parse(JSON.stringify(STEPS)), STEPS);
});

test("PK6 sealWhen: a device step that cannot apply never, a step with nothing to see on arrival, a play step, a commission with no outcome and a step with an act and no outcome on use, a road step at its road's press, any other step on its outcome", () => {
  const hand = stepOf("explorer-in-hand");
  assert.equal(sealWhen(hand, { touch: false, motion: true }), "never");
  assert.equal(sealWhen(hand, { touch: true, motion: true }), "arrival");
  const pace = stepOf("reading-room-pace");
  assert.equal(sealWhen(pace, { touch: true, motion: false }), "never", "a motion step with motion off");
  assert.equal(
    sealWhen(pace, { touch: false, motion: true }),
    "use",
    "a motion step with motion on is judged by its acts",
  );
  assert.equal(
    sealWhen(hand, { touch: true, motion: false }),
    "arrival",
    "a touch step on a touch device with motion off",
  );
  assert.equal(sealWhen(stepOf("explorer-to-print"), DESK), "road");
  for (const id of ["explorer-dice", "explorer-enter", "explorer-theme", "writing-room-commission"])
    assert.equal(sealWhen(stepOf(id), DESK), "use", id);
  for (const id of SLIDER_STEPS) assert.equal(sealWhen(stepOf(id), DESK), "use", id);
  for (const id of ["explorer-draw", "explorer-archipelago"]) assert.equal(sealWhen(stepOf(id), DESK), "outcome", id);
});

test("PK32 every step the room seals by its outcome names in its sentence each value its acts set, choose or pick, so a reader who does what it says can seal it (Issue #1258)", () => {
  const wordsOf = (t: string): string =>
    ` ${t
      .split(/[^\p{L}\p{N}]+/u)
      .filter((w) => w !== "")
      .join(" ")} `;
  const swept = STEPS.filter((s) => sealWhen(s, DESK) === "outcome");
  // Issue #1258 ruling 7: the commission's island count is asked for and not checked, so its sentence says "about forty" and its set is the one value this sweep does not read.
  const ASKED_NOT_CHECKED = new Set(["explorer-commission #islands"]);
  const valuesOf = (s: HandStep): string[] =>
    s.do.flatMap((a) =>
      ASKED_NOT_CHECKED.has(`${s.id} ${a.css}`)
        ? []
        : a.kind === "set"
          ? [a.value]
          : a.kind === "choose"
            ? [a.option]
            : a.kind === "pick"
              ? [a.text]
              : [],
    );
  for (const id of ["explorer-draw", "explorer-climate", "explorer-shape", "explorer-commission"])
    assert.ok(
      swept.some((s) => s.id === id && valuesOf(s).length > 0),
      `the sweep reads ${id}, which sets, chooses or picks a value`,
    );
  assert.deepEqual(
    valuesOf(stepOf("explorer-commission")),
    ["nautical", "polar", "archipelago"],
    "only the island count is skipped",
  );
  const unnamed = swept.flatMap((s) =>
    valuesOf(s).flatMap((v) => (wordsOf(s.act).includes(wordsOf(v)) ? [] : [`${s.id} asks for ${v}`])),
  );
  assert.deepEqual(unnamed, []);
});

test("PK7 useWatches maps each act to the event a reader's use sends", () => {
  assert.deepEqual(useWatches(stepOf("explorer-dice")), [{ event: "click", css: "#random" }]);
  assert.deepEqual(useWatches(stepOf("explorer-theme")), [{ event: "change", css: "#theme" }]);
  assert.deepEqual(useWatches(stepOf("explorer-enter")), [{ event: "keydown", css: "#seed", key: "Enter" }]);
  assert.deepEqual(useWatches(stepOf("explorer-look-about")), [
    { event: "click", css: "#zoom-in" },
    { event: "keydown", css: "#map-viewport", key: "ArrowLeft" },
    { event: "keydown", css: "#map-viewport", key: "ArrowRight" },
    { event: "keydown", css: "#map-viewport", key: "ArrowUp" },
    { event: "keydown", css: "#map-viewport", key: "ArrowDown" },
  ]);
  const dice = stepOf("explorer-dice");
  assert.deepEqual(
    useWatches({
      ...dice,
      do: [
        { kind: "set", css: "#a", value: "1" },
        { kind: "key", css: "#b", key: "Enter" },
      ],
    }),
    [
      { event: "change", css: "#a" },
      { event: "keydown", css: "#b", key: "Enter" },
    ],
  );
  assert.deepEqual(
    useWatches({
      ...dice,
      do: [
        { kind: "click", css: "#a" },
        { kind: "key", css: "#a", key: "Enter" },
      ],
    }),
    [
      { event: "click", css: "#a" },
      { event: "keydown", css: "#a", key: "Enter" },
    ],
  );
  assert.deepEqual(useWatches(stepOf("explorer-survey")), [{ event: "click", css: "#ages" }]);
  assert.deepEqual(useWatches(stepOf("writing-room-commission")), [{ event: "change", css: "#wr-line" }]);
});

test("PK20 the Reading Room's steps are used as M3 rules: Play at its press, the pace at 2× or 4×, the ages at a change of its bar, and the read step at the dice, Enter in the seed box or Read; the Journal on arrival, and the road at its press (Issue #1253 pull request 3; Issue #1258 ruling 1)", () => {
  for (const id of ["reading-room-play", "reading-room-pace", "reading-room-ages", "reading-room-read"])
    assert.equal(sealWhen(stepOf(id), DESK), "use", id);
  assert.equal(sealWhen(stepOf("reading-room-journal"), DESK), "arrival", "reading-room-journal");
  assert.equal(sealWhen(stepOf("reading-room-road"), DESK), "road", "reading-room-road");
  assert.deepEqual(useWatches(stepOf("reading-room-play")), [{ event: "click", css: ".rf-play" }]);
  assert.deepEqual(useWatches(stepOf("reading-room-pace")), [
    { event: "click", css: '.rf-pace [data-pace="2"]' },
    { event: "click", css: '.rf-pace [data-pace="4"]' },
  ]);
  assert.deepEqual(useWatches(stepOf("reading-room-ages")), [{ event: "change", css: ".rf-range" }]);
  assert.deepEqual(useWatches(stepOf("reading-room-read")), [
    { event: "click", css: ".rr-dice" },
    { event: "keydown", css: ".rr-colophon input", key: "Enter" },
    { event: "click", css: ".rr-read" },
  ]);
});

test("PK21 the Print Room's presses are used as ruling E1 has it: the thumbnail step at a thumbnail, the keep step at Print or Download, the impression at Desk and the road at Ribbon; the proof, the style and the binding on their outcome, and the road back at its press (Issue #1253 pull request 4; Issue #1258 ruling 1)", () => {
  for (const id of ["print-room-turn", "print-room-keep", "print-room-impression", "print-room-road"])
    assert.equal(sealWhen(stepOf(id), DESK), "use", id);
  for (const id of ["print-room-pull", "print-room-style", "print-room-bind"])
    assert.equal(sealWhen(stepOf(id), DESK), "outcome", id);
  assert.equal(sealWhen(stepOf("print-room-back"), DESK), "road", "print-room-back");
  assert.deepEqual(useWatches(stepOf("print-room-turn")), [{ event: "click", css: "#pr-contents .thumb" }]);
  assert.deepEqual(useWatches(stepOf("print-room-keep")), [
    { event: "click", css: "#pr-print" },
    { event: "click", css: "#pr-download" },
  ]);
  assert.deepEqual(useWatches(stepOf("print-room-impression")), [{ event: "click", css: '[data-poster="desk"]' }]);
  assert.deepEqual(useWatches(stepOf("print-room-road")), [{ event: "click", css: '[data-poster="ribbon"]' }]);
});

test("PK23 the Prospect's steps are used as rulings E1 and P1 A have them: the lay step at its press whatever the table holds; the year step on its outcome; the engraver's note on arrival, and the road at its press (Issue #1253 pull request 5; Issue #1258 ruling 1)", () => {
  assert.equal(sealWhen(stepOf("prospect-lay"), DESK), "use", "prospect-lay");
  assert.equal(sealWhen(stepOf("prospect-year"), DESK), "outcome", "prospect-year");
  assert.equal(sealWhen(stepOf("prospect-note"), DESK), "arrival", "prospect-note");
  assert.equal(sealWhen(stepOf("prospect-road"), DESK), "road", "prospect-road");
  assert.deepEqual(useWatches(stepOf("prospect-lay")), [{ event: "click", css: "#pp-lay" }]);
});

test("PK24 the Ribbon's steps are used as rulings E1 and P1 A have them: bound for at a change of its list, whichever town, and the row step at a row's press; Turn about on its outcome; the pill and the road's end at their press (Issue #1253 pull request 6; Issue #1258 ruling 1)", () => {
  for (const id of ["ribbon-bound-for", "ribbon-lean"]) assert.equal(sealWhen(stepOf(id), DESK), "use", id);
  assert.equal(sealWhen(stepOf("ribbon-turn-about"), DESK), "outcome", "ribbon-turn-about");
  for (const id of ["ribbon-pill", "ribbon-end"]) assert.equal(sealWhen(stepOf(id), DESK), "road", id);
  assert.deepEqual(useWatches(stepOf("ribbon-bound-for")), [{ event: "change", css: "#rb-to" }]);
  assert.deepEqual(useWatches(stepOf("ribbon-lean")), [{ event: "click", css: "#rb-itinerary .lean" }]);
});

test("PK25 Today's steps are used as rulings E1 and P1 A, and pull request 7's Q1 and Q2, have them: the sounding at a click on the chart whatever it answers, and Share at its press; the survey notes and Draft dispatch on arrival, and the road at its press (Issue #1253 pull request 7; Issue #1258 ruling 1)", () => {
  for (const id of ["seed-of-the-day-sound", "seed-of-the-day-share"])
    assert.equal(sealWhen(stepOf(id), DESK), "use", id);
  for (const id of ["seed-of-the-day-notes", "seed-of-the-day-dispatch"])
    assert.equal(sealWhen(stepOf(id), DESK), "arrival", id);
  assert.equal(sealWhen(stepOf("seed-of-the-day-to-explorer"), DESK), "road", "seed-of-the-day-to-explorer");
  assert.deepEqual(useWatches(stepOf("seed-of-the-day-sound")), [{ event: "click", css: "#map svg" }]);
  assert.deepEqual(useWatches(stepOf("seed-of-the-day-share")), [{ event: "click", css: "#share" }]);
});

test("PK26 the Gallery's read step, one with nothing to see, is sealed on arrival as ruling N2 has it, and its open step, a road to another room, at the press of a plate (Issue #1253 pull request 8; Issue #1258 ruling 1)", () => {
  assert.equal(sealWhen(stepOf("gallery-look"), DESK), "arrival", "gallery-look");
  assert.equal(sealWhen(stepOf("gallery-open"), DESK), "road", "gallery-open");
});

test("PK27 the Portfolio's steps are used as rulings E1 and P1 A, and pull request 9's Q1 and Q2, have them: the turned-up corner, Bring up The Next Sheet and Download The Engraving at their press; the bare table and the address to copy on arrival, and the road to the Portfolio at its press (Issue #1253 pull request 9; Issue #1258 ruling 1)", () => {
  for (const id of ["explorer-portfolio-turn-down", "explorer-portfolio-next", "explorer-portfolio-download"])
    assert.equal(sealWhen(stepOf(id), DESK), "use", id);
  for (const id of ["explorer-portfolio-bare", "explorer-portfolio-keep"])
    assert.equal(sealWhen(stepOf(id), DESK), "arrival", id);
  assert.equal(sealWhen(stepOf("explorer-portfolio-take"), DESK), "road", "explorer-portfolio-take");
  assert.deepEqual(useWatches(stepOf("explorer-portfolio-turn-down")), [
    { event: "click", css: "#map .region-inset .dog-ear" },
  ]);
  assert.deepEqual(useWatches(stepOf("explorer-portfolio-next")), [{ event: "click", css: "#pf-next" }]);
  assert.deepEqual(useWatches(stepOf("explorer-portfolio-download")), [{ event: "click", css: "#pf-download" }]);
});

test("PK28 the Explorer's Lay the prospect on the table is used at its press, as ruling E1 has it (Issue #1253 pull request 9)", () => {
  const lay = stepOf("explorer-lay-prospect");
  assert.equal(sealWhen(lay, DESK), "use");
  assert.deepEqual(useWatches(lay), [{ event: "click", css: "#place-card .pc-lay" }]);
});

test("PK29 the Portfolio's first step opens an empty table, so a device holding sheets still shows the plate (Issue #1253 pull request 9)", () => {
  const at = stepOf("explorer-portfolio-bare").at;
  assert.deepEqual(parseTable(at.slice(at.indexOf("#"))), []);
});

test("PK30 the Explorer's turned-up corner is used at its press, whatever the Chart Table holds, as ruling E1 has it (Issue #1425)", () => {
  const ear = stepOf("explorer-dog-ear");
  assert.equal(sealWhen(ear, DESK), "use");
  assert.deepEqual(useWatches(ear), [{ event: "click", css: "#map .region-inset .dog-ear" }]);
});

// Blind spot: ids and classes in the pages are not exported as selectors, so these names are listed once; a new control that reports the table's state under another name, or the corner read through a selector with no "dog-ear" in it (by role or by position), passes. Direction: it passes while the step reads a word the reader's table sets.
const TABLE_STATE_NAMES = /chart-drawer|pp-lay|pc-lay/;

test("PK34 a step sealed by its outcome at an address that carries no table reads done whatever the reader's own table holds: it reads no word that reports the table's state, through any spelling of its selector, and its read of the turned-up corner, through any spelling, holds for every name the corner carries (Issue #1452)", () => {
  const every = { touch: true, motion: true };
  const hashOf = (at: string): string => (at.includes("#") ? at.slice(at.indexOf("#")) : "");
  const free = STEPS.filter((s) => sealWhen(s, every) === "outcome" && parseTable(hashOf(s.at)) === null);
  assert.ok(
    free.some((s) => s.id === "explorer-anew"),
    "the anew step is among the steps read",
  );
  const names = [EAR_OPEN, refusalLine("already"), refusalLine("full")];
  for (const s of free)
    for (const w of s.then ?? []) {
      assert.ok(!TABLE_STATE_NAMES.test(w.css), `${s.id} reads ${w.css}, whose words report the reader's table`);
      if (/dog-ear/.test(w.css))
        for (const name of names)
          assert.ok(wordsHold(name, w), `${s.id} does not read done on the corner named "${name}"`);
    }
});

test("PK33 every commission's Try it opens a plain chart: its address carries no key but the seed (Issue #1258 ruling 7)", () => {
  const commissions = STEPS.filter((s) => s.kind === "commission");
  assert.ok(
    commissions.some((s) => s.id === "explorer-commission"),
    "the Explorer's commission is among the steps read",
  );
  for (const s of commissions) {
    const cut = s.at.indexOf("#");
    const path = cut === -1 ? s.at : s.at.slice(0, cut);
    const keys = cut === -1 ? [] : [...new URLSearchParams(s.at.slice(cut + 1)).keys()];
    assert.ok(!path.includes("?"), `${s.id} opens with a query: ${s.at}`);
    assert.deepEqual(
      keys.filter((k) => k !== "seed"),
      [],
      s.id,
    );
  }
});

test("PK8 the note's words: the lesson and the place, and the press onward", () => {
  assert.equal(headOf("The Land", 2, 6), "The Land, step 2 of 6");
  assert.equal(onward("sizes"), "Next, sizes ›");
  assert.equal(onward(null), "Next step ›");
});

// 2026-12-26, Issue #1458: the narrowest note is the Explorer's at 1024, 470.6 px inside (PH9's room, on the Mac and in CI run 50936744189); swept over every run of words in the ladders' own sentences, the widest press of this length reads 449.15 px with every word capitalised, 21.45 px to spare, and at 74 characters one runs past. Blind spots: words set all in capitals run wider and pass (476.02 px at 61 characters), and a longer press of narrow letters that would fit is refused.
const ONWARD_MAX = 70;

test("PK53 the press onward each step's done note carries is at most seventy characters, so its one line stays inside the narrowest note a room lays (Issue #1458)", () => {
  const { document } = parseHTML("<!doctype html><html><body></body></html>");
  const presses = STEPS.flatMap((s) => {
    if (s.next === null) return [];
    const note = buildNote(document, s, new Set(), "outcome");
    markDone(note, s, new Set([s.id]));
    const press = note.querySelector("a.primer-slip-next.go");
    assert.ok(press !== null, `${s.id}'s done note carries no press onward`);
    return [{ to: s.next.id, words: press.textContent }];
  });
  assert.ok(
    presses.some((p) => p.to === "prospect-road" && p.words !== onward(null)),
    "the press onto the Prospect's road, the longest as this was written, is among those read, in its step's words",
  );
  assert.deepEqual(
    presses.filter((p) => p.words.length > ONWARD_MAX).map((p) => `${p.to}: ${p.words.length} characters, ${p.words}`),
    [],
  );
});
