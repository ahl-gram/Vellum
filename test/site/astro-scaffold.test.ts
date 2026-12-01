/* eslint-disable max-lines */
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, rm } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";
import { NAV_ITEMS, ROUTE_NAMES } from "../../src/layouts/nav.ts";
import { PLACES } from "../../src/layouts/atelier-chart.ts";
import { visitCounter } from "../../src/layouts/visit-counter.ts";
import { cleanGenerated, GENERATED } from "../../scripts/build/clean-generated.ts";
import { PORTFOLIO_ROUTE } from "../../scripts/build/generate-discovery.ts";
import { pictureFile, picturedSteps } from "../../src/site/primer/pictures.ts";
import { LADDERS } from "../../src/site/shared/primer/ladders.ts";
import { decode } from "../../test-support/built-reads/documents.ts";

// The Astro scaffold and shared layout (Issue #203; SPEC: the ratified 2026-07-21 comment on Issue #202). Builds once into out/test-astro-build (gitignored) and asserts on the rendered output plus the committed sources.

process.env.ASTRO_TELEMETRY_DISABLED = "1";

const root = (p: string) => fileURLToPath(new URL(`../../${p}`, import.meta.url));
const outDir = root("out/test-astro-build");

const normalize = (s: string) => s.replace(/\s+/g, " ").trim();

// Per-page expectations (Issue #268): room is the layout prop and title is COMPUTED from it; ogTitle feeds the og/twitter twins; current is the aria-current nav label, absent on home (the wordmark carries the home link).
type PageSpec = {
  route: string;
  dir: string;
  current?: string;
  room?: string;
  title: string;
  ogTitle: string;
  description: string;
  ogDescription?: string;
  tagline: string;
  /** App surfaces only: the is:inline bundle-twin script the page must keep. */
  scriptSrc?: string;
  /** The one stated content-page script exception (Issue #289): home's seed-form intercept marker. */
  inlineScript?: string;
  /** The pre-paint veil script (Issue #457): must parse before the stage. */
  prePaintScript?: string;
  /** Sub 7 (Issue #462, chart-room rulings 7 and 9): a chart room renders no band and no footer; the chart is the room. */
  chartRoom?: true;
  /** A document room's index script, Astro-processed and inlined (Issue #483); a pattern because the minifier picks the quote style. */
  pageScript?: RegExp;
  ownScript?: RegExp;
  noindex?: true;
  trail?: readonly (readonly [string, string])[];
  also?: readonly [string, string];
};

/** The shell's binder, inlined into every page by Astro (Issue #483); stripped before a page's OWN scripts are counted. Keyed on the desk notice's storage key, a string the minifier keeps. */
const SHELL_SCRIPT =
  /<script type="module">(?:(?!<\/script>)[\s\S])*vellum\.desk-notice\.v1(?:(?!<\/script>)[\s\S])*<\/script>/;

