import { test, before } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";
import { bookPages, routeOf } from "../../scripts/book/pages.ts";
import { LINE_ROUTES } from "../../src/layouts/nav.ts";
import { COUNTER_HOST, visitCounter } from "../../src/layouts/visit-counter.ts";
import { AFTERWARD, roomIdOf } from "../../src/site/primer/page.ts";
import { chartFrame } from "../../src/site/primer/pictures.ts";
import { datelineOf } from "../../src/site/primer/words.ts";
import { firstName } from "../../src/site/shared/slide-away-page.ts";
import { LADDERS, seated } from "../../src/site/shared/primer/ladders.ts";
import { CULTURES } from "../../src/society/names.ts";
import { documentOf, pageText } from "../../test-support/built-dom.ts";
import { HAND_ROOMS } from "../../test-support/hand-steps.ts";
import {
  br1Faults,
  br11Faults,
  br9Faults,
  cd55Faults,
  versoPressFaults,
} from "../../test-support/built-reads/explorer.ts";
import { l13Faults, l14Faults, l15Faults, l16Faults, l17Faults } from "../../test-support/built-reads/home.ts";
import { pr36Faults } from "../../test-support/built-reads/print-room.ts";
import {
  anchorFaults,
  chartFaults,
  chartTitleFaults,
  chartTitlePrintFaults,
  datelineFaults,
  entryCountFaults,
  indexCountFaults,
  openFaults,
  pictureFaults,
  pressFaults,
  stepFaults,
} from "../../test-support/built-reads/primer.ts";
import { pb12Faults, pb16Faults, rb11Faults } from "../../test-support/built-reads/prospect-ribbon.ts";
import { hg6Faults, r16Faults, rr38Faults } from "../../test-support/built-reads/rooms.ts";
import { atelierFaults, topLineFaults } from "../../test-support/built-reads/top-line.ts";
import {
  FLOOR,
  all,
  sectionsOf,
  shapeFaults,
  sheetOf,
  slipOf,
  text,
} from "../../test-support/built-reads/documents.ts";

process.env.ASTRO_TELEMETRY_DISABLED = "1";

const root = (p = ""): string => fileURLToPath(new URL(`../../${p}`, import.meta.url));
const BASE = root("out/test-built-pages");
const DIST = join(BASE, "dist");
const built = new Map<string, string>();

const pagesUnder = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? pagesUnder(join(dir, e.name)) : e.name === "index.html" ? [join(dir, e.name)] : [],
  );

before(
  async () => {
    rmSync(BASE, { recursive: true, force: true });
    mkdirSync(join(BASE, "public"), { recursive: true });
    const { build } = await import("astro");
    await build({
      root: root(),
      outDir: DIST,
      publicDir: join(BASE, "public"),
      cacheDir: join(BASE, "cache"),
      vite: { cacheDir: join(BASE, "cache", "vite") },
      logLevel: "error",
    });
    for (const file of pagesUnder(DIST))
      built.set(`/${relative(DIST, file).replace(/index\.html$/, "")}`, readFileSync(file, "utf8"));
  },
  { timeout: 180_000 },
);

const page = (route: string): string => {
  const html = built.get(route);
  assert.ok(html, `the build wrote ${route}`);
  return html;
};

const served = (path: string): string | null => {
  const file = join(DIST, path);
  return existsSync(file) ? readFileSync(file, "utf8") : null;
};

test("the Glossary's index stands in the built page: a row for every section heading on the sheet, in order, every term link lands on an entry the page carries, and no row is inked before a script runs (Issue #462 ruling 1; from e2e IX6)", () => {
  const html = page("/glossary/");
  const sheet = sheetOf(html);
  const slip = slipOf(html);
  const heads = all(sheet, /<h2\b[^>]*\bid="([^"]+)"/g);
  assert.ok(heads.length > 1, `the sheet's section headings: ${heads.length}`);
  assert.deepEqual(all(slip, /<li data-sec="([^"]+)"/g), heads, "a row for every section heading, in order");
  const anchors = new Set(all(sheet, /\bid="([^"]+)"/g));
  const targets = all(slip, /<a href="#([^"]+)" data-for=/g);
  assert.ok(targets.length > heads.length, `term links: ${targets.length}`);
  assert.deepEqual(
    targets.filter((t) => !anchors.has(t)),
    [],
    "every term link lands on an entry",
  );
  assert.doesNotMatch(slip, /class="[^"]*\binked\b/, "no row is inked before a script runs");
});

