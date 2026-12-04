import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import {
  ATLAS_SHEET_CSS,
  atlasDocument,
  atlasPlateFilename,
  FONTS_SHEET_HREF,
  MOTION_SHEET_HREF,
  svgToDataUri,
  type AtlasDocumentData,
} from "../../src/atlas/document.ts";
import { ATLAS_ROUTE } from "../../scripts/build/generate-discovery.ts";
import { REPO, SERVED_SOURCES, sourceFor } from "../../scripts/build/served-sources.ts";
import { COUNTER_HOST, visitCounter } from "../../src/layouts/visit-counter.ts";
import { prospectPlates } from "../../src/atlas/compose.ts";
import { fullWidthWideningRules } from "../../test-support/css-box-sweep.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";

// A minimal deterministic stand-in for a composed atlas: one plate per section plus the three HTML fragments; section membership drives the filename scheme and the layout, so one plate each is enough.
function fixture(): AtlasDocumentData {
  const plate = (key: string, title: string) => ({
    key,
    title,
    svg: `<svg width="1500" height="1125" data-vellum-seed="7"><title>${title}</title></svg>`,
  });
  return {
    title: "The Isle of Café",
    subtitle: "surveyed in the year of the long tide",
    seed: 7,
    hero: plate("antique", "The world chart, drawn in the antique manner"),
    draughtings: [plate("topographic", "Topographic"), plate("ink", "Pen & ink")],
    themes: [plate("theme-vegetation", "Vegetation")],
    regions: [plate("region-1", "The Environs of Café")],
    prospects: [plate("prospect-capital", "The Prospect of Café")],
    ribbons: [plate("ribbon-capital", "The Road from Café to Brie")],
    bannersHtml: '<section><h2>Banners of the Realms</h2><div class="banners"></div></section>',
    chronicleHtml: '<section><h2>Chronicle</h2><ol class="chronicle"></ol></section>',
    gazetteerHtml: "<section><h2>Gazetteer</h2><table></table></section>",
  };
}

test("atlasPlateFilename: style plates get the world- prefix, themes/regions use the key", () => {
  assert.equal(atlasPlateFilename({ key: "antique" }, "hero"), "world-antique.svg");
  assert.equal(atlasPlateFilename({ key: "topographic" }, "draughting"), "world-topographic.svg");
  assert.equal(atlasPlateFilename({ key: "ink" }, "draughting"), "world-ink.svg");
  assert.equal(atlasPlateFilename({ key: "theme-vegetation" }, "theme"), "theme-vegetation.svg");
  assert.equal(atlasPlateFilename({ key: "region-1" }, "region"), "region-1.svg");
  assert.equal(atlasPlateFilename({ key: "prospect-capital" }, "prospect"), "prospect-capital.svg");
});

test("#412 the waiting frame reads the real prospect root's dims, not a child rect's", () => {
  const world = generateWorld(defaultRecipe(42));
  const data = { ...fixture(), prospects: prospectPlates(world, "antique", 1500) };
  const html = atlasDocument(data, (p, s) => atlasPlateFilename(p, s), { anchor: true, motion: true });
  const img = html.match(/<img src="prospect-capital\.svg"([^>]*)>/);
  assert.ok(img, "prospect figure present");
  assert.ok(
    img[1]!.includes(' width="1500" height="1108" '),
    `the frame must carry the root's integer dims, got${img[1]}`,
  );
});

test("svgToDataUri: a base64 SVG data URI that round-trips Unicode", () => {
  const svg = '<svg width="10" height="10"><title>Île Café — Ñoño</title></svg>';
  const uri = svgToDataUri(svg);
  assert.match(uri, /^data:image\/svg\+xml;base64,/);
  const b64 = uri.slice("data:image/svg+xml;base64,".length);
  const decoded = Buffer.from(b64, "base64").toString("utf8");
  assert.equal(decoded, svg, "non-ASCII characters must survive the base64 round-trip");
});