const PAGES: readonly PageSpec[] = [
  {
    route: "index.html",
    dir: "/",
    title: "Vellum · an atelier of imaginary cartography",
    ogTitle: "Vellum · an atelier of imaginary cartography",
    description:
      "Procedurally generated fantasy atlases: deterministic worlds drawn as antique, topographic, ink, and nautical SVG charts.",
    tagline: "an atelier of imaginary cartography",
    // Occurs ONLY inside the script (the form tag's own id would match anywhere): proves the intercept exists, not merely the form.
    inlineScript: 'getElementById("seed-form")',
    scriptSrc: "app.bundle.js",
    prePaintScript: 'v.id = "lf-veil"',
  },
  {
    route: "faq/index.html",
    dir: "/faq/",
    current: "Q & A",
    trail: [
      ["Vellum", "/"],
      ["Questions & Answers", "/faq/"],
    ],
    room: "Questions & Answers",
    title: "Questions & Answers · Vellum",
    ogTitle: "Questions and Answers · Vellum",
    description:
      "How Vellum works: seeds, determinism, terrain and rivers, climate and styles, and how to make and reproduce your own maps.",
    tagline: "how the worlds are made",
    pageScript: /classList\.toggle\([`"']inked[`"']/,
  },
  {
    route: "glossary/index.html",
    dir: "/glossary/",
    current: "Glossary",
    trail: [
      ["Vellum", "/"],
      ["The Glossary", "/glossary/"],
    ],
    room: "The Glossary",
    title: "The Glossary · Vellum",
    ogTitle: "The Glossary · Vellum",
    description:
      "A glossary of the cartography, heraldry, seamanship, and geography vocabulary printed on Vellum's charts, in its gazetteer, its voyage journal, and across its realm names.",
    tagline: "the words on the charts",
    pageScript: /classList\.toggle\([`"']inked[`"']/,
  },
  {
    route: "primer/index.html",
    dir: "/primer/",
    current: "Primer",
    trail: [
      ["Vellum", "/"],
      ["The Primer", "/primer/"],
    ],
    also: ["Questions & Answers", "/faq/"],
    room: "The Primer",
    title: "The Primer · Vellum",
    ogTitle: "The Primer · Vellum",
    description:
      "Learn every room of Vellum one small step at a time: each step opens its room already set for it, so you may begin anywhere.",
    tagline: "every room, one small step at a time",
    pageScript: /classList\.toggle\([`"']inked[`"']/,
    ownScript: /vellum\.primer\.v1/,
  },
  {
    route: "explorer/index.html",
    dir: "/explorer/",
    current: "Explorer",
    trail: [
      ["Vellum", "/"],
      ["The Explorer", "/explorer/"],
    ],
    room: "The Explorer",
    title: "The Explorer · Vellum",
    ogTitle: "The Explorer · Vellum",
    description: "Generate procedural fantasy maps in your browser. Every seed is a world.",
    tagline: "every seed is a world, draw one",
    scriptSrc: "./app.bundle.js",
    chartRoom: true,
  },
  {
    route: "writing-room/index.html",
    dir: "/writing-room/",
    current: "Writing Room",
    trail: [
      ["Vellum", "/"],
      ["The Writing Room", "/writing-room/"],
    ],
    room: "The Writing Room",
    title: "The Writing Room · Vellum",
    ogTitle: "The Writing Room · Vellum",
    description:
      "Write a sentence and Vellum founds a world from it, in your browser. The same sentence founds the same world, forever.",
    tagline: "every sentence is a world, write one",
    scriptSrc: "./app.bundle.js",
    chartRoom: true,
  },
  {
    route: "print-room/index.html",
    dir: "/print-room/",
    current: "Print Room",
    trail: [
      ["Vellum", "/"],
      ["The Print Room", "/print-room/"],
    ],
    room: "The Print Room",
    title: "The Print Room · Vellum",
    ogTitle: "The Print Room · Vellum",
    description:
      "The atelier's print room: bring a world in from the Explorer or call up a seed by number, pull a proof, and take the chart home.",
    tagline: "take a world home",
    scriptSrc: "./app.bundle.js",
    chartRoom: true,
  },
  {
    route: "explorer/portfolio/index.html",
    dir: "/explorer/portfolio/",
    trail: [
      ["Vellum", "/"],
      ["The Explorer", "/explorer/"],
      ["The Portfolio", "/explorer/portfolio/"],
    ],
    room: "The Portfolio",
    title: "The Portfolio · Vellum",
    ogTitle: "The Portfolio · Vellum",
    description:
      "The atelier's portfolio: the regional surveys you gathered at the Chart Table, drafted again from the numbers in their margins and taken home one engraving at a time.",
    tagline: "the sheets you laid on the table, taken home",
    scriptSrc: "./app.bundle.js",
    chartRoom: true,
  },
  {
    route: "reading-room/index.html",
    dir: "/reading-room/",
    current: "Reading Room",
    trail: [
      ["Vellum", "/"],
      ["The Reading Room", "/reading-room/"],
    ],
    room: "The Reading Room",
    title: "The Reading Room · Vellum",
    ogTitle: "The Reading Room · Vellum",
    description:
      "The atelier's reading room: sit with any seed's world and watch its founding voyage flow into its recorded ages on one continuous timeline.",
    tagline: "watch a world live",
    scriptSrc: "./app.bundle.js",
    chartRoom: true,
  },
  {
    route: "seed-of-the-day/index.html",
    dir: "/seed-of-the-day/",
    current: "Today",
    trail: [
      ["Vellum", "/"],
      ["The Seed of the Day", "/seed-of-the-day/"],
    ],
    room: "The Seed of the Day",
    title: "The Seed of the Day · Vellum",
    ogTitle: "The Seed of the Day · Vellum",
    description:
      "A new procedural world every day: today's date is the seed, drawn as an antique chart with a line from its gazetteer. Same day, same world, everywhere.",
    ogDescription:
      "A new procedural world every day: today's date is the seed, drawn as an antique chart with a line from its gazetteer.",
    tagline: "today's date is the seed",
    scriptSrc: "app.bundle.js",
    chartRoom: true,
  },
  {
    route: "prospect/index.html",
    dir: "/prospect/",
    trail: [
      ["Vellum", "/"],
      ["The Explorer", "/explorer/"],
      ["The Prospect", "/prospect/"],
    ],
    also: ["The Reading Room", "/reading-room/"],
    room: "The Prospect",
    title: "The Prospect · Vellum",
    ogTitle: "The Prospect · Vellum",
    description:
      "Any settlement's engraved townscape plate: the second camera beside the chart, drawn side-on from the place's own ground.",
    tagline: "the second camera",
    scriptSrc: "./app.bundle.js",
    chartRoom: true,
  },
  {
    route: "ribbon/index.html",
    dir: "/ribbon/",
    trail: [
      ["Vellum", "/"],
      ["The Explorer", "/explorer/"],
      ["The Wayfarer's Ribbon", "/ribbon/"],
    ],
    room: "The Wayfarer's Ribbon",
    title: "The Wayfarer's Ribbon · Vellum",
    ogTitle: "The Wayfarer's Ribbon · Vellum",
    description:
      "Any road journey unrolled as an itinerary strip chart: the way drawn league by league up the scroll, with a compass turning to keep true north.",
    tagline: "the road, unrolled",
    scriptSrc: "./app.bundle.js",
    chartRoom: true,
  },
  {
    route: "gallery/index.html",
    dir: "/gallery/",
    current: "Gallery",
    trail: [
      ["Vellum", "/"],
      ["The Gallery", "/gallery/"],
    ],
    room: "The Gallery",
    title: "The Gallery · Vellum",
    ogTitle: "The Gallery · Vellum",
    description: "A contact sheet of twelve imaginary worlds, drawn by Vellum as antique charts and hung for viewing.",
    tagline: "a dozen worlds, hung for viewing",
    scriptSrc: "./app.bundle.js",
    chartRoom: true,
  },
  {
    route: "specimen/index.html",
    dir: "/specimen/",
    room: "The Specimen Book",
    title: "The Specimen Book · Vellum",
    ogTitle: "The Specimen Book · Vellum",
    description:
      "The Atelier Kit's specimen book: every piece of the room furniture at its seat, in every state, for the closing review's eye.",
    tagline: "the kit, every piece in every state",
    scriptSrc: "./app.bundle.js",
    chartRoom: true,
    noindex: true,
  },
];

const rendered = new Map<string, string>();

before(
  async () => {
    await rm(outDir, { recursive: true, force: true });
    // Clean the generated trees so the dist-audit test sees a deploy-fresh checkout, not stale local files.
    await cleanGenerated(root(GENERATED));
    const { build } = await import("astro");
    await build({ root: root(""), outDir, logLevel: "error" });
    for (const page of PAGES) {
      const path = join(outDir, page.route);
      if (existsSync(path)) rendered.set(page.route, readFileSync(path, "utf8"));
    }
  },
  { timeout: 180_000 },
);

const page = (route: string) => {
  const html = rendered.get(route);
  assert.ok(html, `${route} should have been rendered by astro build`);
  return html;
};

/** A page with the shell's sitewide binder and its visit counter taken out, so a count is of the page's OWN scripts (Issue #483, Issue #1550). */
const ownScripts = (p: PageSpec) => page(p.route).replace(SHELL_SCRIPT, "").replace(visitCounter(p.dir), "");

const headOf = (html: string) => {
  const m = html.match(/<head>([\s\S]*?)<\/head>/);
  assert.ok(m, "the page should have a <head>");
  return m[1]!;
};

const metaContent = (head: string, attr: "name" | "property", key: string) => {
  const m = head.match(new RegExp(`<meta ${attr}="${key.replace(/[:]/g, "[:]")}" content="([^"]*)"`));
  return m ? decode(m[1]!) : undefined;
};

test("astro build emits every page in directory form", () => {
  for (const p of PAGES) {
    assert.ok(rendered.has(p.route), `astro build should emit ${p.route}`);
  }
  assert.match(page("index.html"), /^<!doctype html>/i, "the page should open with the doctype");
});

test("astro.config keeps the contractual shape (site, trailing slash, no fingerprinting knobs)", async () => {
  const config = (await import("../../astro.config.ts")).default;
  assert.equal(config.site, "https://www.vellumworlds.com", "site drives og:url and must stay the custom domain");
  assert.equal(config.trailingSlash, "always", "every internal URL is trailing-slash directory form");
  assert.equal(
    config.compressHTML,
    false,
    "the migrated pages' markup must stay unminified (near-verbatim discipline)",
  );
  assert.equal(
    config.build?.inlineStylesheets,
    "always",
    "a style Astro processes must inline, never a fingerprinted file",
  );
  assert.ok(!("base" in config), "base must stay the default '/' (root-absolute assets break otherwise)");
  assert.ok(!("outDir" in config), "outDir must stay the default ./dist (deploy.yml uploads path: dist)");
});

test("each rendered head carries the canonical meta with the ratified prop fan-out", () => {
  for (const p of PAGES) {
    const head = headOf(page(p.route));
    const title = head.match(/<title>([\s\S]*?)<\/title>/);
    assert.ok(title, `${p.route} should have a <title>`);
    assert.equal(decode(title[1]!), p.title, `${p.route} title`);

    for (const [attr, key, want] of [
      ["name", "viewport", "width=1024"],
      ["name", "description", p.description],
      ["property", "og:description", p.ogDescription ?? p.description],
      ["name", "twitter:description", p.ogDescription ?? p.description],
      ["property", "og:title", p.ogTitle],
      ["name", "twitter:title", p.ogTitle],
      ["property", "og:url", `https://www.vellumworlds.com${p.dir}`],
      ["property", "og:type", "website"],
      ["property", "og:site_name", "Vellum"],
      ["property", "og:image", "https://www.vellumworlds.com/og.png"],
      ["property", "og:image:width", "1200"],
      ["property", "og:image:height", "630"],
      [
        "property",
        "og:image:alt",
        "The Vellum wordmark and a compass rose on a dark walnut ground, with the chart of seed 42 faint behind.",
      ],
      ["name", "twitter:card", "summary_large_image"],
      ["name", "twitter:image", "https://www.vellumworlds.com/og.png"],
      [
        "name",
        "twitter:image:alt",
        "The Vellum wordmark and a compass rose on a dark walnut ground, with the chart of seed 42 faint behind.",
      ],
    ] as const) {
      assert.equal(metaContent(head, attr, key), want, `${p.route} ${attr}=${key}`);
    }

    assert.ok(
      head.includes('<link rel="icon" type="image/svg+xml" href="/favicon.svg">'),
      `${p.route} should keep the favicon link`,
    );
    assert.ok(
      head.includes('<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">'),
      `${p.route} should carry the touch icon link (#489)`,
    );
    const fonts = head.indexOf('<link rel="stylesheet" href="/shared/fonts.css">');
    const motion = head.indexOf('<link rel="stylesheet" href="/shared/motion.css">');
    const pageCss = head.indexOf('<link rel="stylesheet" href="index.css">');
    assert.ok(fonts >= 0 && motion > fonts && pageCss > motion, `${p.route} stylesheet links keep today's order`);
  }
});

test("every built head links /shared/shell.css last of its stylesheets, the place the layout's inline style held, so a page rule still needs higher specificity to override the shell (handbook/specs/cascade-traps.md)", () => {
  for (const p of PAGES) {
    const html = page(p.route);
    const links = [...html.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/g)]
      .map((m) => ({ at: m.index, href: /\bhref="([^"]+)"/.exec(m[0])?.[1] }))
      .filter((l) => l.href !== "home-noscript.css");
    assert.ok(
      links.some((l) => l.href === "index.css"),
      `${p.route} links its own sheet`,
    );
    const shell = links.at(-1);
    assert.equal(
      shell?.href,
      "/shared/shell.css",
      `${p.route} links /shared/shell.css after every other stylesheet in the page`,
    );
    assert.ok(shell.at < html.indexOf("</head>"), `${p.route} links /shared/shell.css in its head`);
    assert.equal(html.indexOf("<style", shell.at), -1, `${p.route} carries no <style> after /shared/shell.css`);
  }
});

const stylesheetsOf = (html: string): string[] =>
  [...html.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/g)].map((m) => /\bhref="([^"]+)"/.exec(m[0])?.[1] ?? "");

// A stage whose sheet stands in it, ahead of the gesture box; Today's sheet stands inside its transform target, behind it.
const sheetStandsInStage = (html: string): boolean => {
  const at = html.indexOf('<div class="stage">');
  const sheet = html.indexOf('id="sheet"', at);
  const viewport = html.indexOf('id="map-viewport"', at);
  return at !== -1 && sheet !== -1 && viewport !== -1 && sheet < viewport;
};

const SHARED_ROOM_SHEETS: ReadonlyArray<readonly [string, (p: PageSpec) => boolean, readonly string[]]> = [
  [
    "/shared/chart-stage.css",
    (p) => sheetStandsInStage(page(p.route)),
    [
      "explorer/index.html",
      "writing-room/index.html",
      "print-room/index.html",
      "explorer/portfolio/index.html",
      "reading-room/index.html",
      "prospect/index.html",
      "ribbon/index.html",
      "specimen/index.html",
    ],
  ],
  [
    "/shared/document-room.css",
    (p) => p.pageScript !== undefined,
    ["faq/index.html", "glossary/index.html", "primer/index.html"],
  ],
];

test("the chart rooms whose sheet stands in their stage link /shared/chart-stage.css, and the document rooms /shared/document-room.css, each the shared sheet just before the page's own, no other page links either, and the build serves both (Issue #1013)", () => {
  for (const [href, wears, roster] of SHARED_ROOM_SHEETS) {
    const wearers = PAGES.filter(wears).map((p) => p.route);
    assert.deepEqual(wearers, roster, `${href} is worn by exactly the pages that stand the dress's element`);
    for (const p of PAGES) {
      const links = stylesheetsOf(page(p.route));
      const own = links.indexOf("index.css");
      assert.notEqual(own, -1, `${p.route} links its own sheet`);
      if (wearers.includes(p.route)) {
        assert.equal(links[own - 1], href, `${p.route} links ${href} as the shared sheet just before its own`);
      } else {
        assert.ok(!links.includes(href), `${p.route} links no ${href}`);
      }
    }
    assert.ok(existsSync(join(outDir, href)), `the build serves ${href}`);
  }
});

test("no head member arrives beyond the canonical set (nothing injected, nothing invented)", () => {
  const expectedMeta = new Set([
    "charset",
    "name:viewport",
    "name:description",
    "name:twitter:card",
    "name:twitter:title",
    "name:twitter:description",
    "name:twitter:image",
    "name:twitter:image:alt",
    "property:og:type",
    "property:og:site_name",
    "property:og:url",
    "property:og:title",
    "property:og:description",
    "property:og:image",
    "property:og:image:width",
    "property:og:image:height",
    "property:og:image:alt",
  ]);
  for (const p of PAGES) {
    const head = headOf(page(p.route));
    const seen = [...head.matchAll(/<meta\s+([^>]*?)\/?>/g)].map(([, attrs]) => {
      if (/charset=/.test(attrs!)) return "charset";
      const m = attrs!.match(/(name|property)="([^"]+)"/);
      return m ? `${m[1]}:${m[2]}` : `unrecognized: ${attrs}`;
    });
    const expected = new Set([...expectedMeta, ...(p.noindex ? ["name:robots"] : [])]);
    assert.deepEqual(
      new Set(seen),
      expected,
      `${p.route} meta set should be exactly the canonical one${p.noindex ? " plus robots noindex (#465)" : ""}`,
    );
    assert.equal(seen.length, expected.size, `${p.route} should carry no duplicate meta`);
    assert.ok(
      !/<link(?![^>]*(?:rel="icon"|rel="apple-touch-icon"|rel="stylesheet"|rel="prefetch"))/.test(head),
      `${p.route} has only icon/apple-touch-icon/stylesheet/prefetch links`,
    );
    assert.ok(!head.includes("canonical"), "no canonical tags exist today and the layout must not invent them");
  }
});

test("the canonical nav renders the typed items flat, root-absolute, one aria-current span (#461 ruling 1)", () => {
  assert.deepEqual(
    NAV_ITEMS.map((i) => i.label),
    ["Today", "Explorer", "Writing Room", "Reading Room", "Print Room", "Gallery", "Primer", "Q & A", "Glossary"],
    "the Running Head six (#268) plus the Reading Room (#221), seated beside the Explorer it watches, the Writing Room (Issue #393), seated after the Explorer, and the Primer (Issue #1155), seated before Q & A",
  );
  for (const item of NAV_ITEMS) {
    assert.match(item.href, /^\/([a-z0-9-]+\/)*$/, `${item.label} href must be root-absolute directory form`);
  }
  assert.ok(!NAV_ITEMS.some((i) => i.href === "/"), "there is no Home item: the wordmark carries the home link");
  // The Fell SC cut sets the small caps, so nav labels stay mixed-case strings.
  for (const item of NAV_ITEMS) {
    assert.doesNotMatch(item.label, /[A-Z]{2,}/, `${item.label} must not be hand-uppercased`);
  }
  for (const p of PAGES) {
    const html = page(p.route);
    const navs = [...html.matchAll(/<nav class="rooms" aria-label="The rooms">([\s\S]*?)<\/nav>/g)];
    assert.equal(navs.length, 1, `${p.route} should have exactly one rooms nav (semantic <nav>)`);
    const nav = navs[0]![1]!;

    const parts = [...nav.matchAll(/<a href="([^"]+)">([^<]+)<\/a>|<span aria-current="page">([^<]+)<\/span>/g)];
    assert.deepEqual(
      parts.map((m) => decode(m[2] ?? m[3]!)),
      NAV_ITEMS.map((i) => i.label),
      `${p.route} nav renders every item in NAV_ITEMS order`,
    );
    for (const m of parts) {
      if (m[2] !== undefined) {
        const item = NAV_ITEMS.find((i) => i.label === decode(m[2]!));
        assert.equal(m[1], item?.href, `${p.route} nav link ${m[2]} uses the root-absolute href`);
      }
    }
    const currents = parts.filter((m) => m[3] !== undefined);
    assert.deepEqual(
      currents.map((m) => decode(m[3]!)),
      p.current ? [p.current] : [],
      p.current
        ? `${p.route} marks exactly its own page aria-current, as an unlinked span (brightened AND underlined, never color alone)`
        : `${p.route} is not a nav item, so no aria-current`,
    );
    assert.ok(!nav.includes("manicule"), `${p.route}: the manicule retired with the folio band (#461 ruling 1)`);
    const seps = nav.split('<span class="sep" aria-hidden="true">').length - 1;
    assert.equal(seps, NAV_ITEMS.length - 1, `${p.route} items are dotted apart by hidden separator spans`);
  }
});

const TRAIL = /<div class="where"><nav class="trail" aria-label="Where you are">([\s\S]*?)<\/nav>([\s\S]*?)<\/div>/g;
const SEGMENT = /<a href="([^"]+)">([^<]+)<\/a>|<span (aria-current="page"|class="here")>([^<]+)<\/span>/g;
const WAY = /<span class="way" aria-hidden="true">[^<]*<\/span><wbr>/g;

test("the trail names the path from Vellum to the page on every page in the tree and on no other, every segment a link but the page's own, which is its room (Issue #668)", () => {
  for (const p of PAGES) {
    const html = page(p.route);
    const trails = [...html.matchAll(TRAIL)];
    if (!p.trail) {
      assert.equal(trails.length, 0, `${p.route} has no seat in the tree, so it draws no trail`);
      for (const piece of ['class="where"', 'class="trail"', 'class="also"'])
        assert.ok(!html.includes(piece), `${p.route} carries no ${piece}`);
      continue;
    }
    assert.equal(trails.length, 1, `${p.route} draws exactly one trail`);
    const [whole, inner = ""] = trails[0]!;
    const navEnd = html.indexOf("</nav>", html.indexOf('<nav class="rooms"'));
    assert.notEqual(navEnd, -1, `${p.route} has its rooms nav`);
    assert.ok(
      html.indexOf(whole) > navEnd && html.indexOf(whole) < html.indexOf("</header>"),
      `${p.route} seats the trail in the cluster after the rooms nav and outside it, so the doors reads never meet it`,
    );
    const segments = [...inner.matchAll(SEGMENT)];
    assert.equal(
      inner.replace(SEGMENT, "").replace(WAY, ""),
      "",
      `${p.route}'s trail holds segments and hidden way-marks and nothing else: ${inner}`,
    );
    assert.equal(
      inner.split('<span class="way" aria-hidden="true">').length - 1,
      segments.length - 1,
      `${p.route}'s segments are parted by hidden way-marks`,
    );
    assert.deepEqual(
      segments.map((m) => [decode(m[2] ?? m[4]!), m[1] ?? p.dir]),
      p.trail,
      `${p.route}'s trail, root-absolute`,
    );
    assert.ok(
      segments.slice(0, -1).every((m) => m[1] !== undefined),
      `${p.route}: every segment above the page is a link`,
    );
    const last = segments.at(-1)!;
    assert.equal(last[1], undefined, `${p.route}: the page you stand on is not somewhere to go`);
    assert.equal(
      last[3],
      p.current ? 'class="here"' : 'aria-current="page"',
      `${p.route}: the trail carries the page mark exactly when the nav does not`,
    );
    assert.equal(decode(last[4]!), p.room, `${p.route}: the trail ends at the page's own room`);
  }
});

test("the alias line: the Prospect alone says where else it is reached from, as one link under its trail (Issue #668)", () => {
  for (const p of PAGES.filter((q) => q.trail)) {
    const tail = [...page(p.route).matchAll(TRAIL)][0]?.[2]?.replace(
      /^<details class="atelier-fold">[\s\S]*?<\/details>/,
      "",
    );
    assert.notEqual(tail, undefined, `${p.route} draws its trail`);
    if (!p.also) {
      assert.equal(tail, "", `${p.route} is reached from nowhere else`);
      continue;
    }
    const m = tail!.match(/^<p class="also">[^<]*<a href="([^"]+)">([^<]+)<\/a><\/p>$/);
    assert.ok(m, `${p.route} carries one alias line holding one link: ${tail}`);
    assert.deepEqual([decode(m[2]!), m[1]], p.also, `${p.route}'s alias line names the room it is also reached from`);
  }
});

