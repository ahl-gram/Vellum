// The live-state keys of the Explorer hash, pure and DOM-free (the live plumbing is the e2e suite-survey's and the room-hosted RA suite's). Ratified vocabulary (the 2026-07-26 comment on Issue #192): two mutually exclusive keys, a bare `survey` flag and `year=N`; the writer emits exactly one of them, or neither.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseLive,
  emitLive,
  finalizeHash,
  liveNow,
  forwardTarget,
  prospectTarget,
  ribbonTarget,
} from "../../src/site/explorer/address.ts";
import { NOT_A_YEAR } from "../../test-support/hash-grammar-fixtures.ts";

const P = (s: string) => new URLSearchParams(s);

test("parseLive: no live key means no live state", () => {
  assert.equal(parseLive(P("")), null);
  assert.equal(parseLive(P("seed=42&style=antique")), null);
});

test("parseLive: the bare survey flag and its survey= spelling both address the survey", () => {
  assert.deepEqual(parseLive(P("seed=42&survey")), { kind: "survey" });
  assert.deepEqual(parseLive(P("seed=42&survey=")), { kind: "survey" });
});

test("parseLive: year=N addresses the chronicle at a real in-world year", () => {
  assert.deepEqual(parseLive(P("seed=42&year=814")), { kind: "year", year: 814 });
  assert.deepEqual(parseLive(P("year=1")), { kind: "year", year: 1 });
});

test("parseLive: year has no sentinel and no garbage; invalid years are ignored", () => {
  assert.equal(parseLive(P("year=0")), null);
  assert.equal(parseLive(P("year=-3")), null);
  assert.equal(parseLive(P("year=8.5")), null);
  assert.equal(parseLive(P("year=abc")), null);
  assert.equal(parseLive(P("year=")), null);
});

test("parseLive: the year reads by the one year grammar, so a number Number() would coerce is no year (Issue #1003)", () => {
  for (const raw of NOT_A_YEAR)
    assert.equal(parseLive(new URLSearchParams([["year", raw]])), null, JSON.stringify(raw));
  assert.deepEqual(parseLive(P("year=999999999")), { kind: "year", year: 999999999 }, "nine digits is the ceiling");
  assert.deepEqual(parseLive(P("year=0300")), { kind: "year", year: 300 });
});

test("parseLive: a non-year beside the survey flag is ignored, as year=abc already is, so the survey stands (Issue #1003)", () => {
  for (const raw of NOT_A_YEAR)
    assert.deepEqual(
      parseLive(
        new URLSearchParams([
          ["survey", ""],
          ["year", raw],
        ]),
      ),
      { kind: "survey" },
      JSON.stringify(raw),
    );
});

test("parseLive: both keys at once is a nonsensical set and is ignored whole", () => {
  assert.equal(parseLive(P("survey&year=814")), null);
  assert.equal(parseLive(P("year=814&survey=")), null);
});

test("emitLive + finalizeHash: the survey emits as the ratified bare flag, no equals", () => {
  const p = P("");
  p.set("seed", "42");
  emitLive(p, { kind: "survey" });
  assert.equal(finalizeHash(p), "seed=42&survey");
});

test("emitLive + finalizeHash: the bare respelling holds mid-string, before the camera", () => {
  const p = P("");
  p.set("seed", "42");
  emitLive(p, { kind: "survey" });
  p.set("cx", "0.3500");
  assert.equal(finalizeHash(p), "seed=42&survey&cx=0.3500");
});

test("emitLive + finalizeHash: year emits as a plain pair", () => {
  const p = P("");
  p.set("seed", "42");
  emitLive(p, { kind: "year", year: 814 });
  assert.equal(finalizeHash(p), "seed=42&year=814");
});

test("emitLive: no live state leaves the hash byte-identical to today's", () => {
  const p = P("");
  p.set("seed", "42");
  p.set("style", "antique");
  const before = p.toString();
  emitLive(p, null);
  assert.equal(finalizeHash(p), before);
});

test("the grammar round-trips: parse(finalize(emit(live))) === live", () => {
  for (const live of [{ kind: "survey" } as const, { kind: "year", year: 650 } as const]) {
    const p = P("seed=42&style=ink");
    emitLive(p, live);
    assert.deepEqual(parseLive(P(finalizeHash(p))), live);
  }
});

test("liveNow: a survey-chamber rest addresses the bare survey (#220)", () => {
  assert.deepEqual(liveNow({ ages: true, chamber: "survey", year: null, pending: null }), { kind: "survey" });
});

test("liveNow: an ages-chamber rest with a known year addresses that year (#220)", () => {
  assert.deepEqual(liveNow({ ages: true, chamber: "ages", year: 812, pending: null }), { kind: "year", year: 812 });
});

