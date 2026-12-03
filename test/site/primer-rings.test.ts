import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { RING_LINE, ringsOf } from "../../src/site/shared/primer/hand-geometry.ts";
import { stepAddress } from "../../src/site/shared/primer/hand-steps.ts";
import type { Box } from "../../src/site/shared/primer/judge.ts";
import { booted, placeAt } from "../../test-support/hand-boot.ts";
import { rect } from "../../test-support/rect-shim.ts";
import { STEPS, stepOf } from "../../test-support/hand-steps.ts";

const box = (x: number, y: number, w: number, h: number): Box => ({ x, y, w, h });

test("PK38 ringsOf gives each control a ring six pixels out, in the order the step names them, and draws as one the rings whose lines would meet, until no two meet (Issue #1258 ruling 11)", () => {
  const near = 22 + 2 * RING_LINE;
  assert.deepEqual(ringsOf([]), []);
  assert.deepEqual(
    ringsOf([[box(0, 0, 1, 1)], [box(0, 0, 10, 10)]]),
    [box(-6, -6, 22, 22)],
    "a control with no standing box has no ring",
  );
  assert.deepEqual(
    ringsOf([[box(600, 0, 100, 20)], [box(0, 0, 40, 20)]]),
    [box(594, -6, 112, 32), box(-6, -6, 52, 32)],
    "two controls far apart: a ring each, in the order named",
  );
  assert.equal(ringsOf([[box(0, 0, 10, 10)], [box(near, 0, 10, 10)]]).length, 2, "rings two lines apart stay two");
  assert.deepEqual(
    ringsOf([[box(0, 0, 10, 10)], [box(near - 0.5, 0, 10, 10)]]),
    [box(-6, -6, 53.5, 22)],
    "closer across: one ring",
  );
  assert.deepEqual(
    ringsOf([[box(0, 0, 10, 10)], [box(0, near - 0.5, 10, 10)]]),
    [box(-6, -6, 22, 53.5)],
    "closer down: one ring",
  );
  assert.equal(
    ringsOf([[box(0, 0, 10, 10)], [box(near - 0.5, near, 10, 10)]]).length,
    2,
    "close across but apart down: two rings",
  );
  assert.deepEqual(
    ringsOf([[box(0, 0, 10, 10)], [box(40, 30, 10, 10)], [box(20, 0, 10, 10)]]),
    [box(-6, -6, 62, 52)],
    "the first and third join, and their ring then meets the second",
  );
  assert.deepEqual(
    ringsOf([[box(36, -4, 8, 2)], [box(0, 0, 10, 10)], [box(20, 20, 10, 10)]]),
    [box(-6, -10, 56, 46)],
    "a ring before the joined pair, that meets only their joined ring, is drawn into it",
  );
  assert.deepEqual(
    ringsOf([[box(0, 0, 10, 10)], [box(200, 0, 10, 10)], [box(20, 0, 10, 10)]]),
    [box(-6, -6, 42, 22), box(194, -6, 22, 22)],
    "a joined ring keeps the place of its first member, so the manicule still points at the first the step names",
  );
});

