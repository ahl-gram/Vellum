import test from "node:test";
import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import { EXPLORER } from "../../src/site/shared/primer/explorer.ts";
import { DOG_EAR } from "../../src/site/shared/primer/explorer-sheet.ts";
import { handSpot, noteWidth, ringBox, ringTargets } from "../../src/site/shared/primer/hand-geometry.ts";
import { buildNote, markDone } from "../../src/site/shared/primer/hand-note.ts";
import { stepAddress, type HandStep } from "../../src/site/shared/primer/hand-steps.ts";
import { LADDERS } from "../../src/site/shared/primer/ladders.ts";
import { PRIMER_STORE_KEY } from "../../src/site/shared/primer/seals.ts";
import type { HandEnv } from "../../src/site/shared/primer-hand.ts";
import { booted, placeAt } from "../../test-support/hand-boot.ts";
import { rect } from "../../test-support/rect-shim.ts";
import { HAND_ROOMS, SLIDER_STEPS, STEPS, stepOf } from "../../test-support/hand-steps.ts";

const noteOf = (
  id: string,
  sealed: readonly string[] = [],
  when: "never" | "arrival" | "use" | "outcome" = "outcome",
) => {
  const { document } = parseHTML(`<!doctype html><html><body></body></html>`);
  const step = stepOf(id);
  return { document, step, note: buildNote(document, step, new Set(sealed), when) };
};
const text = (el: Element | null): string => (el?.textContent ?? "").replace(/\s+/g, " ").trim();

test("PK11 ringBox wraps the standing boxes grown by six pixels, handSpot stands the manicule forty-four pixels left and never off the window, noteWidth keeps the note twenty-four pixels short of the open slip, and ringTargets falls back to the first act only while no named control stands", () => {
  assert.deepEqual(
    ringBox([
      { x: 0, y: 0, w: 10, h: 10 },
      { x: 20, y: 5, w: 10, h: 10 },
      { x: 50, y: 50, w: 1, h: 1 },
    ]),
    { x: -6, y: -6, w: 42, h: 27 },
  );
  assert.equal(ringBox([]), null);
  assert.deepEqual(handSpot({ x: 30, y: 100, w: 50, h: 40 }, { h: 34 }), { x: 4, y: 103 });
  assert.deepEqual(handSpot({ x: 200, y: 100, w: 50, h: 40 }, { h: 34 }), { x: 156, y: 103 });
  assert.equal(noteWidth(25.6, 793, 1280), 620);
  assert.equal(noteWidth(25.6, 544, 1024), 494.4);
  assert.equal(noteWidth(24, null, 600), 552, "no open slip: the page's right edge is the edge");
  const prospect = stepOf("explorer-view-prospect");
  assert.deepEqual(
    ringTargets(prospect, (c) => c !== "#place-card .pc-prospect"),
    ['.place-hit[data-idx="0"]'],
  );
  assert.deepEqual(
    ringTargets(prospect, () => true),
    ["#place-card .pc-prospect"],
  );
  assert.deepEqual(
    ringTargets(stepOf("explorer-dog-ear"), () => true),
    [DOG_EAR],
  );
  const two: HandStep = {
    ...prospect,
    words: [],
    first: [
      { kind: "click", css: "#a" },
      { kind: "click", css: "#b" },
    ],
  };
  assert.deepEqual(
    ringTargets(two, () => true),
    ["#a"],
    "of two standing opening acts, the first",
  );
});

