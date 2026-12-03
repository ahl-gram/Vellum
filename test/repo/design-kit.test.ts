import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { extname, resolve } from "node:path";
import {
  assertLaidOutAt,
  assertPageServed,
  captureParams,
  FULL_PAGE_CAP,
  parseShootArgs,
  parseShots,
  readProbe,
  servedUrl,
  withoutFavicon,
  withoutHash,
  type Shot,
} from "../../scripts/design/shoot.ts";
import { stillArgs } from "../../scripts/design/stills.ts";

const REPO = resolve(import.meta.dirname, "..", "..");
const shot = (over: Partial<Shot> = {}): Shot => ({
  url: "/faq/",
  width: 1280,
  height: 800,
  mobile: false,
  out: "out/x.png",
  ...over,
});

test("a full page is the one capture taken beyond the viewport, its height capped; a viewport or clip shot never is, and a clip origin clamps at zero", () => {
  assert.deepEqual(captureParams(shot({ full: true }), 3500), {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: 1280, height: 3500, scale: 1 },
  });
  assert.equal(captureParams(shot({ full: true, width: 390, height: 844 }), 22073).clip.height, FULL_PAGE_CAP);
  assert.equal(FULL_PAGE_CAP, 16000, "the archived sweep's cap");
  assert.deepEqual(captureParams(shot(), 3500), {
    format: "png",
    captureBeyondViewport: false,
    clip: { x: 0, y: 0, width: 1280, height: 800, scale: 1 },
  });
  assert.equal(
    captureParams(shot({ full: false }), 3500).captureBeyondViewport,
    false,
    "the sweep marks every head and view shot full: false",
  );
  assert.deepEqual(captureParams(shot({ clip: { x: 0, y: 0, width: 1280, height: 122 } }), 3500), {
    format: "png",
    captureBeyondViewport: false,
    clip: { x: 0, y: 0, width: 1280, height: 122, scale: 1 },
  });
  assert.deepEqual(
    captureParams(shot({ clip: { x: -8, y: -4, width: 100, height: 50, scale: 3 } }), 3500).clip,
    { x: 0, y: 0, width: 92, height: 46, scale: 3 },
    "the origin clamps and the far edge stays where it was",
  );
});

test("a shot list is refused, naming the shot, wherever a job would otherwise run blind", () => {
  assert.deepEqual(parseShots([shot()]), [shot()]);
  assert.deepEqual(
    parseShots([shot({ waitMs: 0, scriptWaitMs: 0 })]),
    [shot({ waitMs: 0, scriptWaitMs: 0 })],
    "no wait at all is a wait",
  );
  assert.throws(() => parseShots({ shots: [] }), /must be a JSON array/);
  const bad: [Record<string, unknown>, RegExp][] = [
    [{ ...shot(), out: undefined }, /shot 1: out/],
    [{ ...shot(), width: 390.5 }, /shot 1: width and height/],
    [{ ...shot(), height: 0 }, /shot 1: width and height/],
    [{ ...shot(), mobile: "yes" }, /shot 1: mobile/],
    [{ ...shot(), url: "" }, /shot 1: url/],
    [{ ...shot(), waitMs: -1 }, /shot 1: waitMs/],
    [{ ...shot(), waitMs: 1.5 }, /shot 1: waitMs/],
    [{ ...shot(), scriptWaitMs: 1.5 }, /shot 1: scriptWaitMs/],
    [{ ...shot(), scriptWaitMs: -1 }, /shot 1: scriptWaitMs/],
    [{ ...shot(), clip: { x: 0, y: 0, width: 10, height: 10, scale: Number.NaN } }, /shot 1: clip/],
    [{ ...shot(), clip: { x: 0, y: 0, width: 10, height: 10, scale: Number.POSITIVE_INFINITY } }, /shot 1: clip/],
    [{ ...shot(), clip: { x: 0, y: 0, width: 10, height: 10, scale: "2" } }, /shot 1: clip/],
    [{ ...shot(), clip: { x: 0, y: 0, width: 10, height: 10, scale: 0 } }, /shot 1: clip/],
    [{ ...shot(), clip: { x: 0, y: 0, width: 10, height: 10, scale: -1 } }, /shot 1: clip/],
    [{ ...shot(), waitMs: "100" }, /shot 1: waitMs/],
    [{ ...shot(), scriptWaitMs: "100" }, /shot 1: scriptWaitMs/],
    [{ ...shot(), script: "" }, /shot 1: script and probe/],
    [{ ...shot(), probe: 7 }, /shot 1: script and probe/],
    [{ ...shot(), full: "yes" }, /shot 1: full/],
    [{ ...shot(), clip: { x: 0, y: 0, width: 0, height: 10 } }, /shot 1: clip/],
    [{ ...shot(), clip: { x: "0", y: 0, width: 10, height: 10 } }, /shot 1: clip/],
    [{ ...shot(), clip: { x: 0, y: Number.NaN, width: 10, height: 10 } }, /shot 1: clip/],
    [{ ...shot(), full: true, clip: { x: 0, y: 0, width: 10, height: 10 } }, /shot 1: a full-page shot takes no clip/],
  ];
  for (const [job, message] of bad) assert.throws(() => parseShots([shot(), job]), message, JSON.stringify(job));
  assert.throws(() => parseShots([shot(), "x"]), /shot 1: each shot must be an object/);
});