const FOLD = /<details class="atelier-fold">([\s\S]*?)<\/details>/g;
const PLACE_LINK = /<a href="([^"]+)" class="place [a-z]+">/g;

test("the chart of the atelier rides every page's head cluster: its fold at the trail's end where the page has a trail and under the nav where it has none, its press reading 'the chart of the atelier', every place a link to its route but the page's own, which carries the pin, the Specimen with every place a link and no pin, and no page mark inside it (Issue #671)", () => {
  for (const p of PAGES) {
    const html = page(p.route);
    const folds = [...html.matchAll(FOLD)];
    assert.equal(folds.length, 1, `${p.route} carries exactly one chart of the atelier`);
    const [whole, inner = ""] = folds[0]!;
    const at = html.indexOf(whole);
    if (p.trail) {
      const trailEnd = html.indexOf("</nav>", html.indexOf('<nav class="trail"')) + "</nav>".length;
      assert.equal(at, trailEnd, `${p.route} seats the fold right after the trail, at the end of its line`);
    } else {
      const navEnd = html.indexOf("</nav>", html.indexOf('<nav class="rooms"'));
      assert.ok(
        at > navEnd && at < html.indexOf("</header>"),
        `${p.route} has no trail, so the fold takes its own line under the nav, inside the cluster`,
      );
    }
    assert.ok(
      inner.includes('<summary class="atelier-press">the chart of the atelier</summary>'),
      `${p.route}: the press reads 'the chart of the atelier'`,
    );
    const links = [...inner.matchAll(PLACE_LINK)].map((m) => m[1]).sort();
    assert.deepEqual(
      links,
      Object.keys(PLACES)
        .filter((r) => r !== p.dir)
        .sort(),
      `${p.route}: every place but the page's own is a link to its route`,
    );
    const here = [...inner.matchAll(/<g class="place [a-z]+ here">/g)];
    assert.equal(
      here.length,
      p.dir in PLACES ? 1 : 0,
      `${p.route}: the pin stands on the page's own place, if it has one`,
    );
    if (here.length > 0) {
      const cx = inner.slice(inner.indexOf(here[0]![0])).match(/cx="([^"]*)"/);
      assert.equal(cx?.[1], String(PLACES[p.dir]!.x), `${p.route}: the pin is drawn on its own place`);
    }
    assert.equal(
      inner.split('<g class="you">').length - 1,
      here.length,
      `${p.route}: 'you are here' accompanies the pin`,
    );
    assert.ok(!inner.includes("aria-current"), `${p.route}: the chart carries no page mark`);
  }
});