test("PK36 a step whose opening act waits for a control rings it once it shows and only then, the turned-up corner on both corner steps, and a wait after another act is never ringed, so the Print Room's ring steps away from its thumbnails while the atlas binds again (Issue #1258 ruling 6)", () => {
  const opening = STEPS.filter((s) => s.first[0]?.kind === "wait");
  assert.deepEqual(
    opening.map((s) => s.id),
    ["explorer-dog-ear", "explorer-portfolio-turn-down"],
  );
  for (const s of opening) {
    const waited = s.first[0]!.css;
    assert.equal(waited, DOG_EAR, s.id);
    assert.deepEqual(
      ringTargets(s, (c) => c === waited),
      [waited],
      `${s.id}: the corner has shown`,
    );
    assert.deepEqual(
      ringTargets(s, () => false),
      [],
      `${s.id}: the corner has not shown`,
    );
  }
  for (const id of ["print-room-turn", "print-room-keep"]) {
    const step = stepOf(id);
    assert.ok(
      step.first.some((a, i) => i > 0 && a.kind === "wait"),
      `${id} waits after another act`,
    );
    assert.deepEqual(
      ringTargets(step, (c) => !["#pr-bind", "#pr-print", "#pr-download"].includes(c)),
      [],
      `${id}: Bind, Print and Download greyed, the earlier atlas's thumbnails standing`,
    );
  }
});

test("PK12 the note carries the step: where it comes from, its lesson and place, its sentence with chips, the road back to its own step and the road on", () => {
  const { note } = noteOf("explorer-islands", ["explorer-dice"]);
  const dots = [...note.querySelectorAll(".primer-slip-dots i")];
  assert.equal(dots.length, 6);
  assert.deepEqual(
    dots.map((d) => d.className),
    ["", "now", "", "", "", ""],
  );
  assert.equal(text(note.querySelector(".primer-slip-verb")), "From The Primer");
  assert.equal(text(note.querySelector(".primer-slip-title")), "The Land, step 2 of 6");
  const act = note.querySelector(".primer-slip-act");
  assert.equal(text(act), "A new row has come: drag islands from few toward many, then let go.");
  assert.equal(act?.querySelectorAll("span.ch.word").length, 3);
  assert.equal(note.querySelector("a.primer-slip-back")?.getAttribute("href"), "/primer/#explorer-islands");
  const next = note.querySelector("a.primer-slip-next");
  assert.ok(next !== null, "the press onward");
  assert.equal(next.getAttribute("href"), "/explorer/?step=explorer-sizes#seed=42&type=archipelago&islands=20");
  assert.equal(next.className, "primer-slip-next dim");
  assert.equal(text(next), "Next step");
  assert.equal(note.querySelector("button.primer-slip-aside")?.getAttribute("aria-label"), "Set the step aside");
  const sealed = noteOf("explorer-islands", ["explorer-archipelago"]).note;
  assert.deepEqual(
    [...sealed.querySelectorAll(".primer-slip-dots i")].map((d) => d.className),
    ["on", "now", "", "", "", ""],
  );
  const road = noteOf("explorer-to-print").note.querySelector(".primer-slip-act span.ch.road");
  assert.equal(text(road?.querySelector("i") ?? null).length > 0, true, "a road chip carries its verb");
  assert.equal(text(road?.querySelector("b") ?? null).length > 0, true, "and its place");
});

test("PK41 the note's row carries ‹ Back a step straight after Back to The Primer, opening the step before it in its room of the Primer at that step's own address, across a lesson's edge and a page's; a room's first step has none, and the done note keeps it (Issue #1258 ruling 3)", () => {
  const before = new Map(
    LADDERS.flatMap((l) => {
      const flat = l.lessons.flatMap((lesson) => lesson.steps);
      return flat.map((s, i) => [s.id, flat[i - 1] ?? null] as const);
    }),
  );
  assert.equal(before.size, STEPS.length);
  let backs = 0;
  for (const step of STEPS) {
    const { note } = noteOf(step.id);
    const prev = note.querySelector("a.primer-slip-prev");
    const want = before.get(step.id) ?? null;
    if (want === null) {
      assert.equal(prev === null, true, `${step.id}, a room's first step, has no step back`);
    } else {
      backs++;
      assert.ok(prev !== null, `${step.id} steps back`);
      assert.equal(text(prev), "‹ Back a step", `${step.id}'s words`);
      assert.equal(prev.getAttribute("href"), stepAddress(want.id, want.at), `${step.id} opens ${want.id}`);
      assert.equal(
        prev.previousElementSibling?.classList.contains("primer-slip-back"),
        true,
        `${step.id}: straight after Back to The Primer`,
      );
      markDone(note, step, new Set([step.id]));
      assert.equal(
        note.querySelector("a.primer-slip-prev")?.getAttribute("href"),
        stepAddress(want.id, want.at),
        `${step.id}'s done note keeps it`,
      );
    }
  }
  assert.equal(backs, STEPS.length - LADDERS.length);
});

