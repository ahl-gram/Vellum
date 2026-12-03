import test from "node:test";
import assert from "node:assert/strict";
import { roadOut } from "../../src/site/shared/primer/hand-road.ts";
import { sealWhen, stepAddress } from "../../src/site/shared/primer/hand-steps.ts";
import { headOf, onward } from "../../src/site/shared/primer/hand-words.ts";
import { PRIMER_STORE_KEY } from "../../src/site/shared/primer/seals.ts";
import { booted, placeAt, press } from "../../test-support/hand-boot.ts";
import { rect } from "../../test-support/rect-shim.ts";
import { STEPS, stepOf } from "../../test-support/hand-steps.ts";

const DESK = { touch: false, motion: true };
const ROADS = [
  "explorer-view-prospect",
  "explorer-take-road",
  "explorer-to-print",
  "explorer-to-journal",
  "explorer-to-portfolio",
  "prospect-enter",
  "prospect-road",
  "ribbon-enter",
  "ribbon-pill",
  "ribbon-end",
  "explorer-portfolio-take",
  "writing-room-explore-it",
  "reading-room-road",
  "print-room-back",
  "seed-of-the-day-to-explorer",
  "gallery-open",
];
const PRINT_ROAD = `<a id="order-plates" href="../print-room/#seed=42&amp;style=antique"><span class="verb">Take to</span><span class="room">The Print Room</span></a><a id="journal-link" href="/reading-room/#seed=42">Read the journal</a>`;
const CARD = `<button class="place-hit" data-idx="0" aria-label="Laukuwelua"></button><div id="place-card"><a class="pc-prospect" href="/prospect/#seed=42&amp;i=0">View the prospect</a></div>`;

function ticking(address: string, body: string) {
  const due: (() => void)[] = [];
  const b = booted(address, STEPS, true, { body, frame: (fn) => due.push(fn) });
  const tick = (): void => {
    for (const fn of due.splice(0)) fn();
  };
  return { ...b, tick };
}
type Booted = ReturnType<typeof booted>;
const hrefOf = (b: Pick<Booted, "document">, css: string): string | null | undefined =>
  b.document.querySelector(css)?.getAttribute("href");
const shown = (b: Pick<Booted, "document">, css: string): number =>
  [...b.document.querySelectorAll<HTMLElement>(css)].filter((e) => !e.hidden).length;

test("PK47 every step whose road leaves its room names that press as the press it leaves by, and those steps alone are sealed at the press of their road: each such press is one the step names or leans on, or the press round one (Issue #1258 ruling 1)", () => {
  assert.deepEqual(
    STEPS.filter((s) => s.leaves !== null).map((s) => s.id),
    ROADS,
    "the steps a road carries",
  );
  assert.deepEqual(
    STEPS.filter((s) => sealWhen(s, DESK) === "road").map((s) => s.id),
    ROADS,
    "sealed at the press of their road",
  );
  for (const s of STEPS.filter((x) => x.leaves !== null)) {
    const css = [...s.words, ...s.relies].map((w) => w.css);
    assert.ok(
      css.some((c) => c === s.leaves || c.startsWith(`${s.leaves} `)),
      `${s.id} leaves by ${s.leaves}, which it neither names nor leans on`,
    );
  }
});

test("PK48 a road step waits for its road: on arrival nothing is sealed, the key stays and the road keeps its own address; a press with a modifier key or another button, a press the room holds back, as the Journal's road holds its first to ask, and a press on another link carry nothing; a plain press seals the step, says it done, writes its key onto the road's own address made root-absolute, drops it from the room's, and gives the road its own address back a frame later (Issue #1258 ruling 1)", async () => {
  const b = ticking("/explorer/?step=explorer-to-print#seed=42", PRINT_ROAD);
  await b.run();
  const own = "../print-room/#seed=42&style=antique";
  assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, "not sealed on arrival");
  assert.deepEqual(b.replaced, [], "the key stays");
  assert.ok(b.document.querySelector(".primer-slip-act") !== null, "the note says the step");
  for (const init of [{ metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
    press(b, "#order-plates .room", init);
    assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, `${JSON.stringify(init)} is the browser's`);
  }
  const ask = (e: Event): void => {
    e.preventDefault();
  };
  b.document.querySelector("#order-plates")?.addEventListener("click", ask);
  press(b, "#order-plates .room");
  b.document.querySelector("#order-plates")?.removeEventListener("click", ask);
  assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, "a press the room holds back carries nothing");
  press(b, "#journal-link");
  assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, "another link carries nothing");
  assert.equal(hrefOf(b, "#order-plates"), own, "the road keeps its own address until it is pressed");
  press(b, "#order-plates .room");
  assert.equal(b.store.held[PRIMER_STORE_KEY], "explorer-to-print", "sealed at the press");
  assert.equal(
    hrefOf(b, "#order-plates"),
    "/print-room/?step=explorer-to-print#seed=42&style=antique",
    "the key rides on the road",
  );
  assert.deepEqual(b.replaced, ["/explorer/#seed=42"], "the key leaves the room's address");
  assert.ok(b.document.querySelector(".primer-slip-said") !== null, "the note says it done");
  b.tick();
  assert.equal(hrefOf(b, "#order-plates"), own, "the road's own address comes back");
});

