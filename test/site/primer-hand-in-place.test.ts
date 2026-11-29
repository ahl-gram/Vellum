import test from "node:test";
import assert from "node:assert/strict";
import { ringTargets } from "../../src/site/shared/primer/hand-geometry.ts";
import { movesInPlace, sealWhen, stepAddress } from "../../src/site/shared/primer/hand-steps.ts";
import { headOf } from "../../src/site/shared/primer/hand-words.ts";
import { LADDERS } from "../../src/site/shared/primer/ladders.ts";
import { PRIMER_STORE_KEY } from "../../src/site/shared/primer/seals.ts";
import { booted, placeAt, rect } from "../../test-support/hand-boot.ts";
import { barlessHost, realWorld } from "../../test-support/living-chart-hosts.ts";
import { armShow } from "../../test-support/living-chart-no-bar-card-fixtures.ts";
import { STEPS, stepOf } from "../../test-support/hand-steps.ts";

const AT = "/print-room/#seed=42";
const THUMB = "#pr-contents .thumb";
const PHOTO = "#seed=42&style=ink&legend=1&arms=0&beasts=0";
const ATLAS = `<button id="pr-bind">Bind it again</button><ol id="pr-contents"><li><button class="thumb">I</button></li></ol><button id="pr-print">Print</button><button id="pr-download">Download</button>`;
function atlasBooted(id: string, steps: typeof STEPS = STEPS) {
  const frames = new Map<number, () => void>();
  let n = 0;
  const b = booted(stepAddress(id, AT), steps, true, {
    body: ATLAS,
    frame: (fn) => {
      n += 1;
      frames.set(n, fn);
      return n;
    },
    cancelFrame: (k) => void frames.delete(k),
  });
  placeAt(b.document, "#pr-bind", rect(900, 360, 120, 35));
  placeAt(b.document, THUMB, rect(960, 460, 120, 95));
  placeAt(b.document, "#pr-print", rect(900, 650, 60, 35));
  placeAt(b.document, "#pr-download", rect(1000, 650, 80, 35));
  const tick = (): void => {
    const due = [...frames.values()];
    frames.clear();
    for (const fn of due) fn();
  };
  return { ...b, frames, tick };
}
type Booted = ReturnType<typeof booted>;
const press = (b: Pick<Booted, "document" | "Event">, css: string, init: Record<string, unknown> = {}) => {
  const e = new b.Event("click", { bubbles: true, cancelable: true });
  for (const [k, v] of Object.entries(init)) Object.defineProperty(e, k, { value: v });
  b.document.querySelector(css)?.dispatchEvent(e);
  return e;
};
const title = (b: Pick<Booted, "document">): string | null | undefined =>
  b.document.querySelector(".primer-slip-title")?.textContent;
const headOfStep = (id: string): string => {
  const s = stepOf(id);
  return headOf(s.lesson, s.n, s.of);
};
const PAIRS = LADDERS.flatMap((l) => {
  const flat = l.lessons.flatMap((lesson) => lesson.steps).map((s) => stepOf(s.id));
  return flat.slice(1).map((b, i) => [flat[i]!, b] as const);
});
const MOVES = PAIRS.filter(([a, b]) => movesInPlace(a, b));
const roomBooted = (id: string) => booted(stepAddress(id, stepOf(id).at), STEPS, true);

test("PK42 the note's Next moves the hand in place only onto a step on the same address that opens with acts its address cannot carry: the Explorer's three card steps and its road to the Portfolio, the Writing Room's Explore it and the Print Room's thumbnail, keep and road steps (Issue #1258 ruling 5; its pull request's menu, comment 7258073941)", () => {
  assert.equal(PAIRS.length, STEPS.length - LADDERS.length);
  assert.deepEqual(
    MOVES.map(([, b]) => b.id),
    [
      "explorer-view-prospect",
      "explorer-take-road",
      "explorer-lay-prospect",
      "explorer-to-portfolio",
      "writing-room-explore-it",
      "print-room-turn",
      "print-room-keep",
      "print-room-road",
    ],
    "onward",
  );
});