test("a probe that hands back nothing stops the run instead of writing an undefined row", () => {
  assert.throws(() => readProbe(undefined, "out/a.png"), /out\/a\.png/);
  assert.equal(readProbe('{"cw":390}', "out/a.png"), '{"cw":390}');
  assert.equal(readProbe({ cw: 390 }, "out/a.png"), '{"cw":390}');
});

test("a path is served by the run's own server and any other address is taken as given", () => {
  assert.equal(servedUrl("/faq/", 8123), "http://127.0.0.1:8123/faq/");
  assert.equal(
    servedUrl("file:///a/b/explorer.html?dir=a&state=three", 8123),
    "file:///a/b/explorer.html?dir=a&state=three",
  );
  assert.equal(
    servedUrl("file:///a/b/../c.html", 8123),
    "file:///a/c.html",
    "taken in the form the browser reports it, or the commit witness never matches",
  );
  assert.throws(() => servedUrl("faq/", 8123), /Invalid URL/);
  assert.equal(
    withoutHash("http://127.0.0.1:8123/explorer/#seed=20261002&style=antique"),
    "http://127.0.0.1:8123/explorer/",
    "a page that writes its address into the hash at boot has still arrived",
  );
});

test("a shot that did not lay out at the width it asked for stops the run, since its picture would be of another viewport", () => {
  assert.doesNotThrow(() => assertLaidOutAt(shot({ width: 390, height: 844, mobile: true }), 390));
  assert.throws(
    () => assertLaidOutAt(shot({ width: 390, height: 844, mobile: true, out: "out/kit.png" }), 980),
    /out\/kit\.png laid out 980px wide, not the 390px/,
  );
  assert.throws(
    () => assertLaidOutAt(shot({ width: 390, height: 844, mobile: true }), 320),
    /laid out 320px wide/,
    "narrower is another viewport too",
  );
});

test("a shot of a page that answered with an error stops the run, and a missing resource on a served page does not", () => {
  const faq = "http://127.0.0.1:8123/faq/";
  assert.throws(
    () => assertPageServed(shot({ out: "out/faq.png" }), faq, ["404 http://127.0.0.1:8123/faq/"]),
    /out\/faq\.png would photograph an error page: the page itself answered 404/,
  );
  assert.throws(() => assertPageServed(shot(), `${faq}#seed=1`, ["404 http://127.0.0.1:8123/faq/"]), /error page/);
  assert.throws(
    () =>
      assertPageServed(shot(), faq, ["404 http://127.0.0.1:8123/fonts/late.woff2", "404 http://127.0.0.1:8123/faq/"]),
    /error page/,
    "the page's own answer can arrive after another request's",
  );
  assert.doesNotThrow(() =>
    assertPageServed(shot(), faq, ["404 http://127.0.0.1:8123/fonts/x.woff2", "404 http://127.0.0.1:8123/faq/other/"]),
  );
});