test("PK49 the room a road opens shows its step done: the note says what the step did and holds the road back to the Primer, Back a step and the press onward, which the browser takes; no ring and no manicule, though what the step names stands there; no seal written, since the press wrote it; and the key leaves the address with the hash kept (Issue #1258 ruling 1)", async () => {
  const step = stepOf("explorer-view-prospect");
  const b = ticking("/prospect/?step=explorer-view-prospect#seed=42&i=0", CARD);
  await b.run();
  placeAt(b.document, '.place-hit[data-idx="0"]', rect(300, 300, 12, 12));
  placeAt(b.document, "#place-card .pc-prospect", rect(320, 360, 110, 24));
  b.tick();
  b.tick();
  const note = b.document.querySelector(".primer-slip");
  assert.ok(note !== null, "the note comes");
  assert.equal(note.querySelector(".primer-slip-title")?.textContent, headOf(step.lesson, step.n, step.of));
  assert.equal(note.querySelector(".primer-slip-said span")?.textContent, step.see, "it says what the step did");
  assert.ok(note.querySelector(".primer-slip-act") === null, "the instruction is gone");
  assert.deepEqual(
    [...note.querySelectorAll(".primer-slip-row a")].map((a) => [a.textContent, a.getAttribute("href")]),
    [
      ["Back to The Primer", `/primer/#${step.id}`],
      ["‹ Back a step", stepAddress(step.back?.id ?? "", step.back?.at ?? "")],
      [onward(step.next?.word ?? null), stepAddress(step.next?.id ?? "", step.next?.at ?? "")],
    ],
  );
  assert.equal(shown(b, ".primer-ring") + shown(b, ".primer-hand"), 0, "no ring and no manicule");
  assert.deepEqual(b.store.held, {}, "no seal written here");
  assert.deepEqual(b.replaced, ["/prospect/#seed=42&i=0"], "the key leaves with the hash kept");
  assert.equal(press(b, "a.primer-slip-next").defaultPrevented, false, "the press onward is the browser's");
  assert.equal(b.document.querySelectorAll(".primer-slip").length, 1);
});

test("PK50 a road step the hand moves onto in place waits for its road as one opened on a page does: Next from the card step mounts View the prospect, whose press seals it and carries its key (Issue #1258 ruling 1; ruling 5)", async () => {
  const b = ticking("/explorer/?step=explorer-card#seed=42", CARD);
  await b.run();
  assert.equal(press(b, "a.primer-slip-next").defaultPrevented, true, "Next moves in place");
  const step = stepOf("explorer-view-prospect");
  assert.equal(b.document.querySelector(".primer-slip-title")?.textContent, headOf(step.lesson, step.n, step.of));
  assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, "not sealed before its road");
  press(b, "#place-card .pc-prospect");
  assert.equal(b.store.held[PRIMER_STORE_KEY], "explorer-view-prospect", "sealed at its road's press");
  assert.equal(hrefOf(b, "#place-card .pc-prospect"), "/prospect/?step=explorer-view-prospect#seed=42&i=0");
});

test("PK51 a road that leaves by script asks the hand for its address: while the step whose road it is stands undone, the room's address for it, made root-absolute, takes the step's key; its press seals the step whatever key is held, the room's script leaving in this tab; another press, a step done and a step set aside give the room's address back unchanged (Issue #1258 ruling 1)", async () => {
  const body = `<button id="chart-drawer-tab">The Drawer</button><button id="table-road"><span class="verb">Take the table to</span><span class="room">The Portfolio</span></button>`;
  const url = "./portfolio/#seed=42&table=x";
  const b = booted("/explorer/?step=explorer-to-portfolio#seed=42&table=x", STEPS, true, { body });
  await b.run();
  const road = b.document.querySelector("#table-road");
  const tab = b.document.querySelector("#chart-drawer-tab");
  assert.ok(road !== null && tab !== null);
  assert.equal(roadOut(road, url), "/explorer/portfolio/?step=explorer-to-portfolio#seed=42&table=x", "the key rides");
  assert.equal(roadOut(tab, url), url, "another press");
  press(b, "#table-road .room", { shiftKey: true });
  assert.equal(
    b.store.held[PRIMER_STORE_KEY],
    "explorer-to-portfolio",
    "sealed at the press, a modifier key and all, since the room's own script leaves in this tab",
  );
  assert.equal(roadOut(road, url), url, "a step done");
  const aside = booted("/explorer/?step=explorer-to-portfolio#seed=42&table=x", STEPS, true, { body });
  await aside.run();
  press(aside, ".primer-slip-aside");
  const again = aside.document.querySelector("#table-road");
  assert.ok(again !== null);
  assert.equal(roadOut(again, url), url, "a step set aside");
});