test("one page mark per page across nav and trail: one on every page in the tree, none on home or the Specimen (Issue #668)", () => {
  for (const p of PAGES) {
    const marks = page(p.route).match(/<[a-z]+\b[^>]*\saria-current="page"/g) ?? [];
    assert.equal(marks.length, p.trail ? 1 : 0, `${p.route} carries ${marks.length} page marks`);
  }
});

// Astro entity-encodes text expressions: & and apostrophes arrive escaped.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/'/g, "&#39;");

function assertRoomOrHomeHead(html: string, p: PageSpec): void {
  if (p.room) {
    assert.ok(
      html.includes(`<h1 class="room-name">${esc(p.room)}</h1>`),
      `${p.route} names its room as the page's h1, standing in the page (#288, re-ratified at #461)`,
    );
    assert.ok(
      html.includes(`<p class="room-tagline">${esc(p.tagline)}</p>`),
      `${p.route} keeps its flourish line under the room name`,
    );
    assert.equal(
      html.includes('<div class="band" aria-hidden="true">'),
      p.chartRoom !== true,
      p.chartRoom
        ? `${p.route} is a chart room: the chart runs under the cluster with no band (#462 ruling 7)`
        : `${p.route} reserves the walnut band the cluster stands on (#461 ruling 5)`,
    );
  } else {
    // Match the markup form, not the bare class: the shell css mentions .room-name on every page.
    assert.ok(!html.includes('<h1 class="room-name">'), `${p.route} is home: the atelier is not a room`);
    assert.ok(
      !html.includes('class="band"'),
      `${p.route} is home: the full-bleed stage needs no band (nothing scrolls beneath the cluster)`,
    );
  }
}

test("the head cluster: wordmark, the atelier tagline, then the rooms nav, fixed on the deep (#461 ruling 1)", () => {
  for (const p of PAGES) {
    const html = page(p.route);
    assert.ok(
      html.includes('<a href="/">Vellum</a>'),
      `${p.route} wordmark must be the home link on every page, home included (mixed case: Fell SC sets the small caps)`,
    );
    assertRoomOrHomeHead(html, p);
    assert.ok(
      html.includes('<p class="tagline">an atelier of imaginary cartography</p>'),
      `${p.route} carries the atelier tagline in the cluster`,
    );
    const [head, tag, nav] = ['<header class="chrome">', 'class="tagline"', '<nav class="rooms"'].map((m) =>
      html.indexOf(m),
    ) as [number, number, number];
    assert.ok(
      head > -1 && head < tag && tag < nav,
      `${p.route} keeps the cluster order: wordmark head, tagline, rooms nav`,
    );
    for (const gone of ['class="running-head"', 'class="head-rule"', 'class="topnav"']) {
      assert.ok(!html.includes(gone), `${p.route}: the folio ${gone} retired with the cluster (#461)`);
    }
  }
  for (const gone of ['class="lede"', 'class="seedline"', 'class="cartouche"', 'class="banners"', 'class="grid3"']) {
    assert.ok(
      !page("index.html").includes(gone),
      `home retired its ${gone} section (#289 hero, then the #470 below-stage removals)`,
    );
  }
});