test("ATLAS_SHEET_CSS: the shared inner CSS, scoped under .atlas-sheet, is the drift-trap's single source", () => {
  assert.ok(ATLAS_SHEET_CSS.length > 200, "shared atlas CSS should be substantial, not a stub");
  assert.match(ATLAS_SHEET_CSS, /\.atlas-sheet\s+figure\b/);
  // The lift attaches only to anchored plates (Issue #368 ruling): the gesture promises a destination, and the link is absent exactly when scripting is off in the download.
  assert.match(ATLAS_SHEET_CSS, /\.atlas-sheet\s+figure\s+a\s+img:hover\s*\{[^}]*translateY/);
  assert.doesNotMatch(
    ATLAS_SHEET_CSS,
    /\.atlas-sheet\s+figure\s+img:hover\s*\{[^}]*transform/,
    "an unanchored plate must not lift: that is the false affordance #368 ruled out",
  );
  // A fallback so the self-contained download (no /shared/motion.css) still resolves the timing.
  assert.match(ATLAS_SHEET_CSS, /var\(--paper,\s*\d+ms\)/);
  // Page chrome (body background, header) is NOT part of the shared inner block: it must not change the Explorer bind, which lives inside the Explorer's own page.
  assert.doesNotMatch(ATLAS_SHEET_CSS, /\.atlas-sheet\s*\{[^}]*background/);
});

test("#565 the atlas plates count their border inside their width, so a host that hands the sheet the whole page box prints them inside it: measured in the Print Room's bound atlas under print emulation on 2026-09-11, 818 on 816 and 392 on 390 with main and #pr-atlas both at padding 0", () => {
  const swept = fullWidthWideningRules(ATLAS_SHEET_CSS);
  assert.ok(
    swept.some((rule) => rule.selector === ".atlas-sheet figure img"),
    `the plates are the rule this sweep is for; it selected ${JSON.stringify(swept.map((r) => r.selector))}`,
  );
  for (const rule of swept) {
    assert.equal(
      rule.declarations["box-sizing"],
      "border-box",
      `${rule.selector} takes a percentage width and a border or side padding, so it runs past its host's page box unless its border counts inside its width`,
    );
  }
});

test("atlasDocument (file-ref mode): a standalone doc that references plate SVG files with anchors", () => {
  const data = fixture();
  const html = atlasDocument(data, (p, section) => atlasPlateFilename(p, section), { anchor: true, motion: true });

  assert.match(html, /^<!doctype html>/i);
  assert.match(html, /<title>The Isle of Café: a Vellum atlas<\/title>/);
  assert.match(html, /<h1>The Isle of Café<\/h1>/);
  assert.match(html, /surveyed in the year of the long tide/);
  assert.match(html, /CHART № 7/);
  assert.match(html, /<body class="atlas-sheet">/);
  assert.match(html, /<link rel="stylesheet" href="\/shared\/motion\.css">/);
  assert.match(html, /ATLAS[_ ]?SHEET|\.atlas-sheet figure/i); // the shared CSS is inlined
  assert.match(html, /<a href="world-antique\.svg"><img src="world-antique\.svg"/);
  assert.match(html, /world-topographic\.svg/);
  assert.match(html, /theme-vegetation\.svg/);
  assert.match(html, /region-1\.svg/);
  assert.match(html, /<a href="prospect-capital\.svg"><img src="prospect-capital\.svg"/);
  assert.match(html, /Banners of the Realms/);
  assert.match(html, /<h2>Chronicle<\/h2>/);
  assert.match(html, /<h2>Gazetteer<\/h2>/);
  assert.doesNotMatch(html, /data:image\/svg\+xml/);
});

test("plates reserve their frames: img dims from the plate's own svg root, lazy and async (#329)", () => {
  const html = atlasDocument(fixture(), (p, section) => atlasPlateFilename(p, section), { anchor: true, motion: true });
  assert.match(
    html,
    /<img src="world-antique\.svg" width="1500" height="1125" loading="lazy" decoding="async"/,
    "the plate img reserves the frame its own svg root declares",
  );
  assert.match(ATLAS_SHEET_CSS, /figure\s+a\s*\{[^}]*position:\s*relative/);
  assert.match(ATLAS_SHEET_CSS, /figure\s+a::before\s*\{[^}]*content:\s*"Drafting…"/);
  assert.match(ATLAS_SHEET_CSS, /figure\s+a::before\s*\{[^}]*z-index:\s*-1/);
});