test("liveNow: while the arm lags the gesture, the restored key survives as the fallback (#220)", () => {
  const pending = { kind: "year", year: 640 } as const;
  assert.deepEqual(liveNow({ ages: true, chamber: null, year: null, pending }), pending);
  assert.deepEqual(liveNow({ ages: true, chamber: null, year: null, pending: { kind: "survey" } }), { kind: "survey" });
});

test("liveNow: an unknowable state or a disarmed instrument emits nothing", () => {
  assert.equal(liveNow({ ages: true, chamber: null, year: null, pending: null }), null);
  assert.equal(liveNow({ ages: true, chamber: "ages", year: null, pending: null }), null);
  assert.equal(liveNow({ ages: false, chamber: "ages", year: 812, pending: null }), null);
  assert.equal(
    liveNow({ ages: false, chamber: null, year: null, pending: { kind: "survey" } }),
    null,
    "a disarmed instrument emits nothing even with a stale pending key",
  );
});

// Ratified as decision 2 on Issue #321 (2026-08-11): forward BEFORE any draw, hash verbatim; the room reads the same recipe keys and ignores what it cannot use.
test("forwardTarget: a valid year=N link forwards to the Reading Room, hash verbatim", () => {
  assert.equal(
    forwardTarget("#seed=42&style=antique&legend=1&arms=0&year=814"),
    "/reading-room/#seed=42&style=antique&legend=1&arms=0&year=814",
  );
  assert.equal(
    forwardTarget("#seed=7&style=ink&year=1&cx=0.5100&cy=0.4900&k=3.0000"),
    "/reading-room/#seed=7&style=ink&year=1&cx=0.5100&cy=0.4900&k=3.0000",
  );
  // A bare flag re-serializes as `flag=` and %20 as `+`, so only a non-canonical rider can see re-serialization.
  assert.equal(forwardTarget("#seed=42&year=814&flag&note=a%20b"), "/reading-room/#seed=42&year=814&flag&note=a%20b");
});

test("forwardTarget: a survey link is the Explorer's own address and stays", () => {
  assert.equal(forwardTarget("#seed=42&survey"), null);
  assert.equal(forwardTarget("#seed=42&survey="), null);
});

test("forwardTarget: a malformed year stays in the Explorer, ignored as today", () => {
  assert.equal(forwardTarget("#seed=42&year=0"), null);
  assert.equal(forwardTarget("#seed=42&year=-3"), null);
  assert.equal(forwardTarget("#seed=42&year=8.5"), null);
  assert.equal(forwardTarget("#seed=42&year=abc"), null);
  assert.equal(forwardTarget("#seed=42&year="), null);
  assert.equal(forwardTarget("#seed=42&year=1e3"), null);
  assert.equal(forwardTarget("#seed=42&year=0x10"), null);
  assert.equal(forwardTarget(""), null);
  assert.equal(forwardTarget("#seed=42&style=antique"), null);
});

test("forwardTarget: the both-keys set is ignored whole, so it stays", () => {
  assert.equal(forwardTarget("#seed=42&survey&year=814"), null);
});

test("prospectTarget: the chart's hash rides through verbatim with the settlement index appended (#242)", () => {
  assert.equal(
    prospectTarget("#seed=42&style=ink&legend=1&arms=0", { kind: "settlement", index: 3 }),
    "/prospect/#seed=42&style=ink&legend=1&arms=0&i=3",
  );
  assert.equal(
    prospectTarget("#seed=7&style=antique&cx=0.5100&cy=0.4900&k=3.0000&flag&note=a%20b", {
      kind: "settlement",
      index: 0,
    }),
    "/prospect/#seed=7&style=antique&cx=0.5100&cy=0.4900&k=3.0000&flag&note=a%20b&i=0",
  );
});

test("prospectTarget: a bare-visit Explorer (empty hash) still addresses the place", () => {
  assert.equal(prospectTarget("", { kind: "settlement", index: 5 }), "/prospect/#i=5");
  assert.equal(prospectTarget("#", { kind: "settlement", index: 5 }), "/prospect/#i=5");
});

test("ribbonTarget: the chart's hash rides through verbatim with the place as the departure, a=, and no b (Issue #428)", () => {
  assert.equal(ribbonTarget("#seed=42&style=ink&legend=1&arms=0", 3), "/ribbon/#seed=42&style=ink&legend=1&arms=0&a=3");
  assert.equal(
    ribbonTarget("#seed=7&style=antique&cx=0.5100&cy=0.4900&k=3.0000&survey&note=a%20b", 0),
    "/ribbon/#seed=7&style=antique&cx=0.5100&cy=0.4900&k=3.0000&survey&note=a%20b&a=0",
  );
});

test("ribbonTarget: a bare-visit Explorer (empty hash) still names the place", () => {
  assert.equal(ribbonTarget("", 5), "/ribbon/#a=5");
  assert.equal(ribbonTarget("#", 5), "/ribbon/#a=5");
});