test("the camera takes one list of shots, a site and the reduced-motion switch, and refuses anything else by name", () => {
  assert.deepEqual(parseShootArgs(["shots.json"]), { list: "shots.json", site: undefined, reducedMotion: false });
  assert.deepEqual(parseShootArgs(["--site", "dist", "shots.json", "--reduced-motion"]), {
    list: "shots.json",
    site: "dist",
    reducedMotion: true,
  });
  assert.throws(() => parseShootArgs(["shots.json", "--reduce-motion"]), /--reduce-motion is not one of its flags/);
  assert.throws(
    () => parseShootArgs(["shots.json", "--motion"]),
    /--motion is not one of its flags/,
    "the sweep's flag means the opposite here",
  );
  assert.throws(
    () => parseShootArgs(["shots.json", "--site", "--reduced-motion"]),
    /not one of its flags/,
    "a flag is not a site",
  );
  assert.throws(() => parseShootArgs(["shots.json", "more.json"]), /usage/);
  assert.throws(() => parseShootArgs(["--site", "a", "--site", "b", "shots.json"]), /--site is given twice/);
  assert.throws(() => parseShootArgs([]), /usage/);
});

test("a shot's missing resources are recorded, the browser's own favicon request aside, as e2e N2 reads them", () => {
  assert.deepEqual(
    withoutFavicon([
      "404 http://127.0.0.1:8123/favicon.ico",
      "404 http://127.0.0.1:8123/FAVICON.ICO",
      "404 http://127.0.0.1:8123/fonts/eb-garamond-latin-600-normal.woff2",
    ]),
    ["404 http://127.0.0.1:8123/fonts/eb-garamond-latin-600-normal.woff2"],
  );
});

test("a still is palette-reduced with its date chunks stripped, so a re-run writes the same bytes", () => {
  assert.deepEqual(stillArgs("a.png", "s/a.png"), [
    "a.png",
    "-colors",
    "256",
    "-define",
    "png:exclude-chunks=date",
    "+set",
    "date:create",
    "+set",
    "date:modify",
    "PNG8:s/a.png",
  ]);
});

const CODE = new Set([".js", ".mjs", ".cjs", ".jsx", ".ts", ".mts", ".cts", ".tsx"]);
const codeIn = (paths: readonly string[]): string[] => paths.filter((p) => CODE.has(extname(p).toLowerCase()));

test("design/kit/ holds content and no code, since code there escapes npm run check and npm run lint and would be a second home for tools beside scripts/design/", () => {
  assert.deepEqual(
    codeIn([
      "design/kit/a.js",
      "design/kit/b.MJS",
      "design/kit/c.cjs",
      "design/kit/d.jsx",
      "design/kit/e.ts",
      "design/kit/f.mts",
      "design/kit/g.cts",
      "design/kit/h.tsx",
      "design/kit/fonts.css",
      "design/kit/fonts/x.woff2",
    ]).length,
    8,
  );
  // 2026-10-02: this git ls-files answers in under 10 ms on a Mac; thirty seconds is a cap on a hang, not a budget.
  const listing = spawnSync("git", ["ls-files", "-z", "--", "design/kit"], {
    cwd: REPO,
    encoding: "utf8",
    timeout: 30_000,
  });
  assert.equal(listing.status, 0, `git ls-files failed: ${listing.stderr}`);
  const kit = listing.stdout.split("\0").filter(Boolean);
  assert.ok(
    kit.includes("design/kit/fonts/OFL.txt"),
    "the kit's fonts are not tracked, so this scan reads an empty kit",
  );
  assert.deepEqual(codeIn(kit), []);
});
