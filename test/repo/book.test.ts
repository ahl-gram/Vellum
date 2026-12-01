import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTE_NAMES } from "../../src/layouts/nav.ts";
import { linkPages } from "../../scripts/book/links.ts";
import { BOOK_DIR, GUIDE, SPECS_DIR, bookPages, splitTitle } from "../../scripts/book/pages.ts";
import { GUIDE_LABEL, SPECS_LABEL, bookSidebar } from "../../scripts/book/sidebar.ts";

const REPO = fileURLToPath(new URL("../..", import.meta.url));

test("splitTitle takes a page's opening # heading as its title and the rest as its body, and refuses a page that opens any other way (Issue #1548)", () => {
  assert.deepEqual(splitTitle("# The Vellum rulebook\n\nFirst line.\n", "a.md"), {
    title: "The Vellum rulebook",
    body: "\nFirst line.\n",
  });
  assert.throws(
    () => splitTitle("Intro\n# Late heading\n", "handbook/specs/late.md"),
    /handbook\/specs\/late\.md does not open with a # heading/,
  );
  assert.throws(() => splitTitle("## Second level\n", "b.md"), /b\.md does not open/);
});

test("the book reads every spec, each titled by its own heading with that heading gone from its body (Issue #1548)", () => {
  const pages = bookPages(REPO);
  const specs = pages.filter((p) => p.id.startsWith("specs/"));
  assert.deepEqual(
    specs.map((p) => p.path),
    readdirSync(join(REPO, SPECS_DIR))
      .filter((n) => n.endsWith(".md"))
      .sort()
      .map((n) => `${SPECS_DIR}/${n}`),
  );
  assert.deepEqual(
    pages.filter((p) => p.title === "" || /^\s*# /.test(p.body)).map((p) => p.path),
    [],
  );
  assert.ok(pages.some((p) => p.id === "specs/rulebook" && p.title === "The Vellum rulebook"));
});

test("the guide reads in GUIDE's order, and a page in handbook/book/ that GUIDE does not name stops the book (Issue #1548)", () => {
  assert.deepEqual(
    bookPages(REPO)
      .slice(0, GUIDE.length)
      .map((p) => p.id),
    GUIDE.map((g) => g.id),
  );
  const dir = mkdtempSync(join(tmpdir(), "book-"));
  try {
    const page = "# Title\n\nText.\n";
    for (const path of [...GUIDE.map((g) => g.path), `${BOOK_DIR}/stray.md`, `${SPECS_DIR}/a.md`]) {
      mkdirSync(dirname(join(dir, path)), { recursive: true });
      writeFileSync(join(dir, path), page);
    }
    writeFileSync(join(dir, BOOK_DIR, "astro.config.ts"), "export {};\n");
    assert.throws(() => bookPages(dir), /handbook\/book\/stray\.md is not in GUIDE/);
    rmSync(join(dir, BOOK_DIR, "stray.md"));
    assert.doesNotThrow(() => bookPages(dir));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("linkPages links a code span that names a page of the book to that page, and leaves every other span alone (Issue #1548)", () => {
  const routes = new Map([
    ["handbook/specs/rulebook.md", "/specs/rulebook/"],
    ["handbook/book/running-vellum.md", "/running-vellum/"],
  ]);
  assert.equal(
    linkPages('<p>See <code dir="auto">handbook/specs/rulebook.md</code>.</p>', routes),
    '<p>See <a href="/specs/rulebook/"><code dir="auto">handbook/specs/rulebook.md</code></a>.</p>',
  );
  assert.equal(
    linkPages("<code>handbook/book/running-vellum.md</code>", routes),
    '<a href="/running-vellum/"><code>handbook/book/running-vellum.md</code></a>',
  );
  assert.equal(
    linkPages('<a href="/x/">x</a> <code>handbook/specs/rulebook.md</code> <a href="/y/">y</a>', routes),
    '<a href="/x/">x</a> <a href="/specs/rulebook/"><code>handbook/specs/rulebook.md</code></a> <a href="/y/">y</a>',
  );
  for (const html of [
    "<code>handbook/specs/gone.md</code>",
    "<code>handbook/specs/</code>",
    "<code>CLAUDE.md</code>",
    '<a href="/x/"><code>handbook/specs/rulebook.md</code></a>',
    '<a href="/x/">see <code>handbook/specs/rulebook.md</code></a>',
    '<a href="/x/"><em>the</em> <code dir="auto">handbook/specs/rulebook.md</code></a>',
  ])
    assert.equal(linkPages(html, routes), html);
});

test("the sidebar lists every page of the book once, the guide in GUIDE's order and then every spec (Issue #1548)", () => {
  const pages = bookPages(REPO);
  const groups = bookSidebar(pages);
  assert.ok(pages.length > GUIDE.length, "the book's pages were read");
  assert.deepEqual(
    groups.map((g) => g.label),
    [GUIDE_LABEL, SPECS_LABEL],
  );
  assert.deepEqual(
    groups.flatMap((g) => g.items.map((i) => i.slug)),
    pages.map((p) => p.id),
  );
});

test("every npm script the guide tells a reader to run is a script package.json names (Issue #1548)", () => {
  const guide = bookPages(REPO).filter((p) => p.path.startsWith(`${BOOK_DIR}/`));
  const names = guide.flatMap((p) => [
    ...[...p.body.matchAll(/\bnpm run (?:--silent )?([\w:-]+)/g)].map((m) => m[1]!),
    ...(/\bnpm test\b/.test(p.body) ? ["test"] : []),
  ]);
  const scripts = Object.keys(
    (JSON.parse(readFileSync(join(REPO, "package.json"), "utf8")) as { scripts: Record<string, string> }).scripts,
  );
  assert.ok(names.includes("book") && names.includes("check"), "the guide's npm scripts were read");
  assert.deepEqual([...new Set(names)].filter((n) => !scripts.includes(n)).sort(), []);
});

test("the guide's tour of the rooms names every room the site's trail names (Issue #1548)", () => {
  const tour = bookPages(REPO).find((p) => p.id === "index");
  assert.ok(tour, "the guide's landing page was read");
  const rooms = Object.entries(ROUTE_NAMES)
    .filter(([route]) => route !== "/")
    .map(([, name]) => name);
  assert.ok(rooms.length > 1);
  assert.deepEqual(
    rooms.filter((name) => !tour.body.includes(name)),
    [],
  );
});