test("PK43 a Next that moves in place keeps the page: the press is kept from the browser; the step's note, rings, manicule, watchers and frame loop go; the address takes the next step's key over the photograph the room wrote; and the next step mounts from the steps already fetched with rings and watchers of its own. A press with a modifier key or another button, a Next onto a step that opens with no act of its own, and Back a step are left to the browser (Issue #1258 ruling 5; its pull request's menu, comment 7258073941)", async () => {
  const b = atlasBooted("print-room-turn");
  await b.run();
  b.tick();
  b.location.hash = PHOTO;
  for (const init of [{ metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }])
    assert.equal(
      press(b, "a.primer-slip-next", init).defaultPrevented,
      false,
      `${JSON.stringify(init)} is the browser's`,
    );
  assert.equal(press(b, "a.primer-slip-next").defaultPrevented, true, "the press is kept from the browser");
  assert.equal(b.document.querySelectorAll(".primer-slip").length, 1, "one note");
  assert.equal(title(b), headOfStep("print-room-keep"), "the note holds the next step");
  assert.equal(
    b.replaced.at(-1),
    `/print-room/?step=print-room-keep${PHOTO}`,
    "the next step's key over the room's own photograph",
  );
  assert.equal(b.fetched(), 1, "from the steps already fetched");
  assert.equal(b.frames.size, 1, "one frame loop: the earlier step's is cancelled");
  b.tick();
  assert.deepEqual(
    [...b.document.querySelectorAll(".primer-ring")].map((r) => r.getAttribute("style")),
    ["left:894px;top:644px;width:72px;height:47px", "left:994px;top:644px;width:92px;height:47px"],
    "the next step's two rings, the earlier step's gone",
  );
  assert.equal(b.document.querySelectorAll(".primer-hand").length, 1, "one manicule");
  press(b, THUMB);
  assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, "the earlier step's watcher is gone");
  press(b, "#pr-download");
  assert.equal(b.store.held[PRIMER_STORE_KEY], "print-room-keep", "the next step's watcher is armed");
  assert.equal(
    press(b, "a.primer-slip-prev").defaultPrevented,
    false,
    "Back a step is the browser's: it opens the step before on a fresh page",
  );
  const load = atlasBooted("print-room-keep");
  await load.run();
  assert.equal(
    press(load, "a.primer-slip-next").defaultPrevented,
    false,
    "onto the impression step, which opens with no act of its own: the browser's",
  );
  assert.deepEqual(load.replaced, []);
  const dangling = atlasBooted(
    "print-room-turn",
    STEPS.filter((s) => s.id !== "print-room-keep"),
  );
  await dangling.run();
  assert.equal(
    press(dangling, "a.primer-slip-next").defaultPrevented,
    false,
    "a Next onto a step the steps do not hold: the browser's",
  );
  for (const [from, to] of MOVES) {
    const m = roomBooted(from.id);
    await m.run();
    const booting = m.replaced.length;
    const said = `${from.id} to ${to.id}`;
    assert.equal(press(m, "a.primer-slip-next").defaultPrevented, true, `${said}: the press is kept from the browser`);
    assert.equal(m.document.querySelectorAll(".primer-slip").length, 1, `${said}: one note`);
    assert.equal(title(m), headOfStep(to.id), `${said}: the note holds the next step`);
    assert.equal(
      m.replaced[booting],
      stepAddress(to.id, from.at),
      `${said}: the next step's key over the room's address`,
    );
    assert.equal(m.fetched(), 1, `${said}: from the steps already fetched`);
  }
  const arrivals = MOVES.filter(([, to]) => sealWhen(to, { touch: false, motion: false }) === "arrival");
  assert.deepEqual(
    arrivals.map(([, to]) => to.id),
    ["explorer-view-prospect", "explorer-take-road", "explorer-to-portfolio", "writing-room-explore-it"],
    "the moves onto a step that seals the moment it mounts",
  );
  for (const [from, to] of arrivals) {
    const m = roomBooted(from.id);
    await m.run();
    const booting = m.replaced.length;
    press(m, "a.primer-slip-next");
    assert.deepEqual(
      m.replaced.slice(booting),
      [stepAddress(to.id, from.at), from.at],
      `${to.id}: its key is written, then dropped at once by its own seal`,
    );
    assert.ok(m.store.held[PRIMER_STORE_KEY]?.includes(to.id), `${to.id}: sealed on mount`);
    assert.equal(m.document.querySelectorAll(".primer-slip").length, 1, `${to.id}: one note after its seal`);
  }
});