test("the Glossary's, the Gallery's and the Primer's room name stands in a region landmark named for the room, as the Q & A's does (Alex, 2026-10-06, Issue #762; from e2e IX8, whose read of the accessibility tree stays on the Q & A; the Primer's, Issue #1251 ruling 3)", () => {
  for (const [route, room] of [
    ["/glossary/", "The Glossary"],
    ["/gallery/", "The Gallery"],
    ["/primer/", "The Primer"],
  ] as const) {
    const folio = /<div class="chrome corner tr folio-room"([^>]*)>/.exec(page(route))?.[1];
    assert.equal(folio, ` role="region" aria-label="${room}"`, `${route}'s room folio`);
  }
});

const primerRooms = seated(LADDERS).flatMap((s) => [s, ...s.under]);
const primerSteps = primerRooms.flatMap((s) => s.ladder.lessons.flatMap((lesson) => lesson.steps));

test("BP-P1 the Primer's count line is its data's own tally (Issue #1251)", () => {
  const steps = primerSteps.length;
  assert.ok(steps > 0, "the guide has steps to count");
  assert.deepEqual(datelineFaults(documentOf(page("/primer/")), datelineOf(steps, primerRooms.length)), []);
});

test("BP-P2 every step of the guide stands on the Primer in the data's order, its Try it its own address with its step key (Issue #1251)", () => {
  assert.deepEqual(stepFaults(documentOf(page("/primer/")), primerSteps), []);
});

test("BP-P3 every id on the Primer is unique, every index link and every next road lands on an element the sheet carries, and the index's rows are the sheet's h2 ids in order (Issue #1251)", () => {
  assert.deepEqual(anchorFaults(documentOf(page("/primer/"))), []);
});

test("BP-P4 with scripts off the Primer is the whole guide: no room folded, no step sealed, and every room's lessons listed in its index (Issue #1251, Issue #1363)", () => {
  assert.deepEqual(openFaults(documentOf(page("/primer/"))), []);
});

test("BP-P5 the index slip counts what each kind of room lists: the Primer's rows their room's steps and its closing row nothing, the Q & A's and the Glossary's rows their own entries (Issue #1251)", () => {
  const steps = new Map(
    primerRooms.map((s) => [roomIdOf(s.ladder.route), s.ladder.lessons.flatMap((l) => l.steps).length]),
  );
  assert.deepEqual(indexCountFaults(documentOf(page("/primer/")), steps, AFTERWARD), []);
  for (const route of ["/faq/", "/glossary/"]) assert.deepEqual(entryCountFaults(documentOf(page(route))), [], route);
});

test("BP-P6 every step whose data names a picture carries it beside the step, sized to the chart's frame, decorative and eager at low priority, and every other step an empty frame (Issue #1155 ruling 8, N8)", () => {
  assert.deepEqual(pictureFaults(documentOf(page("/primer/")), primerSteps, chartFrame()), []);
});

test("BP-P7 the chart of lessons stands at the head of the Primer's sheet, before its opening: one mark for every step of the guide, each inside its own room's link to that room's head, a light for every room, and with scripts off no mark sealed or dotted, no road inked, no room lit and no hand shown (Issue #1257; Issue #1155 comment 7136681098, Q1 and Q2)", () => {
  const taught = primerRooms.map((s) => ({
    id: roomIdOf(s.ladder.route),
    steps: s.ladder.lessons.flatMap((l) => l.steps.map((st) => st.id)),
  }));
  assert.deepEqual(chartFaults(documentOf(page("/primer/")), taught), []);
});

test("BP-P8 the chart of lessons opens on its title, a heading over its drawing in the ruled words, and the drawing carries no title of its own (Alex, 2026-11-28, Issue #1258 comment 7249018551, ruling 10; the words, Issue #1155 comment 7136681098, Q7)", () => {
  assert.deepEqual(chartTitleFaults(documentOf(page("/primer/")), "A Chart of the Lessons"), []);
});

test("BP-P9 on paper the chart's title stays with its chart: the built sheet's print block keeps .col-title from a break after it (the print finding of the pull request 1509 plate read and cold review; the orchestrator's amendment under ruling 10, Issue #1258)", () => {
  assert.deepEqual(chartTitlePrintFaults(served("shared/chart-of-lessons.css")), []);
  const inert = "@media print { .col-head .col-title { break-after: auto; /* break-after: avoid; */ } }";
  assert.equal(chartTitlePrintFaults(inert).length, 1, "a declaration held only in a comment is not a live one");
  const live = "@media print { .col-head .col-title { break-after: avoid; } }";
  assert.deepEqual(
    chartTitlePrintFaults(live),
    [],
    "the fixture's live form reads as held, so the inert one's fault is the comment's",
  );
});