test("PK13 done, the note shows the seal with the step's number beside what the step did, its row carries no word done, and its press turns onward to the next step's word; a step that cannot apply carries its mark and says nothing done; the last step has no press onward", () => {
  const { note, step } = noteOf("explorer-islands", ["explorer-dice"]);
  assert.equal(note.querySelector(".primer-slip-said") === null, true);
  markDone(note, step, new Set(["explorer-dice", "explorer-islands"]));
  assert.equal(text(note.querySelector(".primer-slip-said b.primer-seal")), "2");
  assert.equal(
    text(note.querySelector(".primer-slip-said span")),
    "The sea fills with isles, and the readout says about how many. A few may touch or sink, so the count is never exact.",
  );
  assert.equal(/done/i.test(text(note.querySelector(".primer-slip-row"))), false, "the row carries no word done");
  const next = note.querySelector("a.primer-slip-next");
  assert.equal(text(next), "Next, sizes ›");
  assert.equal(next?.className, "primer-slip-next go");
  assert.equal(note.querySelectorAll(".primer-slip-dots i")[1]?.className, "on");
  markDone(note, step, new Set(["explorer-islands"]));
  assert.equal(note.querySelectorAll(".primer-slip-said").length, 1, "what it did is written once");
  const never = noteOf("explorer-in-hand", [], "never").note;
  assert.equal(text(never.querySelector("span.mark")), "on a tablet");
  assert.equal(never.querySelector(".primer-slip-said") === null, true);
  const last = EXPLORER.lessons.flatMap((l) => l.steps).at(-1)!;
  const end = noteOf(last.id);
  assert.equal(end.note.querySelector("a.primer-slip-next") === null, true);
  markDone(end.note, end.step, new Set([last.id]));
  assert.equal(end.note.querySelector("a.primer-slip-next") === null, true);
});

test("PK37 every step's done note says what it did, its own what-you-will-see sentence beside its seal, in place of its instruction (Issue #1258 ruling 2)", () => {
  const sees = new Map(
    LADDERS.flatMap((l) => l.lessons.flatMap((lesson) => lesson.steps.map((s) => [s.id, s.see] as const))),
  );
  assert.equal(sees.size, STEPS.length);
  for (const step of STEPS) {
    const { note } = noteOf(step.id);
    markDone(note, step, new Set([step.id]));
    const said = note.querySelector("p.primer-slip-said");
    assert.ok(said !== null, `${step.id} says what it did`);
    assert.equal(text(said.querySelector("span")), sees.get(step.id), `${step.id}'s sentence`);
    assert.equal(text(said.querySelector("b.primer-seal")), String(step.n), `${step.id}'s seal`);
    assert.equal(note.querySelector(".primer-slip-act") === null, true, `${step.id} no longer shows its instruction`);
  }
});

test("PK14 bootHand drops the key with the hash kept once the step is done, writes the seal, and leaves an address with no key, an unknown key or a key for another room's step that no road carries alone", async () => {
  const done = booted("/prospect/?step=prospect-note#seed=42&i=0");
  await done.run();
  assert.equal(done.store.held[PRIMER_STORE_KEY], "prospect-note");
  assert.equal(done.replaced.at(-1), "/prospect/#seed=42&i=0");
  assert.ok(
    done.document.querySelector("header.chrome > aside.primer-slip") !== null,
    "the note is the head's last child",
  );
  assert.equal(
    done.document.querySelector(".primer-slip-said") === null,
    false,
    "an arrival step's note says what it did at once",
  );
  const none = booted("/explorer/#seed=42");
  await none.run();
  const unknown = booted("/explorer/?step=nope#seed=42");
  await unknown.run();
  const other = booted("/explorer/?step=prospect-year#seed=42");
  await other.run();
  assert.deepEqual([none.fetched(), unknown.fetched(), other.fetched()], [0, 1, 1]);
  const elsewhere = booted("/prospect/?step=explorer-dice#seed=42");
  await elsewhere.run();
  assert.equal(
    elsewhere.document.querySelector(".primer-slip") === null,
    true,
    "a step addressed to another room than the one booted",
  );
  for (const b of [none, unknown, other]) {
    assert.deepEqual(b.store.held, {});
    assert.deepEqual(b.replaced, []);
    assert.equal(b.document.querySelector(".primer-slip") === null, true);
  }
});