test("atlasDocument (data-URI mode): self-contained, with no anchors in the FILE and no external refs", () => {
  const data = fixture();
  const html = atlasDocument(data, (p) => svgToDataUri(p.svg), { anchor: false, motion: false });

  // every plate inlined as a base64 data URI: 1 hero + 2 draughtings + 1 theme + 1 region + 1 prospect + 1 road = 7
  const dataUris = (html.match(/data:image\/svg\+xml;base64,/g) ?? []).length;
  assert.equal(dataUris, 7, "each plate must be inlined exactly once (self-contained, no doubling)");
  assert.doesNotMatch(html, /<a href="data:/);
  assert.doesNotMatch(html, /<link\b[^>]*\brel="stylesheet"/);
  assert.doesNotMatch(html, /src="world-antique\.svg"/);
  assert.match(html, /<body class="atlas-sheet">/);
  assert.match(html, /\.atlas-sheet figure/);
});

// Exactly the browser surface PLATE_LINK_SCRIPT touches: not a DOM and deliberately not a selector engine; the script's own selector is checked against the real markup separately, and every assertion below reads nodes the script itself rewired.
const parents = new WeakMap<StubNode, StubNode>();
class StubNode {
  children: StubNode[] = [];
  src = "";
  href = "";
  target = "";
  rel = "";
  tag: string;
  constructor(tag: string) {
    this.tag = tag;
  }
  get parentNode(): StubNode | null {
    return parents.get(this) ?? null;
  }
  insertBefore(node: StubNode, ref: StubNode): void {
    parents.set(node, this);
    this.children.splice(this.children.indexOf(ref), 0, node);
  }
  appendChild(node: StubNode): void {
    const from = node.parentNode?.children;
    if (from) from.splice(from.indexOf(node), 1);
    parents.set(node, this);
    this.children.push(node);
  }
}

// Runs the document's own script, so a syntax error throws here rather than shipping.
async function runPlateScript(html: string, plates: number) {
  const body = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(body, "the self-contained atlas must carry its linking script");
  const imgs = Array.from({ length: plates }, (_, i) => {
    const figure = new StubNode("figure");
    const img = new StubNode("img");
    img.src = `data:image/svg+xml;base64,PLATE${i}`;
    figure.appendChild(img);
    return img;
  });
  const queried: string[] = [];
  const doc = {
    querySelectorAll: (sel: string) => {
      queried.push(sel);
      return imgs;
    },
    createElement: (tag: string) => new StubNode(tag),
  };
  const fetchStub = (src: string) => Promise.resolve({ blob: () => Promise.resolve({ src }) });
  const urlStub = { createObjectURL: (b: { src: string }) => `blob:vellum/${b.src.slice(-6)}` };
  const run = new Function("document", "fetch", "URL", "console", body[1]!) as (...args: unknown[]) => void; // eslint-disable-line @typescript-eslint/no-implied-eval
  run(doc, fetchStub, urlStub, { warn() {} });
  await new Promise((r) => setTimeout(r, 0));
  return { imgs, queried };
}

test("data-URI mode: running the document's own script really links every plate (#368)", async () => {
  const html = atlasDocument(fixture(), (p) => svgToDataUri(p.svg), { anchor: false, motion: false });
  const { imgs, queried } = await runPlateScript(html, 7);

  for (const img of imgs) {
    const a = img.parentNode;
    assert.ok(a && a.tag === "a", "every plate must end up inside an anchor");
    assert.match(a.href, /^blob:/, "a data: href is the inert form the measurement ruled out");
    assert.equal(a.target, "_blank", "opens beside the atlas, never over it");
    assert.equal(a.rel, "noopener");
    assert.equal(a.parentNode?.tag, "figure", "the anchor takes the img's place in the figure");
  }

  // The script queries plate imgs as direct figure children, so plateFigure may not grow a wrapper around them.
  assert.equal(queried.length, 1);
  assert.match(queried[0]!, /figure\s*>\s*img\s*$/, "the plate query must stay a figure > img child match");
  // Scope derived, not pinned: a consistent rename stays green here, but a script reaching for a class the document never emits reds.
  const scope = queried[0]!.match(/^\.([\w-]+)\s/)?.[1];
  assert.ok(scope, "the plate query must be scoped to a class");
  assert.match(
    html,
    new RegExp(`<body class="[^"]*\\b${scope}\\b`),
    "the script's scope must be the class the document emits",
  );
  assert.equal((html.match(/<figure><img /g) ?? []).length, 7, "every plate img is a direct figure child");

  assert.equal(
    (html.match(/data:image\/svg\+xml;base64,/g) ?? []).length,
    7,
    "linking the plates must not re-embed them: the file would double",
  );
  assert.doesNotMatch(html, /<a href="data:/);
});

test("#412 the prospect section sits between the regional surveys and the banners", () => {
  const html = atlasDocument(fixture(), (p, s) => atlasPlateFilename(p, s), { anchor: true, motion: true });
  const regions = html.indexOf("<h2>Regional Surveys</h2>");
  const prospect = html.indexOf("<h2>The Prospect of the Capital</h2>");
  const banners = html.indexOf("Banners of the Realms");
  assert.ok(regions >= 0, "regional surveys present");
  assert.ok(prospect > regions, "the prospect follows the regional surveys");
  assert.ok(banners > prospect, "the banners follow the prospect");
});

test("#433 the road from the capital is shelved after the prospect and before the banners, under its own head, anchored like every plate", () => {
  const html = atlasDocument(fixture(), (p, s) => atlasPlateFilename(p, s), { anchor: true, motion: true });
  const road = html.indexOf("<h2>The Road from the Capital</h2>");
  assert.notEqual(road, -1, "the road's shelf is present");
  assert.ok(html.indexOf("<h2>The Prospect of the Capital</h2>") < road, "the road follows the prospect");
  assert.ok(road < html.indexOf("Banners of the Realms"), "the banners follow the road");
  assert.match(html, /<a href="ribbon-capital\.svg"><img src="ribbon-capital\.svg"/);

  const none = atlasDocument({ ...fixture(), ribbons: [] }, (p, s) => atlasPlateFilename(p, s), {
    anchor: true,
    motion: true,
  });
  assert.doesNotMatch(none, /The Road from the Capital/, "no empty shelf");
});

test("#412 a composition with no prospect emits no prospect section", () => {
  const data = { ...fixture(), prospects: [] };
  const html = atlasDocument(data, (p, s) => atlasPlateFilename(p, s), { anchor: true, motion: true });
  assert.doesNotMatch(html, /The Prospect of the Capital/);
});

test("file-ref mode carries no plate-linking script: its anchors are already real (#368)", () => {
  const html = atlasDocument(fixture(), (p, s) => atlasPlateFilename(p, s), { anchor: true, motion: true });
  assert.doesNotMatch(
    html,
    /<script>/,
    "the CLI page's plates are anchored server-side, so a script here would be dead weight",
  );
});

// Taken over this file's own fixture, before the screen dress existed; re-taken 2026-09-11 for the plates' box-sizing (Issue #565), a paper correction and so one the download is meant to carry, and 2026-10-18 for the fonts sheet's address in a comment the download ships (Issue #768), and 2026-11-03 for the road's plate and shelf the fixture gained (Issue #433; with no ribbons the document still hashes to abf91fba), and 2026-12-03 for the faded words moved to brown and the surveyor's faded token retired (Issue #1190), a paper correction the download is meant to carry.
const DOWNLOAD_SHA256 = "c81f7a04a37a42d8a404e63691be915edbbe13239ac15f15959c86618c831fad";
const served = () => atlasDocument(fixture(), (p, s) => atlasPlateFilename(p, s), { anchor: true, motion: true });
const download = () => atlasDocument(fixture(), (p) => svgToDataUri(p.svg), { anchor: false, motion: false });

test("#464 the download is byte-identical to the paper artifact it was before the screen dress (pinned digest)", () => {
  assert.equal(
    createHash("sha256").update(download()).digest("hex"),
    DOWNLOAD_SHA256,
    "the download changed by a byte: the screen dress may only reach the served page",
  );
});

test("the served atlas links its two sheets at addresses a served source holds (Issue #768)", () => {
  const page = served();
  for (const href of [FONTS_SHEET_HREF, MOTION_SHEET_HREF]) {
    assert.ok(page.includes(`<link rel="stylesheet" href="${href}">`), `the served atlas links ${href}`);
    assert.notEqual(
      sourceFor(REPO, SERVED_SOURCES, href),
      null,
      `no served source holds ${href}, so the served atlas loads no sheet there`,
    );
  }
});

test("Issue #761 the served page lays out at the site's fixed 1024 viewport; the download keeps its own head (the digest above holds it)", () => {
  const viewport = (html: string) => html.match(/<meta name="viewport" content="([^"]*)">/)?.[1];
  assert.equal(viewport(served()), "width=1024");
  assert.equal(viewport(download()), "width=device-width, initial-scale=1");
});

test("#464 the served page takes the deep with its sections on parchment sheets; the download carries none of that dress", () => {
  const page = served();
  const file = download();
  for (const mark of [
    "--the-deep:",
    "body::before",
    ".atlas-sheet > figure, .atlas-sheet > section",
    "--sheet-shadow:",
  ]) {
    assert.ok(page.includes(mark), `the served page carries ${mark}`);
    assert.ok(!file.includes(mark), `the download carries no ${mark}`);
  }
  assert.doesNotMatch(
    page,
    /class="chrome"|class="rooms"|atelier\.css|house\.css/,
    "the atlas keeps its own small header and footer: no head cluster, out of the nav (#202)",
  );
  assert.match(page, /<header>\s*<h1>/, "its own header stands");
  assert.match(page, /<footer>DRAWN BY VELLUM/, "its own footer stands");
  assert.match(
    page,
    /\.atlas-sheet > section:has\(> table\)\s*\{[^}]*overflow-x:\s*auto/,
    "the gazetteer's sheet scrolls its table inside: its min-content floor measured 364px against a 390 viewport (plate read 2026-09-02)",
  );
  const screenDress = page.slice(page.indexOf("--the-deep:"));
  assert.match(
    screenDress,
    /\.atlas-sheet \.styles\s*\{\s*grid-template-columns:\s*repeat\(auto-fit, minmax\(min\(280px, 100%\), 1fr\)\)/,
    "the draughtings' column floor is capped to the sheet",
  );
  assert.match(
    screenDress,
    /\.atlas-sheet \.themes\s*\{\s*grid-template-columns:\s*repeat\(auto-fit, minmax\(min\(360px, 100%\), 1fr\)\)/,
    "the themes' column floor is capped to the sheet: it measured 405px against a 390 viewport (plate read 2026-09-02, round 2)",
  );
  const screen = page.slice(page.indexOf("--the-deep:"), page.indexOf("</style>"));
  // The base rule is pinned OUTSIDE the print block: a print-only override would keep the selector's string alive while the deep was never painted.
  const base = screen.slice(0, screen.indexOf("@media print"));
  assert.match(
    base,
    /body::before\s*\{[^}]*position:\s*fixed;[^}]*background:\s*var\(--the-deep\)/,
    "the deep is painted by the fixed body::before layer, the layout's own mechanism",
  );
  assert.match(
    screen,
    /@media print\s*\{[^]*body::before\s*\{[^}]*display:\s*none/,
    "print is paper: the deep stands down on paper",
  );
});

test("the served atlas counts its visits at /atlas/: its head closes on the one counter tag, which it names once, and the download names no counter (Issue #1550)", () => {
  const page = served();
  const tag = visitCounter(ATLAS_ROUTE);
  const at = page.indexOf(tag);
  assert.notEqual(at, -1, "the served atlas carries the counter for the address it is served at");
  assert.ok(
    page
      .slice(at + tag.length)
      .trimStart()
      .startsWith("</head>"),
    "the counter closes the served atlas's head",
  );
  assert.equal(page.split(COUNTER_HOST).length - 1, 1, "the served atlas names the counter's host once");
  assert.ok(!download().includes(COUNTER_HOST), "the download names no counter");
});

test("#464 the served atlas declares the deep and the sheet depth exactly as src/styles/shared/shell.css does (the three-place join's shape: one value, pinned equal)", () => {
  const layout = readFileSync(new URL("../../src/styles/shared/shell.css", import.meta.url), "utf8");
  const page = served();
  const norm = (s: string) => s.replace(/\s+/g, " ").replace(/\( /g, "(").replace(/ \)/g, ")").trim();
  for (const token of ["--the-deep", "--sheet-shadow"]) {
    const re = new RegExp(`${token}:\\s*([\\s\\S]*?);`);
    const a = layout.match(re);
    const b = page.match(re);
    assert.ok(a && b, `${token} declared in both`);
    assert.equal(norm(b[1]!), norm(a[1]!), `${token} on the served atlas mirrors the layout's`);
  }
});