test("BP-T1 every page whose room the Primer teaches carries one press on its own line straight after the head cluster's trail, opening that room on the Primer, and no other page carries one (Issue #1155 ruling 2 and N4; Issue #1254)", () => {
  const pages = new Map([...built].map(([route, html]) => [route, documentOf(html)] as const));
  const taught = LADDERS.map((l) => l.route);
  assert.deepEqual(pressFaults(pages, taught, "learn this room"), []);
});

test("the Glossary keeps its #353 shape in the built page: no section past 8 terms (Zoryan and Ordai to 10), the sections Issues #353 and #430 added 5 to 8 each, the chart section split in three, every term Vellum prints documented, no headword twice, terms alphabetical in each section, and a definition for every term (from e2e IX12)", () => {
  const sections = sectionsOf(sheetOf(page("/glossary/")));
  assert.ok(sections.filter((s) => s.terms.length > 0).length >= FLOOR, `sections read: ${sections.length}`);
  assert.deepEqual(shapeFaults(sections), []);
});

test("the Q & A and the Glossary state the ten-culture roster outright, and the Glossary's Words on your own map heads a section for every culture in CULTURES (Issues #289, #292; from e2e IX13)", () => {
  for (const route of ["/faq/", "/glossary/"])
    assert.ok(text(page(route)).includes("ten invented cultures"), `${route} states the roster`);
  const glossary = page("/glossary/");
  const names = glossary.indexOf('id="names"');
  assert.ok(names > -1, "the Glossary carries Words on your own map");
  const heads = all(glossary.slice(names), /<h3\b[^>]*>([\s\S]*?)<\/h3>/g).map((h) => text(h).toLowerCase());
  assert.deepEqual(
    CULTURES.map((c) => c.id).filter((id) => !heads.some((h) => h.includes(id))),
    [],
    "a section for every culture",
  );
});

test("every question on the Q & A and every term in the Glossary carries its own plain anchor, no two alike, so every index link lands on one entry (Issue #462 ruling 1; from e2e IX14)", () => {
  for (const [route, kind] of [
    ["/faq/", "q"],
    ["/glossary/", "term"],
  ] as const) {
    const ids = all(sheetOf(page(route)), new RegExp(`<[a-z0-9]+ class="${kind}" id="([^"]+)"`, "g"));
    assert.ok(ids.length > 1, `${route} entries: ${ids.length}`);
    assert.deepEqual(
      ids.filter((id) => !/^[a-z0-9-]+$/.test(id)),
      [],
      `${route}'s anchors are plain`,
    );
    assert.equal(new Set(ids).size, ids.length, `${route}'s anchors are unique`);
  }
});

const everyPage = (read: (doc: Document, route: string) => string[]): string[] => {
  assert.ok(built.size >= 12, `pages built: ${built.size}`);
  return [...built].flatMap(([route, html]) => read(documentOf(html), route).map((f) => `${route}: ${f}`));
};

test("every built page carries the one top line: its names in order, parted by hidden dots, each that opens a shut fold of one set, a menu's rows the pages' own names, the page you stand on named in its row with no link and lighting its menu, and no fold in the head off the line (Alex, 2026-12-28, Issue #1351 comment 8164639883)", () => {
  assert.deepEqual(everyPage(topLineFaults), []);
});

test("every built page's top line carries the chart of the atelier: every place a link but the page's own, which carries the pin, the Specimen with every place a link and no pin, and no page mark on it (Issue #671; its seat on the line, Issue #1351 comment 8164639883 ruling 1)", () => {
  assert.deepEqual(everyPage(atelierFaults), []);
});

test("the slide-away takes the top line's foot from its first name, which hangs nothing under itself, on every built page (Issue #1351)", () => {
  const read = (doc: Document): string[] => {
    const name = firstName(doc.querySelector<HTMLElement>("header.chrome")!);
    return name?.textContent === "Today" ? [] : [`the first name reads ${JSON.stringify(name?.textContent)}`];
  };
  assert.deepEqual(everyPage(read), []);
});

test("every built page prefetches home and every page the top line reaches but itself, in the line's order, so a first click commits at once (Issue #329; from e2e RH16)", () => {
  assert.ok(built.size >= 12, `pages built: ${built.size}`);
  for (const [route, html] of built) {
    const want = ["/", ...LINE_ROUTES].filter((h) => h !== route);
    assert.deepEqual(all(html, /<link rel="prefetch" href="([^"]+)"/g), want, `${route}'s prefetches`);
  }
});