const DESK_ROOMS: readonly string[] = [
  "faq/index.html",
  "glossary/index.html",
  "gallery/index.html",
  "primer/index.html",
];

function roomHeadingStands(route: string, room: string, html: string, firstHeading: number): void {
  const [headClose, mainOpen, mainClose] = [html.indexOf("</header>"), html.search(/<main\b/), html.indexOf("</main>")];
  assert.ok(
    headClose > -1 && mainOpen > headClose && mainClose > mainOpen,
    `${route} renders the head cluster, then <main>`,
  );
  const desk = html.includes('<div class="desk-layer on">');
  assert.equal(
    desk,
    DESK_ROOMS.includes(route),
    `${route} ${desk ? "seats" : "does not seat"} pieces in the desk layer`,
  );
  const folioOpen = html.lastIndexOf("<div", firstHeading);
  const folio = html.slice(folioOpen, html.indexOf(">", folioOpen) + 1);
  assert.ok(folioOpen > -1 && folio.includes("folio-room"), `${route} opens its room folio just before its h1`);
  if (desk) {
    assert.ok(
      firstHeading > headClose && firstHeading < mainOpen,
      `${route} stands its h1 in the desk layer, after the head cluster and before <main> (Issue #762 call CC20)`,
    );
    assert.ok(
      folio.includes('role="region"') && folio.includes(`aria-label="${esc(room)}"`),
      `${route} stands its h1 in a region named for the room, a landmark of its own (Alex, 2026-10-06, Issue #762 issuecomment-6019508051)`,
    );
  } else {
    assert.ok(
      firstHeading > mainOpen && firstHeading < mainClose,
      `${route} keeps its h1 standing in the page (inside <main>)`,
    );
    assert.ok(
      !folio.includes('role="region"'),
      `${route} keeps its folio a plain corner, the page's own landmark around it`,
    );
  }
}

test("every page's h1 names the page: the room on room pages, the wordmark on home (#288)", () => {
  const decodeAll = (s: string) => decode(s.replace(/<[^>]*>/g, ""));
  for (const p of PAGES) {
    const html = page(p.route);
    const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
    assert.equal(h1s.length, 1, `${p.route} has exactly one h1`);
    assert.equal(
      normalize(decodeAll(h1s[0]![1]!)),
      p.room ?? "Vellum",
      `${p.route} h1 must name the page itself, not the masthead`,
    );

    const firstHeading = html.search(/<h[1-6]\b/);
    assert.equal(firstHeading, html.search(/<h1\b/), `${p.route} h1 is the first heading on the page`);
    if (p.room) {
      roomHeadingStands(p.route, p.room, html, firstHeading);
    } else {
      const [headOpen, headClose] = [html.indexOf('<header class="chrome">'), html.indexOf("</header>")];
      assert.ok(
        headOpen > -1 && firstHeading > headOpen && firstHeading < headClose,
        `${p.route} is home: the wordmark h1 lives in the cluster`,
      );
    }
  }

  for (const p of PAGES) {
    const html = page(p.route);
    const tag = p.room ? "p" : "h1";
    assert.ok(
      html.includes(`<${tag} class="wordmark"><a href="/">Vellum</a></${tag}>`),
      `${p.route} carries the wordmark as a <${tag} class="wordmark">`,
    );
  }
});

test("the footer is constant and appears exactly once per page; a chart room alone has none (#462 ruling 9)", () => {
  for (const p of PAGES) {
    const footers = [...page(p.route).matchAll(/<footer>([\s\S]*?)<\/footer>/g)];
    if (p.chartRoom) {
      assert.equal(footers.length, 0, `${p.route} is a chart room: the bottom band is the legend row's`);
      continue;
    }
    assert.equal(footers.length, 1, `${p.route} has exactly one footer`);
    assert.equal(normalize(footers[0]![1]!), "Vellum · an atelier of imaginary cartography");
  }
});

test("the body skeleton pins the shell order: band, cluster, main, footer on the deep, the desk notice (#461, Issue #761)", () => {
  const NOTICE = String.raw`<aside class="desk-notice" aria-label="A note on screen size">[\s\S]*?<button type="button" class="dn-go">Continue anyway</button>\s*</aside>`;
  for (const p of PAGES) {
    const html = page(p.route);
    if (p.chartRoom) {
      assert.match(
        html,
        /<body class="room chart-room">\s*<div class="desk-layer(?: on)?">\s*<header class="chrome">/,
        `${p.route} is a chart room: no band, the cluster floats over the chart`,
      );
      assert.match(
        html,
        new RegExp(String.raw`</main>\s*${NOTICE}\s*<script type="module">[\s\S]*?</script>\s*</body>\s*</html>\s*$`),
        `${p.route} must close main, then the desk notice, then the shell's own script, then body and html with nothing after: no footer on a chart room`,
      );
      continue;
    }
    if (p.room) {
      assert.match(
        html,
        /<body class="room">\s*(?:<script type="module">[\s\S]*?<\/script>\s*)?<div class="desk-layer on">\s*<div class="band" aria-hidden="true"><\/div>\s*<header class="chrome">/,
        `${p.route} body must open body.room > the desk layer > band > cluster, after at most the deferred script of a piece the desk slot seats`,
      );
    } else {
      assert.match(
        html,
        /<body>\s*<header class="chrome">/,
        `${p.route} is home: no band, the cluster floats on the stage`,
      );
    }
    assert.match(
      html,
      new RegExp(
        String.raw`</main>\s*<footer>[\s\S]*?</footer>\s*${NOTICE}\s*<script type="module">[\s\S]*?</script>\s*</body>\s*</html>\s*$`,
      ),
      `${p.route} must close main, then the footer on the deep, then the desk notice, then the shell's own script, then body and html with nothing after`,
    );
  }
});

test("the shell's own script rides every page, inlined by Astro rather than emitted as a file (#483 ruling, option 1)", () => {
  // The chunk is under the inline limit astro.config.ts sets, so Astro inlines it; "the deploy artifact serves no raw app source" below reds if it ever crosses.
  for (const p of PAGES) {
    const html = page(p.route);
    const shell = html.match(SHELL_SCRIPT);
    assert.ok(
      shell,
      `${p.route} carries the shell's script: the top row and the desk notice are the same on every page`,
    );
    assert.ok(
      html.indexOf(shell[0]) > html.indexOf(p.chartRoom ? "</main>" : "</footer>"),
      `${p.route} runs it last, after everything it binds`,
    );
  }
});

function checkInlineScriptOrder(p: PageSpec, html: string): void {
  if (p.prePaintScript !== undefined) {
    assert.ok(html.includes(p.prePaintScript), `${p.route} carries the pre-paint veil script (${p.prePaintScript})`);
    assert.ok(
      html.indexOf(p.prePaintScript) < html.indexOf('class="landfall"'),
      `${p.route}'s pre-paint script parses before the stage, so first paint wears the veil`,
    );
  }
  assert.ok(
    html.indexOf("<script") < html.indexOf("<footer>"),
    `${p.route} script renders inside <main>, before the footer`,
  );
}

test("each app page keeps its bundle-twin module script, rendered verbatim inside <main>", () => {
  for (const p of PAGES) {
    const tag = `<script type="module" src="${p.scriptSrc}"></script>`;
    if (p.pageScript !== undefined) {
      const html = ownScripts(p);
      const scripts = [...html.matchAll(/<script\b[^>]*>/g)].map((m) => m[0]);
      assert.deepEqual(
        scripts,
        ['<script type="module">', ...(p.ownScript === undefined ? [] : ['<script type="module">'])],
        `${p.route} carries exactly its index script${p.ownScript === undefined ? "" : " and its own"}, inlined by Astro`,
      );
      assert.match(html, p.pageScript, `${p.route}'s script binds the index`);
      if (p.ownScript !== undefined) assert.match(html, p.ownScript, `${p.route}'s own script is the page's`);
      assert.ok(
        html.indexOf("<script") < html.indexOf("<footer>"),
        `${p.route} script renders inside <main>, before the footer`,
      );
      continue;
    }
    if (p.scriptSrc === undefined && p.inlineScript === undefined) {
      assert.ok(!ownScripts(p).includes("<script"), `${p.route} is a content page and ships no script of its own`);
      continue;
    }
    const html = ownScripts(p);
    if (p.inlineScript !== undefined) {
      const scripts = [...html.matchAll(/<script\b/g)];
      const expected = (p.scriptSrc === undefined ? 1 : 2) + (p.prePaintScript === undefined ? 0 : 1);
      assert.equal(scripts.length, expected, `${p.route} carries exactly ${expected} script(s)`);
      assert.ok(html.includes(p.inlineScript), `${p.route} script targets ${p.inlineScript}`);
      checkInlineScriptOrder(p, html);
      if (p.scriptSrc === undefined) {
        assert.ok(!html.includes('type="module"'), `${p.route} ships no module bundle, only the inline intercept`);
        continue;
      }
    }
    assert.ok(html.includes(tag), `${p.route} should load its bundle twin via ${tag}`);
    assert.ok(
      html.indexOf(tag) < html.indexOf(p.chartRoom ? "</main>" : "<footer>"),
      `${p.route} script renders inside <main>`,
    );
    assert.doesNotMatch(html, /src="(\.\/)?app\.js"/, `${p.route} must not load the raw ESM entry`);
  }
});

