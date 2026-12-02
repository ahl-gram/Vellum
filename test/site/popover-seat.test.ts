import { test } from "node:test";
import assert from "node:assert/strict";
import { opensUp, seatNote } from "../../src/site/explorer/popover-seat.ts";

const VIEW = { width: 1280, height: 800 };
const NOTE = { width: 274, height: 123 };

test("opensUp keeps a popover below its anchor while it fits there, to the pixel", () => {
  assert.equal(opensUp(100, 100, 500), false);
  assert.equal(opensUp(100, 150, 500), false);
});

test("opensUp opens a popover above its anchor when it does not fit below and fits above", () => {
  assert.equal(opensUp(123, 6.39, 685.39), true);
});

test("opensUp keeps a popover that fits neither side on the side with more room", () => {
  assert.equal(opensUp(150, 94, 44), false);
  assert.equal(opensUp(150, 44, 94), true);
  assert.equal(opensUp(150, 60, 60), false);
});

test("opensUp opens a popover above its anchor when it fits there exactly", () => {
  assert.equal(opensUp(100, 50, 100), true);
});

test("seatNote seats a note that fits below 8 px under its mark's row, centred on the mark, as before Issue #1189", () => {
  const seat = seatNote({
    mark: { left: 862.02, width: 12.14 },
    row: { top: 289.22, bottom: 320.28 },
    note: { width: 274, height: 104 },
    view: VIEW,
  });
  assert.deepEqual(seat, { left: 731, top: 328 });
});

test("seatNote opens the Press's note above the Press and its head where below would pass the window's foot (Alex, 2026-12-01, Issue #1189 comments 7331572212 and 7332201453)", () => {
  const row = { top: 701.39, bottom: 777.61 };
  const seat = seatNote({ mark: { left: 418.73, width: 8.94 }, row, note: NOTE, view: VIEW });
  assert.deepEqual(seat, { left: 286, top: 570 });
  assert.ok(seat.top + NOTE.height <= row.top - 8);
});

test("seatNote opens a ledger note above its row on a short window, the one rule every note reads (Alex, 2026-12-01, Issue #1189 comment 7331581419)", () => {
  const seat = seatNote({
    mark: { left: 1176.64, width: 12.38 },
    row: { top: 658.14, bottom: 683.23 },
    note: NOTE,
    view: VIEW,
  });
  assert.deepEqual(seat, { left: 998, top: 527 });
});

test("seatNote opens a note above when it would come within 8 px of the window's foot, not only past it", () => {
  const seat = seatNote({
    mark: { left: 600, width: 10 },
    row: { top: 600, bottom: 660 },
    note: { width: 274, height: 128 },
    view: VIEW,
  });
  assert.equal(seat.top, 464);
});

test("seatNote keeps a note too tall for either side on the side with more room", () => {
  const seat = seatNote({
    mark: { left: 600, width: 10 },
    row: { top: 60, bottom: 90 },
    note: { width: 274, height: 150 },
    view: { width: 1280, height: 200 },
  });
  assert.equal(seat.top, 98);
});

test("seatNote leaves 8 px of room above its row too, and seats a note under the row where both sides have equal room", () => {
  const seat = seatNote({
    mark: { left: 600, width: 10 },
    row: { top: 112, bottom: 188 },
    note: { width: 274, height: 100 },
    view: { width: 1280, height: 300 },
  });
  assert.equal(seat.top, 196);
});

test("seatNote keeps a note 8 px inside either side of the window", () => {
  const row = { top: 300, bottom: 330 };
  assert.equal(seatNote({ mark: { left: 2, width: 10 }, row, note: NOTE, view: VIEW }).left, 8);
  assert.equal(seatNote({ mark: { left: 1268, width: 10 }, row, note: NOTE, view: VIEW }).left, 998);
});