test("PK31 bootHand takes its room from the page's own address: in each room that takes the hand, one of its steps opens the note at that room's address and at no other room's (Issue #1389)", async () => {
  for (const room of HAND_ROOMS) {
    const step = STEPS.find((s) => s.route === room);
    assert.ok(step !== undefined, `no step is addressed to ${room}, so this room reads nothing here`);
    const own = booted(`${room}?step=${step.id}`);
    await own.run();
    assert.equal(
      own.document.querySelector(".primer-slip") !== null,
      true,
      `${step.id} opens no note at ${room}, its own room`,
    );
    for (const other of HAND_ROOMS.filter((r) => r !== room)) {
      const elsewhere = booted(`${other}?step=${step.id}`);
      await elsewhere.run();
      assert.equal(
        elsewhere.document.querySelector(".primer-slip") === null,
        true,
        `${step.id}, a step of ${room}, opens a note at ${other}`,
      );
    }
  }
});

test("PK35 bootHand seals a slider step when the slider is let go at a value other than the one its act sets, as ruling 8 has it (Issue #1258)", async () => {
  for (const id of SLIDER_STEPS) {
    const step = stepOf(id);
    const [set] = step.do.flatMap((a) => (a.kind === "set" ? [a] : []));
    assert.ok(set !== undefined && /^[#.][\w-]+$/.test(set.css), `${id} sets no slider by one id or class`);
    const at = String(Number(set.value) + 9);
    const mark = set.css.startsWith("#") ? "id" : "class";
    const b = booted(stepAddress(id, step.at), STEPS, true, {
      body: `<input type="range" ${mark}="${set.css.slice(1)}" value="${at}">`,
    });
    await b.run();
    b.document.querySelector(set.css)?.dispatchEvent(new b.Event("change", { bubbles: true }));
    assert.equal(b.store.held[PRIMER_STORE_KEY], id, `${id} let go at ${at}`);
  }
});

test("PK18 the × sets the note aside: the ring, the manicule and the note go, the watchers stop, and the key leaves with the hash kept (Issue #1253 skeptic)", async () => {
  const b = booted("/explorer/?step=explorer-dice#seed=42", STEPS, true, { body: '<button id="random">⚄</button>' });
  await b.run();
  const aside = b.document.querySelector(".primer-slip-aside");
  assert.ok(aside !== null);
  assert.equal(b.document.querySelector(".primer-ring") !== null, true, "the ring is up before the ×");
  aside.dispatchEvent(new b.Event("click", { bubbles: true }));
  assert.equal(b.document.querySelector(".primer-slip") === null, true, "the note is gone");
  assert.equal(b.document.querySelector(".primer-ring") === null, true, "the ring is gone");
  assert.equal(b.document.querySelector(".primer-hand") === null, true, "the manicule is gone");
  assert.equal(b.replaced.at(-1), "/explorer/#seed=42");
  b.document.querySelector("#random")?.dispatchEvent(new b.Event("click", { bubbles: true }));
  assert.deepEqual(b.store.held, {}, "a press after the × seals nothing");
});

test("PK17 bootHand lays the ring and the manicule in page coordinates and takes the note's width against the page, so a page scrolled under the 1024 floor keeps them on the step's control (Issue #1253 revision 1)", async () => {
  let ran = false;
  const once: HandEnv["frame"] = (fn) => {
    if (!ran) {
      ran = true;
      fn();
    }
    return 1;
  };
  const b = booted("/explorer/?step=explorer-dice#seed=42", STEPS, true, {
    body: '<button id="random">⚄</button>',
    scroll: () => ({ x: 124, y: 30 }),
    pageWidth: () => 1024,
    frame: once,
  });
  const dice = b.document.querySelector("#random");
  const chrome = b.document.querySelector("header.chrome");
  assert.ok(dice !== null && chrome !== null);
  dice.getBoundingClientRect = () => rect(1076, 50, 34, 34);
  chrome.getBoundingClientRect = () => rect(300, 0, 400, 80);
  await b.run();
  assert.equal(
    b.document.querySelector(".primer-ring")?.getAttribute("style"),
    "left:1194px;top:74px;width:46px;height:46px",
  );
  assert.equal(b.document.querySelector(".primer-hand")?.getAttribute("style"), "left:1150px;top:97px");
  assert.equal(b.document.querySelector(".primer-slip")?.getAttribute("style"), "width:576px");
});

test("PK17 the note's width reads the open slip in page coordinates too (Issue #1253 revision 1)", async () => {
  let ran = false;
  const once: HandEnv["frame"] = (fn) => {
    if (!ran) {
      ran = true;
      fn();
    }
    return 1;
  };
  const b = booted("/explorer/?step=explorer-dice#seed=42", STEPS, true, {
    body: '<button id="random">⚄</button><aside class="slip"></aside>',
    scroll: () => ({ x: 124, y: 30 }),
    pageWidth: () => 1024,
    frame: once,
  });
  const chrome = b.document.querySelector("header.chrome");
  const slip = b.document.querySelector(".slip");
  assert.ok(chrome !== null && slip !== null);
  chrome.getBoundingClientRect = () => rect(300, 0, 400, 80);
  slip.getBoundingClientRect = () => rect(700, 0, 300, 600);
  await b.run();
  assert.equal(b.document.querySelector(".primer-slip")?.getAttribute("style"), "width:376px");
});

test("PK22 a named control that is greyed does not stand, so the ring holds the first thing until the named controls can be pressed and then moves to them: the Print Room's Bind before Print and Download (Issue #1253 pull request 4)", async () => {
  for (const [attr, grey] of [
    ["disabled", "disabled"],
    ["aria-disabled", 'aria-disabled="true"'],
  ] as const) {
    const frames: (() => void)[] = [];
    const b = booted("/print-room/?step=print-room-keep#seed=42", STEPS, true, {
      body: `<button id="pr-bind">Bind the atlas</button><button id="pr-print" ${grey}>Print</button><button id="pr-download" ${grey}>Download</button>`,
      frame: (fn) => frames.push(fn),
    });
    const at = (css: string, r: DOMRect): void => placeAt(b.document, css, r);
    at("#pr-bind", rect(900, 360, 120, 35));
    at("#pr-print", rect(900, 650, 60, 35));
    at("#pr-download", rect(970, 650, 80, 35));
    await b.run();
    frames.shift()?.();
    assert.equal(
      b.document.querySelector(".primer-ring")?.getAttribute("style"),
      "left:894px;top:354px;width:132px;height:47px",
      `${attr}: the ring holds Bind while Print and Download are greyed`,
    );
    for (const css of ["#pr-print", "#pr-download"]) b.document.querySelector(css)?.removeAttribute(attr);
    frames.shift()?.();
    assert.equal(
      b.document.querySelector(".primer-ring")?.getAttribute("style"),
      "left:894px;top:644px;width:162px;height:47px",
      `${attr}: the ring moves to Print and Download once they can be pressed`,
    );
    for (const css of ["#pr-bind", "#pr-print", "#pr-download"])
      b.document.querySelector(css)?.setAttribute(attr, attr === "disabled" ? "" : "true");
    frames.shift()?.();
    assert.equal(
      b.document.querySelector(".primer-ring")?.hasAttribute("hidden"),
      true,
      `${attr}: the ring steps away while nothing the step leans on can be pressed`,
    );
    assert.equal(
      b.document.querySelector(".primer-hand")?.hasAttribute("hidden"),
      true,
      `${attr}: the hand steps away with it`,
    );
  }
});