// Measured 2026-09-02 against the Issue #464 build: home, the FAQ, the Gallery, the Glossary and the atlas byte-identical; the Print Room, the Reading Room and Today identical after collapsing whitespace between tags; the Prospect and the Ribbon the same plus one apostrophe entity each (Astro escapes a prop's text); the Explorer the same plus data-zoom on its three presses, which nothing on that page reads.
const KIT_FOG = '<div class="fog a" aria-hidden="true"></div><div class="fog b" aria-hidden="true"></div>';
const KIT_VIGNETTES =
  '<div class="vignette top" aria-hidden="true"></div><div class="vignette bottom" aria-hidden="true"></div>';
const EXPLORER_HOLD =
  '<button id="zoom-hold" class="zoom-btn hold-btn" type="button" aria-pressed="false" aria-label="Hold the sheet">&#9875;&#65038;</button>';
const EXPLORER_LOUPE =
  '<button id="zoom-loupe" class="zoom-btn loupe-btn" type="button" aria-pressed="false" aria-label="The loupe"><span class="loupe-glyph" aria-hidden="true"></span></button>';
const KIT_GLASS = (
  id: string,
  presses: string,
) => `<div class="chrome corner br zoomery"${id} role="group" aria-label="Camera">
  <button id="zoom-touch" class="zoom-btn touch-btn" type="button" aria-pressed="false" aria-label="The chart in hand" hidden>&#9758;</button>${presses}
  <button id="zoom-in" class="zoom-btn" type="button" data-zoom="in" aria-label="Draw nearer">+</button>
  <button id="zoom-out" class="zoom-btn" type="button" data-zoom="out" aria-label="Stand off">&minus;</button>
  <button id="zoom-reset" class="zoom-btn" type="button" data-zoom="fit" aria-label="The whole sheet">&#8962;</button>
</div>`;
const KIT_STAGE = (label: string) =>
  `<div class="stage">\n  <div class="sheet" id="sheet"><div id="map-viewport" tabindex="0" role="application" aria-label="${label}"><div id="map">`;
const STAGES: ReadonlyArray<readonly [string, string]> = [
  ["print-room/index.html", "The proof. Arrow keys pan, plus and minus keys zoom, 0 shows the full sheet."],
  ["prospect/index.html", "The plate. Arrow keys pan, plus and minus keys zoom, 0 shows the full sheet."],
  ["ribbon/index.html", "The scroll. Arrow keys pan, plus and minus keys zoom, 0 shows the full sheet."],
  ["specimen/index.html", "The specimen sheet. Arrow keys pan, plus and minus keys zoom, 0 shows the full sheet."],
  ["writing-room/index.html", "The founded chart. Arrow keys pan, plus and minus keys zoom, 0 shows the full sheet."],
  [
    "explorer/portfolio/index.html",
    "The sheet on top. Arrow keys pan, plus and minus keys zoom, 0 shows the full sheet.",
  ],
];
type Road = { id?: string; gold?: true; road?: string; href: string; verbId?: string };
/** Every road out on the site, by page and in order, LITERAL: the id, the gold, the data-road stamp and the verb's id are what the pages' scripts and the suites read, and a roster taken from the source it is compared against would be circular (skeptic on PR #502). A page absent here renders no road. */
const ROADS: Record<string, ReadonlyArray<Road>> = {
  "explorer/index.html": [
    { id: "order-plates", gold: true, href: "../print-room/" },
    { id: "journal-link", gold: true, href: "/reading-room/" },
  ],
  "print-room/index.html": [{ id: "pr-explorer", gold: true, href: "../explorer/" }],
  // Issue #521 ruling 1: C's picture with A's words. Two of the row's three are BUTTONS acting on this page and not roads out: Download goes through a blob the way the Print Room's does, and Bring up turns the pile. The way in from the Print Room is the Bound Atlas slip (ruling 2), not a road back.
  "explorer/portfolio/index.html": [{ id: "pf-explorer", gold: true, href: "../" }],
  "prospect/index.html": [
    { id: "pp-chart-link", gold: true, href: "/explorer/" },
    { id: "pp-ribbon-link", href: "/ribbon/", verbId: "pp-ribbon-verb" },
  ],
  "ribbon/index.html": [
    { id: "rb-chart-link", gold: true, href: "/explorer/" },
    { id: "rb-prospect-link", href: "/prospect/", verbId: "rb-prospect-verb" },
  ],
  "seed-of-the-day/index.html": [
    { road: "explorer", href: "../explorer/" },
    { road: "reading-room", href: "../reading-room/" },
  ],
  "gallery/index.html": [{ gold: true, href: "/explorer/" }],
  "writing-room/index.html": [{ id: "wr-explorer", gold: true, href: "../explorer/" }],
  "specimen/index.html": [{ href: "/explorer/" }, { gold: true, href: "/gallery/" }],
};
const roadOpening = (r: Road): string =>
  `<a${r.id ? ` id="${r.id}"` : ""} class="legend-btn${r.gold ? " gold" : ""}"${r.road ? ` data-road="${r.road}"` : ""} href="${r.href}"><span class="verb"${r.verbId ? ` id="${r.verbId}"` : ""}>`;

function checkHomeStagesAndRoads(): void {
  assert.ok(!page("index.html").includes(KIT_FOG), "home keeps its own stage dress (#461)");
  assert.ok(
    page("index.html").includes(KIT_GLASS(' id="lf-controls"', "")),
    "home carries the kit's camera (#505), seated by its own id",
  );
  for (const [route, label] of STAGES) {
    const html = page(route);
    assert.ok(
      html.includes(KIT_STAGE(label)),
      `${route} carries the kit's stage: sheet > a keyboard-reachable gesture box > the transform target, named for the room`,
    );
    const stage = html.slice(html.indexOf('<div class="stage">'), html.indexOf('<div class="vignette top"'));
    assert.ok(
      stage.indexOf("</div></div></div>") < stage.indexOf('<p class="status"'),
      `${route}'s status pill follows the sheet inside the stage`,
    );
    assert.ok(stage.includes("<noscript>"), `${route}'s scripts-off notice stands inside the stage`);
  }
  for (const p of PAGES) {
    const got = [...page(p.route).matchAll(/<a[^>]*class="legend-btn[^"]*"[^>]*><span class="verb"[^>]*>/g)].map(
      (m) => m[0],
    );
    assert.deepEqual(
      got,
      (ROADS[p.route] ?? []).map(roadOpening),
      `${p.route}'s roads out, in order, as the kit renders them`,
    );
  }
}