test("every built page links the house sheet third, straight after the fonts and the motion sheet and before every other sheet, so a sheet that dresses a button with one class of its own comes after the house hover wash and keeps that dress under the hand (Issue #1552)", () => {
  assert.ok(built.size >= 12, `pages built: ${built.size}`);
  for (const [route, html] of built)
    assert.deepEqual(
      all(html, /<link rel="stylesheet" href="([^"]+)"/g).slice(0, 3),
      ["/shared/fonts.css", "/shared/motion.css", "/shared/house.css"],
      `${route}'s first three sheets`,
    );
});

test("every built page but the Specimen Book counts its visits: its head closes on the one counter tag, written for the page's own address, its head's only script, and no other part of the page names the counter's host; the Specimen Book carries no counter at all (Issue #1550; Alex, Issue #1550 comment 7323926614, D1)", () => {
  const UNCOUNTED = "/specimen/";
  assert.ok(built.size >= 12, `pages built: ${built.size}`);
  assert.ok(built.has(UNCOUNTED), `the build wrote ${UNCOUNTED}`);
  const faults = [...built].flatMap(([route, html]) => {
    const open = html.indexOf("<head>");
    const close = html.indexOf("</head>");
    if (open === -1 || close === -1) return [`${route} has no head`];
    const head = html.slice(open, close);
    const scripts = head.split("<script").length - 1;
    const names = html.split(COUNTER_HOST).length - 1;
    if (route === UNCOUNTED)
      return scripts === 0 && names === 0
        ? []
        : [
            `${route} is off the tally, yet its head carries ${scripts} scripts and it names ${COUNTER_HOST} ${names} times`,
          ];
    const tag = visitCounter(route);
    const at = head.indexOf(tag);
    return [
      ...(at !== -1 && head.slice(at + tag.length).trim() === ""
        ? []
        : [`${route}'s head does not close on its own counter`]),
      ...(scripts === 1 ? [] : [`${route}'s head carries ${scripts} scripts`]),
      ...(names === 1 ? [] : [`${route} names ${COUNTER_HOST} ${names} times`]),
    ];
  });
  assert.deepEqual(faults, []);
});

test("every counted page's counter carries exactly the ruled count address, script address and integrity hash, written out here so that changing any of them in src/layouts/visit-counter.ts reds (Alex, Issue #1550 comment 7325291680)", () => {
  const counted = [...built].filter(([route]) => route !== "/specimen/");
  assert.ok(counted.length >= 12, `counted pages: ${counted.length}`);
  for (const [route, html] of counted) {
    const scripts = [...documentOf(html).querySelectorAll("head script")];
    assert.equal(scripts.length, 1, `${route}'s head scripts`);
    const s = scripts[0]!;
    assert.deepEqual(
      Object.fromEntries(s.getAttributeNames().map((n) => [n, s.getAttribute(n)])),
      {
        "data-goatcounter": "https://vellum.goatcounter.com/count",
        "data-goatcounter-settings": `{"path":"${route}"}`,
        async: "",
        src: "https://gc.zgo.at/count.v5.js",
        crossorigin: "anonymous",
        integrity: "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ",
      },
      route,
    );
  }
});

test("the Explorer wears the engine's host contract in the built page: the mount carries the class, the page links the sheet, and the built tree's sheet is the engine's own, read as data (from e2e R16, whose read of the loaded sheet went to the file)", () => {
  assert.deepEqual(r16Faults(documentOf(page("/explorer/")), served), []);
});

test("the Reading Room as authored in the built page: the folio's one h1 and its tagline, the colophon's one control group, the Journal slip, the strip after it, the stage's gesture box, the Glass and the chart folio's two lines (from e2e RR38)", () => {
  assert.deepEqual(rr38Faults(documentOf(page("/reading-room/"))), []);
});

test("the Print Room as authored in the built page: the folio's one h1 and its tagline with no retired furniture, the control row in order, the Bound Atlas slip before the chart folio, the legend row (the head's own dropdown before Pressed-as, the caveat, four plates ascending and closed, the gold road last), the stage's gesture box, the pill, the warning and the notice, the Glass, the folio's lines, the hidden document and the measure box (from e2e PR36, less the dropdowns' resolved 16px size, which no built page carries), and its style picker offers every style the engine draws but Painted, not offered yet (Issue #1617, Issue #1641)", () => {
  assert.deepEqual(pr36Faults(documentOf(page("/print-room/"))), []);
});