test("PK39 bootHand draws a ring for each control a step names with the manicule at the first, rings a word set in a press with the whole press where the step names more than one control, rings the words of one ledger row as one control, hides every ring when nothing stands, and takes every ring at the × (Issue #1258 ruling 11)", async () => {
  const run = async (id: string, body: string, boxes: Record<string, DOMRect>) => {
    const frames: (() => void)[] = [];
    const step = stepOf(id);
    const b = booted(stepAddress(id, step.at), STEPS, true, { body, frame: (fn) => frames.push(fn) });
    const at = (css: string, r: DOMRect): void => placeAt(b.document, css, r);
    for (const [css, r] of Object.entries(boxes)) at(css, r);
    await b.run();
    frames.shift()?.();
    const rings = () =>
      [...b.document.querySelectorAll(".primer-ring")].map((r) =>
        r.hasAttribute("hidden") ? "hidden" : r.getAttribute("style"),
      );
    return { b, at, rings, next: () => frames.shift()?.() };
  };
  const desk = '[data-poster="desk"]';
  const p = await run(
    "print-room-impression",
    `<select id="pr-format"></select><button data-poster="desk"><span class="verb dim">2400 px</span><span class="room">Desk</span></button>`,
    {
      "#pr-format": rect(560, 620, 205, 28),
      [desk]: rect(420, 700, 74, 50),
      [`${desk} .room`]: rect(436, 729, 43, 20),
    },
  );
  const list = "left:554px;top:614px;width:217px;height:40px";
  const both = [list, "left:414px;top:694px;width:86px;height:62px"];
  assert.deepEqual(p.rings(), both, "the list and the whole Desk press, a ring each");
  assert.equal(
    p.b.document.querySelector(".primer-hand")?.getAttribute("style"),
    "left:510px;top:634px",
    "the manicule at the list, the first the sentence names",
  );
  p.at(`${desk} .room`, rect(0, 0, 0, 0));
  p.next();
  assert.deepEqual(p.rings(), [list, "hidden"], "the Desk's ring steps away alone");
  p.at("#pr-format", rect(0, 0, 0, 0));
  p.next();
  assert.deepEqual(p.rings(), ["hidden", "hidden"], "nothing stands: every ring hidden");
  assert.equal(p.b.document.querySelector(".primer-hand")?.hasAttribute("hidden"), true, "and the manicule with them");
  p.b.document.querySelector(".primer-slip-aside")?.dispatchEvent(new p.b.Event("click", { bubbles: true }));
  assert.equal(p.b.document.querySelectorAll(".primer-ring").length, 0, "the × takes every ring");
  const link = await run(
    "print-room-impression",
    `<select id="pr-format"></select><a data-poster="desk" href="/print-room/"><span class="verb dim">2400 px</span><span class="room">Desk</span></a>`,
    {
      "#pr-format": rect(560, 620, 205, 28),
      [desk]: rect(420, 700, 74, 50),
      [`${desk} .room`]: rect(436, 729, 43, 20),
    },
  );
  assert.deepEqual(link.rings(), both, "a word set in a link press rings the whole link");
  const r = await run(
    "explorer-ragged",
    `<div class="l-row" data-row="ragged"><span class="land-end land-end-min">round</span><input id="ragged" type="range"><span class="land-end land-end-max">ragged</span></div>`,
    {
      "[data-row=ragged] .land-end-min": rect(900, 500, 30, 15),
      "[data-row=ragged] .land-end-max": rect(1040, 500, 40, 15),
    },
  );
  assert.deepEqual(
    r.rings(),
    ["left:894px;top:494px;width:192px;height:27px"],
    "one ledger row, one ring across the slider",
  );
  const road = await run(
    "reading-room-road",
    `<div class="journal-dock"><a class="cr-road" href="/ribbon/"><span class="cr-road-label">Take the road</span></a></div>`,
    {
      ".journal-dock .cr-road": rect(1010, 545, 100, 30),
      ".journal-dock .cr-road .cr-road-label": rect(1020, 550, 75, 17),
    },
  );
  assert.deepEqual(
    road.rings(),
    ["left:1014px;top:544px;width:87px;height:29px"],
    "a step naming one control keeps its word's own ring",
  );
});

test("PK40 RING_LINE is the walnut line .primer-ring draws outside its box in primer-hand.css, so two rings join exactly where their drawn lines would meet", () => {
  const css = readFileSync(resolve(import.meta.dirname, "..", "..", "src/styles/shared/primer-hand.css"), "utf8");
  const m = css.match(/\.primer-ring\s*\{[^}]*0 0 0 ([\d.]+)px var\(--ink-dark\)/);
  assert.ok(m, "primer-hand.css draws .primer-ring's walnut line as a box-shadow spread");
  assert.equal(Number(m[1]), RING_LINE);
});