test("the kit's lifted shapes render one shape on every page that wears them: the fog, the vignettes, the Glass, the chart folio's lines, the stage, every road out (#487)", () => {
  const chartRooms = PAGES.filter((p) => p.chartRoom && p.dir !== "/gallery/");
  for (const p of PAGES.filter((q) => q.room)) {
    assert.equal(page(p.route).split(KIT_FOG).length - 1, 1, `${p.route} wears the fog pair once`);
  }
  for (const p of chartRooms) {
    assert.equal(page(p.route).split(KIT_VIGNETTES).length - 1, 1, `${p.route} wears the vignette pair once`);
  }
  assert.ok(
    !page("gallery/index.html").includes('class="vignette'),
    "the Gallery wears no vignettes (#464: its captions scroll through a fixed band)",
  );
  for (const p of chartRooms) {
    const html = page(p.route);
    const explorer = p.dir === "/explorer/";
    const glass = KIT_GLASS(explorer ? ' id="zoom-controls"' : "", explorer ? EXPLORER_HOLD + EXPLORER_LOUPE : "");
    assert.ok(html.includes(glass), `${p.route} carries the Glass as the kit renders it`);
    const folio = html.match(/<div class="chrome corner bl folio">([\s\S]*?)<\/div>/);
    assert.ok(folio, `${p.route} carries the chart folio`);
    const lines = folio[1]!.trim();
    assert.match(
      lines,
      /^(<p class="[\w -]+" id="[\w-]+"><\/p>)+$/,
      `${p.route}'s folio holds nothing but its lines: ${lines}`,
    );
    assert.match(
      lines,
      /^<p class="folio-title" id="folio-title"><\/p>/,
      `${p.route}'s folio leads with the world's name`,
    );
  }
  checkHomeStagesAndRoads();
});

test("every road out names its destination by that route's name in the tree (Issue #668)", () => {
  let roads = 0;
  for (const p of PAGES) {
    for (const m of page(p.route).matchAll(
      /<a\b[^>]*\bclass="legend-btn[^"]*"[^>]*\bhref="([^"]+)"[^>]*><span class="verb"[^>]*>[^<]*<\/span><span class="room">([^<]+)<\/span><\/a>/g,
    )) {
      roads++;
      const route = new URL(m[1]!, `https://v.test${p.dir}`).pathname;
      assert.notEqual(ROUTE_NAMES[route], undefined, `${p.route}'s road to ${route} goes to a named route`);
      assert.equal(decode(m[2]!), ROUTE_NAMES[route], `${p.route}'s road to ${route} names it as the tree does`);
    }
  }
  assert.equal(roads, Object.values(ROADS).flat().length, "every road on the ROADS roster was read");
});

type Legend = { label: string; headId?: string; rowLabel?: string; note?: true; status?: string };
/** Every legend row on the site by page, LITERAL as ROADS is. */
const LEGENDS: Record<string, Legend> = {
  "explorer/index.html": { label: "The Press", headId: "grp-press" },
  "print-room/index.html": {
    label: "A poster plate",
    rowLabel: "A poster plate",
    note: true,
    status: "pr-poster-status",
  },
  "explorer/portfolio/index.html": { label: "This sheet" },
  "prospect/index.html": { label: "The roads out" },
  "ribbon/index.html": { label: "The roads out" },
  "seed-of-the-day/index.html": { label: "Today's roads out" },
  "gallery/index.html": { label: "The road out" },
  "specimen/index.html": { label: "The roads out" },
  "writing-room/index.html": { label: "The Press" },
};
const tight = (s: string) => decode(s.replace(/>\s+</g, "><")).trim();
const literal = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const FILLED_P = "(?:(?!</p>)[\\s\\S])+</p>";
const legendShape = (l: Legend): RegExp => {
  const group =
    l.rowLabel !== undefined
      ? ` role="group" aria-label="${l.rowLabel}"`
      : l.headId !== undefined
        ? ` role="group" aria-labelledby="${l.headId}"`
        : "";
  return new RegExp(
    `^${literal(`<nav class="legend" aria-label="${l.label}"><p class="legend-head"${l.headId ? ` id="${l.headId}"` : ""}>`)}${FILLED_P}` +
      (l.note ? `${literal('<p class="legend-note">')}${FILLED_P}` : "") +
      `${literal(`<div class="legend-row"${group}>`)}(?:(?!</?div\\b)[\\s\\S])*${literal("</div>")}` +
      (l.status ? literal(`<p class="legend-status" id="${l.status}" role="status" aria-live="polite"></p>`) : "") +
      `${literal("</nav>")}$`,
  );
};

test("every legend row stands in the kit's one shape: the nav named for the row, its head, the row, named as a group where the page names it, and beside the row only the Print Room's note and status (Issue #827)", () => {
  for (const p of PAGES) {
    const rows = page(p.route).match(/<nav class="legend"[\s\S]*?<\/nav>/g) ?? [];
    const want = LEGENDS[p.route];
    assert.equal(rows.length, want ? 1 : 0, `${p.route} carries ${rows.length} legend rows`);
    if (want) assert.match(tight(rows[0]!), legendShape(want), `${p.route}'s legend row, as the kit renders it`);
  }
});

type Notices = { pill?: string; opens?: string; warning?: string; noscript?: true };
/** Every stage's notices by page, LITERAL, a pill's opening words included where the page writes them (Issue #913). */
const NOTICES: Record<string, Notices> = {
  "seed-of-the-day/index.html": { pill: "status", opens: "Drafting today's world&hellip;", noscript: true },
  "explorer/index.html": { pill: "status", noscript: true },
  "print-room/index.html": { pill: "pr-status", warning: "pr-warning", noscript: true },
  "explorer/portfolio/index.html": { pill: "pf-status", warning: "pf-warning", noscript: true },
  "prospect/index.html": { pill: "pp-status", warning: "pp-warning", noscript: true },
  "ribbon/index.html": { pill: "rb-status", warning: "rb-warning", noscript: true },
  "reading-room/index.html": { warning: "rr-warning" },
  "specimen/index.html": { pill: "sb-status", noscript: true },
  "writing-room/index.html": { pill: "status", opens: "Founding the world&hellip;", noscript: true },
};
const noticesShape = (n: Notices): RegExp =>
  new RegExp(
    literal("</div>") +
      (n.pill
        ? `${literal(`<p class="status" id="${n.pill}" role="status" aria-live="polite">`)}${n.opens === undefined ? "[^<]*" : literal(n.opens)}</p>`
        : "") +
      (n.warning ? `${literal(`<p id="${n.warning}" class="warning" hidden>`)}[^<]+</p>` : "") +
      (n.noscript ? `${literal('<noscript><p class="status">')}${FILLED_P}</noscript>` : "") +
      `${literal("</div>")}$`,
  );

test("every stage's notices stand in the kit's one shape, last in the stage: the live status pill, on the words its entry names and never on whitespace alone, the hidden render-worker warning, the scripts-off notice, and no page carries a pill or a warning its entry does not name (Issue #827, Issue #913)", () => {
  for (const p of PAGES) {
    const html = page(p.route);
    const want = NOTICES[p.route];
    if (!want?.warning) assert.ok(!html.includes('class="warning"'), `${p.route} carries no render-worker warning`);
    if (!want?.pill)
      assert.doesNotMatch(html, /<p class="status" id="[^"]*" role="status"/, `${p.route} carries no live status pill`);
    if (!want) continue;
    const at = html.indexOf('<div class="stage">');
    const end = html.indexOf('<div class="vignette top"', at);
    assert.ok(at !== -1 && end > at, `${p.route} stands its stage before the vignettes`);
    const stage = html.slice(at, end);
    assert.match(tight(stage), noticesShape(want), `${p.route}'s notices, as the kit renders them`);
    if (want.pill)
      assert.doesNotMatch(
        stage,
        new RegExp(`${literal(`<p class="status" id="${want.pill}" role="status" aria-live="polite">`)}\\s+</p>`),
        `${p.route}'s status pill holds only whitespace, which the sheet's :empty does not hide`,
      );
  }
});

test("no page names a status line that is not live, so a line its script writes is one a screen reader hears (Issue #913, Issue #921)", () => {
  for (const p of PAGES) {
    const html = page(p.route);
    assert.doesNotMatch(
      html,
      /<p class="status" id="[^"]*"(?! role="status" aria-live="polite")/,
      `${p.route} carries a status line by id that is not live`,
    );
    for (const tag of html.match(/<p\b[^>]*\sid="[^"]*status"[^>]*>/g) ?? [])
      assert.match(tag, /\saria-live="polite"/, `${p.route} carries a status line by id that is not live: ${tag}`);
  }
});

test("the chart folio names the world once on every chart room (Issue #827)", () => {
  for (const p of PAGES.filter((q) => q.chartRoom && q.dir !== "/gallery/")) {
    const folio = page(p.route).match(/<div class="chrome corner bl folio">([\s\S]*?)<\/div>/)?.[1] ?? "";
    assert.equal(folio.split('id="folio-title"').length - 1, 1, `${p.route}'s folio names the world once: ${folio}`);
  }
});

test("the Chart Table's road names the page it goes to by that route's name in the tree, though it is a button the sweep above never reads (Issue #669, ruled 2026-10-04; CT18 holds where the road goes)", () => {
  const room =
    /<button id="table-road"[^>]*><span class="verb">[^<]*<\/span><span class="room">([^<]+)<\/span><\/button>/.exec(
      page("explorer/index.html"),
    );
  assert.ok(room, "the built Explorer carries no table road in the kit's two-line shape");
  assert.notEqual(ROUTE_NAMES[PORTFOLIO_ROUTE], undefined, "the tree does not name the Portfolio's route");
  assert.equal(
    decode(room[1]!),
    ROUTE_NAMES[PORTFOLIO_ROUTE],
    "the table road goes to the Portfolio and calls it something else",
  );
});

test("the Portfolio's scripts-off road goes home to the Explorer as ../, the form its gold road takes (Issue #669)", () => {
  const html = page("explorer/portfolio/index.html");
  const at = html.indexOf('<div class="stage">');
  assert.notEqual(
    at,
    -1,
    "the Portfolio's stage was not found, so the notice below would be read from anywhere on the page",
  );
  const notice = html.slice(at).match(/<noscript>([\s\S]*?)<\/noscript>/);
  assert.ok(notice, "the Portfolio's stage carries its scripts-off notice");
  assert.match(
    notice[1]!,
    /<a href="\.\.\/">Explorer<\/a>/,
    "the scripts-off road home is not ../, the parent the page now sits under",
  );
});

test("the seed form floats on the stage as the mockup's corner chrome, its ratified semantics whole (#470, was the #289 cartouche hero)", () => {
  const html = normalize(decode(page("index.html")));
  const order = [
    'class="landfall"',
    'id="seed-form"',
    "Give Vellum a number.",
    "It gives you back a world.",
    'id="seed-input"',
    'value="42"',
    "Draw it",
    "every chart is reproducible from the number in its margin",
  ];
  let at = html.indexOf('class="landfall"') - 1;
  for (const marker of order) {
    const next = html.indexOf(marker, at + 1);
    assert.ok(next > at, `the floating seed form keeps its order at ${marker}`);
    at = next;
  }
  assert.ok(
    at < html.indexOf("</section>", html.indexOf('class="landfall"')),
    "the form rides the landfall section: the map is the page now",
  );
  const form = html.slice(html.indexOf("<form"), html.indexOf("</form>"));
  assert.ok(
    form.includes('action="explorer/"') && form.includes('method="get"'),
    "the no-JS GET fallback survives the move",
  );
  assert.ok(form.includes('name="seed"'), "the fallback still names its query");
  assert.ok(
    form.includes('pattern="[0-9]*"') && form.includes('inputmode="numeric"'),
    "the digits-only pattern and keypad survive the move",
  );
  assert.ok(
    !html.includes('class="flourish'),
    "the cartouche frame retired with its section: the corner chrome is the mockup's, unframed",
  );
});

test("the Notice stamps the deep before the panel's prose; the count is ten (#289, reshaped at #459)", () => {
  const html = normalize(decode(page("index.html")));
  const order = [
    "Notice to Mariners",
    "No feature on this chart exists.",
    "Soundings are imaginary.",
    "Vellum surveys worlds that don't exist",
    "ten invented languages, one per culture",
    "Under the hood",
  ];
  let at = -1;
  for (const marker of order) {
    const next = html.indexOf(marker);
    assert.ok(next > at, `home keeps its prose order at ${marker}`);
    at = next;
  }
  assert.ok(html.includes("quarrelsome realms"), "the lede's realms survive the merge into the borders sentence");
  assert.ok(!html.includes("six invented"), "the six-language miscount is gone from home (#289)");
});

test("every internal link and embed on the rendered pages resolves in the built tree", () => {
  // Generated per deploy and gitignored (absent on a fresh checkout; CI runs npm test before npm run build), so these resolve only against this allowlist, and the Primer's pictures, which the scaffold's build never presses.
  const generated = [
    "/atlas/",
    "/gallery/index.css",
    "/explorer/app.bundle.js",
    "/print-room/app.bundle.js",
    "/explorer/portfolio/app.bundle.js",
    "/seed-of-the-day/app.bundle.js",
    "/reading-room/app.bundle.js",
    "/prospect/app.bundle.js",
    "/ribbon/app.bundle.js",
    "/specimen/app.bundle.js",
    "/writing-room/app.bundle.js",
    "/gallery/app.bundle.js",
    "/app.bundle.js",
  ];
  const pictured = new Set(picturedSteps(LADDERS).map((s) => `/primer/${pictureFile(s.id)}`));
  const routes = new Set<string>(PAGES.map((p) => p.dir));
  for (const p of PAGES) {
    const html = page(p.route);
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:)?\/\//.test(url!) || url!.startsWith("mailto:")) continue;
      if (url!.startsWith("#")) {
        assert.ok(html.includes(`id="${url!.slice(1)}"`), `${p.route} fragment ${url} should exist on the page`);
        continue;
      }
      const path = new URL(url!, `https://v.test${p.dir}`).pathname;
      if (routes.has(path)) continue;
      if (generated.includes(path)) continue;
      if (pictured.has(path)) continue;
      if (/^\/gallery\/chart-\d+\.svg$/.test(path)) continue;
      const target = path.endsWith("/") ? `${path}index.html` : path;
      assert.ok(existsSync(join(outDir, target)), `${p.route} links ${url}: ${target} should be in the built tree`);
    }
  }
});