test("the Prospect's markup in the built page: the folio's one h1 and tagline, the year control a form whose label names the year field, the engraver's note slip in order with the view's three presses at its head and its filing press before the chart folio, the roads out, the plate the transform target's one face, the pill, the warning and the notice in the stage, the folio's lines (from e2e PB12, less the year field's accessible name and the Ribbon road's script-written verb)", () => {
  assert.deepEqual(pb12Faults(documentOf(page("/prospect/"))), []);
});

test("the Prospect as authored in the built page: the filing press faced with the constant the script paints with, the note's where line, the roads' authored hrefs, the plate hidden with an empty alt, and the scripts-off notice in the stage (from e2e PB16, less the plate's resolved display and the notice's box inside the stage)", () => {
  assert.deepEqual(pb16Faults(documentOf(page("/prospect/"))), []);
});

test("the Ribbon's markup in the built page: the folio's one h1 and tagline, the journey row a group of two labelled selects with Turn about outside it, the itinerary slip in order before the chart folio, the roads out, the scroll the transform target's one face, the pill, the warning and the notice in the stage, the Glass, the folio's lines (from e2e RB11, less the reachable-only fill of bound-for and the Prospect road's script-written verb)", () => {
  assert.deepEqual(rb11Faults(documentOf(page("/ribbon/"))), []);
});

test("every Explorer control stands in its wiring-truth group in the built page: the seed row in the folio, the Land, the Strand and the Hand on the slip, the Press as the legend row, the four heads reading The Land, The Strand, The Hand and The Press (from e2e BR1)", () => {
  assert.deepEqual(br1Faults(documentOf(page("/explorer/"))), []);
});

test("the Explorer as authored in the built page: the folio's one h1 and tagline with the seed row its one control group, the groups in reading order, the Broadside slip with its three panels, six seals, seven footnote marks and notes and its printer's line, the Press as the legend row, the stage's leaf with the empty gesture box and the hidden verso, the Glass outside it, the status pill and the chart folio's three empty lines (from e2e BR9, less the slip's accessible name, whose title and its aria-labelledby stay asserted)", () => {
  assert.deepEqual(br9Faults(documentOf(page("/explorer/"))), []);
});

test("every value the Explorer's style, type, climate and theme pickers offer is one the Chart Table's grammar files, so no link the Explorer writes is dropped on arrival, and its style picker offers every style the engine draws but Painted, not offered yet (from e2e BR11; Issue #1617, Issue #1641)", () => {
  assert.deepEqual(br11Faults(documentOf(page("/explorer/"))), []);
});

test("the verso press in the built page: its room line reads the recto's face, and a hold inside it lays both faces' words out of the accessibility tree, so turning the sheet keeps its width and its name stays Turn The Sheet (Issue #1558)", () => {
  assert.deepEqual(versoPressFaults(documentOf(page("/explorer/"))), []);
});

test("the Portfolio's where-line ships promising the sheets gathered at the Explorer (from e2e CD55, less the script's bare voice written over it, which only a running browser has)", () => {
  assert.deepEqual(cd55Faults(documentOf(page("/explorer/portfolio/"))), []);
});

test("home's stations are real buttons outside the marks' aria shroud, one per station and the how pip from one template, each with its anchor at full precision, its sea flag's dress, its label's side and its town name's gap, each with its slip, while the marks are every manifest place the stations leave unclaimed (from e2e L13)", () => {
  assert.deepEqual(l13Faults(documentOf(page("/"))), []);
});

test("home's legend glosses the encounters once, at its head, and lists one press per station in the roster's order, the how pip none; every station slip runs its close, verb, title, where and prose (the Atlas its three arms) and ends at its room's door (from e2e L14)", () => {
  assert.deepEqual(l14Faults(documentOf(page("/")), page("/")), []);
});

test("home's shelf is plain flow after the landfall section: its heading and exactly the three survey plates, each linking its own served chart under its caption, lazy and low priority, wearing the plate tip, its size attributes the served SVG's own, nothing on it hidden (from e2e L15, less the network answer, read as the served file's presence)", () => {
  assert.deepEqual(l15Faults(documentOf(page("/")), served), []);
});