test("PK44 a Next that moves the hand in place hands the keyboard's focus, where it held it, to the next step's Next; a press that held none hands none (Issue #1258 ruling 5)", async () => {
  const b = atlasBooted("print-room-turn");
  await b.run();
  b.document.querySelector<HTMLElement>("a.primer-slip-next")?.focus();
  press(b, "a.primer-slip-next");
  assert.equal(title(b), headOfStep("print-room-keep"), "Next moves in place");
  assert.ok(
    b.focused.at(-1)?.el === b.document.querySelector("a.primer-slip-next"),
    "Next hands the focus to the next step's Next",
  );
  const fresh = atlasBooted("print-room-turn");
  await fresh.run();
  const before = fresh.focused.length;
  press(fresh, "a.primer-slip-next");
  assert.equal(fresh.focused.length, before, "a press that held no focus hands none");
  for (const [from, to] of MOVES) {
    const m = roomBooted(from.id);
    await m.run();
    m.document.querySelector<HTMLElement>("a.primer-slip-next")?.focus();
    press(m, "a.primer-slip-next");
    assert.ok(
      m.focused.at(-1)?.el === m.document.querySelector("a.primer-slip-next"),
      `${from.id} to ${to.id}: the focus goes to the next step's Next`,
    );
  }
});

test("PK45 once every press a step opens with is done, its control and a wait after it standing, the ring holds the first of the step's own acts that stands: the Print Room's thumbnail step rings the first thumbnail over a bound atlas, Bind before it binds, and nothing while it binds again; a step that opens with no press rings none of its own acts (Issue #1258 ruling 5; its pull request's menu, comment 7258073941)", () => {
  const turn = stepOf("print-room-turn");
  assert.deepEqual(
    ringTargets(turn, () => true),
    [THUMB],
    "bound: Bind it again and the thumbnails stand",
  );
  assert.deepEqual(
    ringTargets(turn, (c) => c !== THUMB),
    ["#pr-bind"],
    "unbound: no thumbnail yet",
  );
  assert.deepEqual(
    ringTargets(turn, (c) => c !== "#pr-bind"),
    [],
    "binding again: Bind greyed, the earlier thumbnails standing",
  );
  assert.deepEqual(
    ringTargets(stepOf("explorer-look-about"), () => true),
    [],
    "the Explorer's look-about step, which opens with no press, keeps its note alone",
  );
});

test("PK46 a Next that moves the hand in place never reaches the room's own outside-click handling: the Explorer's pinned town card stays open across the three card steps, pressed by the mouse or by the keyboard, and an ordinary click outside it still closes it (Issue #1258 ruling 5; its pull request's rulings, comment 7258621258)", async () => {
  const { manifest } = await realWorld();
  const { lc, mount } = await barlessHost({ prospectHref: (idx) => `/prospect/#i=${idx}` });
  lc.buildPlaceOverlay(manifest);
  const armed = await armShow(mount);
  const { walk } = await import("../../test-support/element-shim.ts");
  const overlay = mount.children.find((c) => c.classList.contains("place-overlay"))!;
  const card = walk(overlay).find((n) => n.getAttribute("id") === "place-card")!;
  const pin = (): void => {
    armed.hits[0]!.fire("mouseenter", { clientX: -100, clientY: -100 });
    armed.hits[0]!.fire("click", { detail: 1, clientX: -100, clientY: -100 });
  };
  for (const detail of [0, 1]) {
    const b = roomBooted("explorer-card");
    await b.run();
    b.document.addEventListener("click", (e) => lc.onDocClick(e as unknown as MouseEvent));
    const outside = (): void =>
      void b.document.body.dispatchEvent(new b.Event("click", { bubbles: true, cancelable: true }));
    if (!card.hidden) outside();
    pin();
    assert.equal(card.hidden, false, "the precondition: the press pins the card");
    outside();
    assert.equal(card.hidden, true, "the witness: a click outside the card closes it through the same handler");
    pin();
    for (const id of ["explorer-view-prospect", "explorer-take-road", "explorer-lay-prospect"]) {
      press(b, "a.primer-slip-next", { detail });
      assert.equal(title(b), headOfStep(id), `Next moves in place onto ${id}`);
      assert.equal(card.hidden, false, `the card is still open on ${id}, pressed with detail ${detail}`);
    }
  }
});