test("the support set the pages depend on is committed: the sheets in src/styles/, the icons and the card in src/static/", () => {
  // og:image and the fonts.css url()s are references the link-resolver test cannot see, so pin their existence here.
  for (const file of [
    "src/styles/shared/motion.css",
    "src/styles/shared/fonts.css",
    "src/static/favicon.svg",
    "src/static/apple-touch-icon.png",
    "src/static/og.png",
    "src/styles/index.css",
  ]) {
    assert.ok(existsSync(root(file)), `${file} should exist`);
  }
});

test("the deploy artifact serves no raw app source, no .d.ts, and no engine emit (#260)", async () => {
  const files: string[] = [];
  const walk = async (dir: string): Promise<void> => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, entry.name);
      if (entry.isDirectory()) await walk(p);
      else files.push(relative(outDir, p));
    }
  };
  await walk(outDir);
  assert.ok(!existsSync(join(outDir, "explorer", "engine")), "no /explorer/engine/ tree may ship");
  const offenders = files.filter(
    (f) =>
      (f.endsWith(".js") && !f.endsWith(".bundle.js") && !f.startsWith(join("explorer", "chunks") + "/")) ||
      f.endsWith(".d.ts"),
  );
  assert.deepEqual(offenders, [], "no raw .js source or .d.ts may reach the artifact");
});

test("the charts and arms the home page embeds all resolve in src/static/charts", () => {
  const embeds = [...page("index.html").matchAll(/src="(charts\/[^"]+)"/g)].map(([, u]) => u);
  assert.equal(
    new Set(embeds).size,
    7,
    "home embeds 7 committed goldens (the stage chart + 3 arms + the shelf's 3 plates, revived at #472)",
  );
  for (const embed of embeds) {
    assert.ok(existsSync(root(`src/static/${embed}`)), `src/static/${embed} should exist`);
  }
});

test("the deploy build IS the Astro build (Sub 5 cutover, #206)", async () => {
  const pkg = JSON.parse(await readFile(root("package.json"), "utf8")) as {
    scripts: Record<string, string>;
    engines?: { node?: string };
  };
  assert.equal(pkg.scripts.site, undefined, "npm run site stays retired");
  assert.equal(
    pkg.scripts.build,
    "npm run astro:generate && astro build",
    "npm run build must assemble dist/ via Astro (deploy.yml runs it unchanged)",
  );
  assert.equal(pkg.scripts["astro:build"], undefined, "astro:build folds into build at the cutover");
  assert.equal(pkg.scripts.serve, undefined, "npm run serve retires with docs/ (use npm run dev)");
  assert.equal(
    pkg.engines?.node,
    ">=24.2",
    "Astro does not support odd Node majors (23 is odd), and every script asks import.meta.main whether it is the entry, which Node added in 24.2 (Issue #1180)",
  );
});