test("home's Notice to Mariners is the mockup's stamp on the deep, decorative and the only copy of its words; the how panel is a card slip shipped hidden above a keyboard-reachable region that carries the prose, with no door; the noscript carries a door to every station, in the roster's order, and its own sheet (from e2e L16, less the sheet's not being fetched, a resource timing)", () => {
  assert.deepEqual(l16Faults(documentOf(page("/")), page("/")), []);
});

test("home's corner hook is the share card's, line for line, broken where the card breaks it (from e2e L17)", () => {
  assert.deepEqual(l17Faults(documentOf(page("/"))), []);
});

// Reads the built pages only, which leaves out the Atlas at /atlas/ (buildAtlas writes it into generated/, outside this build) and the Print Room's downloadable copy of it: llms.txt keeps its Source on GitHub line by Alex's ruling (Issue #1503 comment 7248701605), the font licence served beside the faces names its authors' repository, and a link in any other file the site serves passes unseen, as does a GitHub or README string held in an attribute that is not an anchor's href, which sends no reader anywhere.
test("no built page sends a reader to GitHub, or names its README, outside the Q & A's answer to how to make a map on your own machine (Alex, 2026-11-28, Issue #1503)", () => {
  const pointers = [...built].flatMap(([route, html]) => {
    const links = [...documentOf(html).querySelectorAll("a[href]")]
      .filter((a) => /github\.com|readme/i.test(`${a.getAttribute("href")} ${a.textContent}`))
      .map((a) => `${route}#${a.closest("p.a")?.previousElementSibling?.id ?? ""} ${a.getAttribute("href")}`);
    const words = pageText(html).match(/github|readme/gi)?.length ?? 0;
    return words > 0 ? [...links, `${route} words ${words}`] : links;
  });
  assert.deepEqual(pointers, [
    "/faq/#how-do-i-make-a-map-on-my-own-machine https://github.com/ahl-gram/Vellum",
    "/faq/#how-do-i-make-a-map-on-my-own-machine https://github.com/ahl-gram/Vellum#readme",
    "/faq/ words 2",
  ]);
});

test("the Hunt's skeleton in the built page: the stage holds the gesture box, the gesture box the transform target alone, the target the chart's own sheet alone; the box is a focusable application; no caption; the folio stands outside the stage after it, its first line the title (from e2e HG6)", () => {
  assert.deepEqual(hg6Faults(documentOf(page("/seed-of-the-day/"))), []);
});

test("BP-H1 every room the pointing hand is taught in links the Primer's marks and the hand's sheet, the marks first (Issue #1253)", () => {
  assert.ok(HAND_ROOMS.includes("/writing-room/"), "the rooms list names the Writing Room");
  assert.ok(HAND_ROOMS.includes("/reading-room/"), "the rooms list names the Reading Room");
  assert.ok(HAND_ROOMS.includes("/print-room/"), "the rooms list names the Print Room");
  assert.ok(HAND_ROOMS.includes("/prospect/"), "the rooms list names the Prospect");
  assert.ok(HAND_ROOMS.includes("/ribbon/"), "the rooms list names the Ribbon");
  assert.ok(HAND_ROOMS.includes("/seed-of-the-day/"), "the rooms list names the Seed of the Day");
  assert.ok(HAND_ROOMS.includes("/gallery/"), "the rooms list names the Gallery");
  assert.ok(HAND_ROOMS.includes("/explorer/portfolio/"), "the rooms list names the Portfolio");
  const faults = HAND_ROOMS.flatMap((route) => {
    const links = [...documentOf(page(route)).querySelectorAll('head link[rel="stylesheet"]')].map(
      (l) => new URL(l.getAttribute("href") ?? "", `http://127.0.0.1${route}`).pathname,
    );
    const marks = links.indexOf("/shared/primer-marks.css");
    return marks === -1 || links[marks + 1] !== "/shared/primer-hand.css" ? [`${route} links ${links.join(", ")}`] : [];
  });
  assert.deepEqual(faults, []);
});

test("the deploy carries no page of the onboarding book, which only npm run book builds (Issue #1548)", () => {
  const routes = bookPages(root())
    .filter((p) => p.id !== "index")
    .map((p) => routeOf(p.id));
  assert.ok(routes.includes("/specs/rulebook/"), "the book's routes were read");
  const faults = [
    ...routes.filter((r) => built.has(r)),
    ...(existsSync(join(DIST, "pagefind")) ? ["pagefind/"] : []),
    ...[...built]
      .filter(([, html]) => html.includes('<meta name="generator" content="Starlight'))
      .map(([r]) => `Starlight in ${r}`),
  ];
  assert.deepEqual(faults, []);
});
