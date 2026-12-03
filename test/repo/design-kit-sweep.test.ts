import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import vm from "node:vm";
import { captureParams } from "../../scripts/design/shoot.ts";
import { BAND, modeOf, parseSweepArgs, PIN, planSweep, PROBE, routesOf } from "../../scripts/design/oracle.ts";

const REPO = resolve(import.meta.dirname, "..", "..");

test("the sweep reads its pages from the built tree: every index.html, and nothing else", () => {
  const dir = join(REPO, "out", "test-design-kit-routes");
  rmSync(dir, { recursive: true, force: true });
  for (const f of [
    "index.html",
    "faq/index.html",
    "explorer/portfolio/index.html",
    "gallery/chart-1.html",
    "gallery/chart-index.html",
    "explorer/app.bundle.js",
    "fonts/OFL.txt",
  ]) {
    mkdirSync(dirname(join(dir, f)), { recursive: true });
    writeFileSync(join(dir, f), "x");
  }
  try {
    assert.deepEqual(routesOf(dir), ["/", "/explorer/portfolio/", "/faq/"]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a page that runs a live chart app is framed by its head box, home and the Specimen Book keep the archive's framing, and the rest are whole pages", () => {
  const archive: Record<string, string> = {
    "/": "full",
    "/faq/": "full",
    "/glossary/": "full",
    "/gallery/": "full",
    "/explorer/": "head",
    "/reading-room/": "head",
    "/print-room/": "head",
    "/prospect/": "head",
    "/ribbon/": "head",
    "/seed-of-the-day/": "head",
    "/writing-room/": "head",
    "/specimen/": "view",
  };
  for (const [route, mode] of Object.entries(archive))
    assert.equal(modeOf(route), mode, `${route}, as the sweep this ports framed it (PR #509)`);
  assert.equal(modeOf("/explorer/portfolio/"), "head", "the Portfolio runs a live chart app");
  assert.equal(modeOf("/atlas/"), "full", "the Atlas is a document");
});

test("every page is shot at a desktop window and at 1024, the narrowest the site is laid out for, under the archive's file names, and home and the atlas once more as one screen at each width under names of their own (Issue #764 ruling 1A: a narrower window keeps the 1024 page and scrolls sideways, so a 390 shot photographed its left edge; Issue #733)", () => {
  const plan = planSweep(["/", "/atlas/", "/explorer/", "/explorer/portfolio/", "/specimen/"], "out/s");
  const byName = new Map(plan.map((s) => [s.name, s]));
  assert.deepEqual(plan.map((s) => s.name).sort(), [
    "atlas-1024-view.png",
    "atlas-1024.png",
    "atlas-1280-view.png",
    "atlas-1280.png",
    "explorer-1024-head.png",
    "explorer-1280-head.png",
    "explorerportfolio-1024-head.png",
    "explorerportfolio-1280-head.png",
    "home-1024-view.png",
    "home-1024.png",
    "home-1280-view.png",
    "home-1280.png",
    "specimen-1024.png",
    "specimen-1280.png",
  ]);
  for (const s of plan) {
    assert.equal(s.mobile, false, `${s.name} mobile`);
    assert.equal(s.height, s.width === 1024 ? 768 : 800, `${s.name} height`);
    assert.equal(s.full, s.mode === "full", `${s.name} full`);
    assert.equal(s.waitMs, s.mode === "head" ? 4500 : 2500, `${s.name} wait`);
    assert.equal(s.script, PIN, `${s.name} pins the caption`);
    assert.equal(s.scriptWaitMs, 200, `${s.name} waits after the pin as the archive did`);
    assert.equal(s.probe, PROBE, `${s.name} records the archive's probe`);
    assert.equal(s.url, s.route, `${s.name} photographs its own page`);
    assert.equal(s.out, join("out/s", s.name));
    assert.deepEqual(
      s.clip,
      s.mode === "head" ? { x: 0, y: 0, width: s.width, height: BAND } : undefined,
      `${s.name} clip`,
    );
  }
  assert.equal(BAND, 122, "the head cluster's band, as the archive clipped it");
  assert.throws(() => planSweep(["/a/b/", "/ab/"], "out/s"), /\/a\/b\/ and \/ab\/ would both be shot as ab-1280\.png/);
  assert.equal(byName.get("explorer-1024-head.png")?.url, "/explorer/");
});

test("the sweep's probe reads the document element's box under the archive's keys", () => {
  const document = {
    documentElement: { clientWidth: 1, scrollWidth: 2, scrollHeight: 3 },
    body: { clientWidth: 7, scrollWidth: 8, scrollHeight: 9 },
  };
  assert.deepEqual(JSON.parse(vm.runInNewContext(PROBE, { document, JSON }) as string), { cw: 1, sw: 2, sh: 3 });
});

test("the sweep runs with motion reduced unless it is asked for motion", () => {
  assert.deepEqual(parseSweepArgs(["dist", "out/a", "main-1"]), {
    dist: "dist",
    out: "out/a",
    label: "main-1",
    reducedMotion: true,
  });
  assert.deepEqual(parseSweepArgs(["dist", "out/a", "--motion"]), {
    dist: "dist",
    out: "out/a",
    label: undefined,
    reducedMotion: false,
  });
  assert.deepEqual(parseSweepArgs(["--motion", "dist", "out/a", "main-1"]), {
    dist: "dist",
    out: "out/a",
    label: "main-1",
    reducedMotion: false,
  });
  assert.throws(() => parseSweepArgs(["dist"]), /usage/);
  assert.throws(
    () => parseSweepArgs(["dist", "out/a", "--motoin"]),
    /usage/,
    "a mistyped flag would leave motion reduced unnoticed",
  );
  assert.throws(
    () => parseSweepArgs(["dist", "out/a", "--reduced-motion"]),
    /usage/,
    "the camera's flag means the opposite here",
  );
  assert.throws(() => parseSweepArgs(["dist", "out/a", "main-1", "extra"]), /usage/);
  assert.throws(
    () => parseSweepArgs(["dist", "out/a", "--motion", "--motoin"]),
    /usage/,
    "a known flag does not excuse an unknown one",
  );
});

test("the caption pin rewrites every timing on every element the archive pinned, in the page itself, and touches nothing else", () => {
  const arms = [`[id$="-status"]`, ".status", ".rf-status", "#pressed", "#folio-sub"];
  const els = new Map([...arms, "#caption"].map((arm) => [arm, { textContent: "drawn in 412 ms, pressed in 9ms" }]));
  const document = {
    querySelectorAll: (sel: string) =>
      sel
        .split(",")
        .map((a) => a.trim())
        .flatMap((a) => (els.has(a) ? [els.get(a)!] : [])),
  };
  assert.equal(vm.runInNewContext(PIN, { document }), true);
  for (const arm of arms) assert.equal(els.get(arm)!.textContent, "drawn in NNNms, pressed in NNNms", arm);
  assert.equal(
    els.get("#caption")!.textContent,
    "drawn in 412 ms, pressed in 9ms",
    "an element the archive did not pin keeps its timing",
  );
});

test("home and the atlas are each shot once more as one screen at both widths, after every other shot and beside the whole page they keep, under names of their own (Issue #733: a whole-page capture of home varies between runs of one build where a one-screen capture does not)", () => {
  const plan = planSweep(["/", "/atlas/", "/explorer/", "/faq/", "/specimen/"], "out/s");
  const byName = new Map(plan.map((s) => [s.name, s]));
  assert.equal(new Set(plan.map((s) => s.name)).size, plan.length, "no two shots write one file");
  assert.deepEqual(
    plan.slice(-4).map((s) => [s.name, s.route, s.width, s.height, s.mode, s.full]),
    [
      ["home-1280-view.png", "/", 1280, 800, "view", false],
      ["atlas-1280-view.png", "/atlas/", 1280, 800, "view", false],
      ["home-1024-view.png", "/", 1024, 768, "view", false],
      ["atlas-1024-view.png", "/atlas/", 1024, 768, "view", false],
    ],
    "the one-screen shots come last, so every other row is photographed after the same pages as before",
  );
  for (const s of plan.slice(-4))
    assert.deepEqual(
      captureParams(s, 10525),
      {
        format: "png",
        captureBeyondViewport: false,
        clip: { x: 0, y: 0, width: s.width, height: s.height, scale: 1 },
      },
      `${s.name} is the window's one screen`,
    );
  for (const name of ["home-1280.png", "home-1024.png", "atlas-1280.png", "atlas-1024.png"]) {
    const whole = byName.get(name);
    assert.ok(whole, `${name} stays`);
    assert.equal(whole.mode, "full", `${name} stays a whole page`);
    assert.equal(captureParams(whole, 10525).captureBeyondViewport, true, `${name} is captured beyond the viewport`);
  }
  assert.equal(plan.filter((s) => s.mode === "view" && s.route !== "/specimen/").length, 4, "only home and the atlas");
  assert.deepEqual(
    planSweep(["/faq/"], "out/s").map((s) => s.name),
    ["faq-1280.png", "faq-1024.png"],
    "a page the tree lacks is not shot",
  );
});
