import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { GLYPH_LINES } from "../../e2e/suites/stage/glyphs.ts";
import { restyled } from "../../e2e/suites/stage/restyled.ts";
import { readZoomed, ringOf } from "../../e2e/suites/stage/zoomed.ts";
import type { Payload, SuiteContext } from "../../e2e/types.ts";
import { count, recording, type Said } from "../../test-support/recording-ctx.ts";

const STALL_READS = 3;
const counted = (said: readonly Said[]): number => count(said, "CSSTransition");

test("a read taken after a style change waits out the transition standing at its start value, and the drawing's own finished animations hold it up no longer (Issue #1637)", async () => {
  class CSSTransition {
    readonly playState = "running";
  }
  class CSSAnimation {
    readonly playState = "finished";
  }
  const { ctx } = recording((expression, so) => {
    const held = counted(so) <= STALL_READS;
    const listed = [new CSSAnimation(), ...(held ? [new CSSTransition()] : [])];
    return vm.runInNewContext(expression, {
      CSSTransition,
      document: { getAnimations: () => listed },
      ink: held ? "start" : "end",
    }) as unknown;
  });
  const read: Payload<{ ink: string }> = `({ ink })`;
  assert.equal((await restyled(ctx, read, "a held ink", () => true)).ink, "end");
});

test("a read still changing after the last transition has left the page's list is handed over only once two reads in a row agree (Issue #1637)", async () => {
  const { ctx } = recording(
    (expression, so) =>
      vm.runInNewContext(expression, {
        document: { getAnimations: () => [] },
        row: Math.min(so.length, STALL_READS),
      }) as unknown,
  );
  const read: Payload<{ row: number }> = `({ row })`;
  assert.equal((await restyled(ctx, read, "a moving row", () => true)).row, STALL_READS);
});

test("EZ1's focus ring is read once the mark shows its focus and the ring's own transition has ended (Issue #1637)", async () => {
  const START = { visible: true, colour: [107, 90, 64, 255], reach: 3 };
  const END = { visible: true, colour: [74, 56, 38, 255], reach: 4 };
  const { ctx } = recording((expression, so) => {
    if (!expression.includes("CSSTransition")) return expression.includes("outlineColor") ? START : true;
    const n = counted(so);
    if (n <= STALL_READS) return { read: { ...START, visible: false }, transitions: 0 };
    return n <= 2 * STALL_READS ? { read: START, transitions: 2 } : { read: END, transitions: 0 };
  });
  assert.deepEqual(await ringOf(ctx, ".slip a.fn"), END);
});

test("EZ1's lines are read home, and in line-tan, only once the style that puts them there has landed (Issue #1637)", async () => {
  const WHITE_PIXEL = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4//8/AAX+Av4N70a4AAAAAElFTkSuQmCC";
  const line = (row: number, ink: [number, number, number]) => [
    { piece: "chart folio", t: "2:41", ink, row, x: 0, w: 1, disabled: false },
  ];
  const AWAY = line(900, [0, 0, 0]);
  const HOME = line(700, [0, 0, 0]);
  const TAN = line(700, [255, 255, 255]);
  const { ctx } = recording((expression, so) => {
    const tan = so.findIndex((s) => s.what.includes(`s.id = "ez-line-tan-coords"`));
    const [style, start, end] = tan === -1 ? ["ez-held", AWAY, HOME] : ["ez-line-tan-coords", HOME, TAN];
    if (!expression.includes("CSSTransition")) return expression === GLYPH_LINES ? start : true;
    const n = counted(so.slice(Math.max(tan, 0)));
    const styled = expression.includes(`getElementById("${style}")`) ? n > STALL_READS : tan !== -1;
    if (n <= STALL_READS) return { read: { lines: start, styled }, transitions: 0 };
    return n <= 2 * STALL_READS
      ? { read: { lines: start, styled }, transitions: 1 }
      : { read: { lines: end, styled }, transitions: 0 };
  });
  const shots = {
    ...ctx,
    send: (method: string) =>
      Promise.resolve(method === "Page.captureScreenshot" ? { data: WHITE_PIXEL } : { result: { value: [0, 0] } }),
  } as unknown as SuiteContext;
  const { read, lineTan } = await readZoomed(shots, "/ribbon/", 768, {
    pieces: ["chart folio"],
    mark: false,
    bare: false,
    lineTan: ["coords"],
    held: true,
    onScreen: false,
    presses: "two",
  });
  assert.deepEqual(
    read.map((g) => g.row),
    [700],
    "the line was read at the seat it was leaving",
  );
  assert.deepEqual(
    lineTan.coords?.map((g) => g.ratio),
    [1],
    "the line was read in the ink it was leaving",
  );
});
