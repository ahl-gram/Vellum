import { test } from "node:test";
import assert from "node:assert/strict";
import { El, installShim } from "../../test-support/element-shim.ts";
import { contentsRow, contentsRowHtml } from "../../src/site/shared/contents-row.ts";

// The Ribbon's summit glyph hangs on the em nesting inside .cr-text (src/styles/ribbon/index.css), so both DOM hosts are run here, not the pure builder alone.

installShim();

const serialize = (el: El): string => {
  if (el.tagName === "#TEXT") return el.textContent;
  const tag = el.tagName.toLowerCase();
  const attrs = [
    ...(el.className ? [`class="${el.className}"`] : []),
    ...[...el.attrs].filter(([k]) => k !== "class").map(([k, v]) => `${k}="${v}"`),
  ].join(" ");
  return `<${tag}${attrs ? " " + attrs : ""}>${el.children.length ? el.children.map(serialize).join("") : el.textContent}</${tag}>`;
};

test("the string face is the Print Room's row to the byte: the numeral in .cr-num, the text (html, already escaped by the host) in .cr-text, nothing else", () => {
  assert.equal(
    contentsRowHtml("iii", "Thematic surveys: <em>vegetation</em>"),
    `<span class="cr-num">iii</span><span class="cr-text">Thematic surveys: <em>vegetation</em></span>`,
  );
  assert.equal(
    contentsRowHtml("vi", `The banners of every realm <span class="n">&middot; 6 arms</span>`),
    `<span class="cr-num">vi</span><span class="cr-text">The banners of every realm <span class="n">&middot; 6 arms</span></span>`,
  );
});

test("the node face builds the same pair: a plain label lands as text, an inline run keeps its parts in order (the Ribbon's strong, a space, its em)", () => {
  const [num, text] = contentsRow("A", ["the capital"]) as unknown as [El, El];
  assert.equal(serialize(num), `<span class="cr-num">A</span>`);
  assert.equal(serialize(text), `<span class="cr-text">the capital</span>`);

  const strong = document.createElement("strong");
  strong.textContent = "Laukuwelua";
  const em = document.createElement("em");
  em.textContent = "the capital";
  const [, run] = contentsRow("12", [strong, " ", em]) as unknown as [El, El];
  assert.deepEqual(
    run.children.map((c) => [c.tagName, c.textContent]),
    [
      ["STRONG", "Laukuwelua"],
      ["#TEXT", " "],
      ["EM", "the capital"],
    ],
  );
  assert.equal(run.textContent, "Laukuwelua the capital");
});

test("the two faces are one shape: a plain row serialized from the nodes, attributes included, is the string face's row", () => {
  const nodes = contentsRow("iv", ["Regional surveys, two close-ins"]) as unknown as [El, El];
  assert.equal(nodes.map(serialize).join(""), contentsRowHtml("iv", "Regional surveys, two close-ins"));
});

type RibbonWrite = typeof import("../../src/site/ribbon/seats.ts").writeItinerary;
type ProspectWrite = typeof import("../../src/site/prospect/seats.ts").writeNote;

const RIBBON_RES = {
  fromIdx: 0,
  toIdx: 3,
  fromName: "Laukuwelua",
  toName: "Toatauhe",
  leagues: 80.2,
  title: "The Isle of Rahai",
  year: 1059,
  realm: null,
  events: [
    { kind: "waypoint", leagues: 0, text: "Laukuwelua", tier: "capital", index: 0, nx: 0.2, ny: 0.9 },
    { kind: "summit", leagues: 62.4, text: "here the road climbs", nx: 0.6, ny: 0.4 },
    { kind: "waypoint", leagues: 80.2, text: "Toatauhe", index: 3, nx: 0.8, ny: 0.2 },
  ],
};

function checkRibbonRows(writeItinerary: RibbonWrite): void {
  const itinerary = new El("ol");
  const fallback = new El("p");
  const rf = { slipTitle: new El("h2"), slipWhere: new El("p"), fallback, itinerary };
  writeItinerary(
    rf as unknown as Parameters<typeof writeItinerary>[0],
    RIBBON_RES as unknown as Parameters<typeof writeItinerary>[1],
    null,
    (row) => (row.index === 3 ? "/prospect/#seed=42&i=3" : null),
    () => {},
  );
  assert.deepEqual(itinerary.children.map(serialize), [
    `<li class="waypoint"><button class="lean"><span class="cr-num">0</span><span class="cr-text"><strong>Laukuwelua</strong> <em>the capital</em></span></button></li>`,
    `<li class="summit"><button class="lean"><span class="cr-num">62</span><span class="cr-text"><em>here the road climbs</em></span></button></li>`,
    `<li class="waypoint"><button class="lean"><span class="cr-num">80</span><span class="cr-text"><strong>Toatauhe</strong> </span></button><a class="row-prospect" aria-label="See Toatauhe in The Prospect">prospect</a></li>`,
  ]);
  const pill = itinerary.children[2]!.children[1]! as unknown as { href: string };
  assert.equal(
    pill.href,
    "/prospect/#seed=42&i=3",
    "the pill is a sibling of the lean button, after it, and carries the row's target",
  );
  assert.deepEqual(
    [fallback.textContent, fallback.hidden],
    ["", true],
    "no note leaves the slip's gloss empty and hidden",
  );
  assert.deepEqual(
    itinerary.children.map((li) => [li.dataset.nx, li.dataset.ny]),
    [
      ["0.2", "0.9"],
      ["0.6", "0.4"],
      ["0.8", "0.2"],
    ],
    "the lean's seat rides the li",
  );
  writeItinerary(
    rf as unknown as Parameters<typeof writeItinerary>[0],
    RIBBON_RES as unknown as Parameters<typeof writeItinerary>[1],
    "A note.",
    () => null,
    () => {},
  );
  assert.deepEqual([fallback.textContent, fallback.hidden], ["A note.", false], "a note fills the gloss and shows it");
  assert.equal(
    itinerary.children.filter((li) => li.children.length > 1).length,
    0,
    "a row given no target has no pill",
  );
}

function checkProspectKey(writeNote: ProspectWrite): void {
  const key = new El("ol");
  const pf = {
    noteTitle: new El("h2"),
    noteWhere: new El("p"),
    noteProse: new El("p"),
    key,
    keyHead: new El("p"),
    era: new El("p"),
  };
  const plate = {
    name: "Laukuwelua",
    note: "A fair town.",
    key: [
      { letter: "A", label: "the citadel" },
      { letter: "B", label: "the harbour" },
    ],
    era: "standing",
    epithet: "the capital",
    founded: 402,
    year: 1059,
    hamlet: null,
  };
  writeNote(pf as unknown as Parameters<typeof writeNote>[0], plate as unknown as Parameters<typeof writeNote>[1]);
  assert.deepEqual(key.children.map(serialize), [
    `<li><span class="cr-num">A</span><span class="cr-text">the citadel</span></li>`,
    `<li><span class="cr-num">B</span><span class="cr-text">the harbour</span></li>`,
  ]);
  assert.equal(pf.keyHead.hidden, false);
}

test("the hosts build the kit's row through the builder: the Ribbon keeps strong, a space and em INSIDE .cr-text under button.lean, the Prospect's key is li > the pair", async () => {
  const { writeItinerary } = await import("../../src/site/ribbon/seats.ts");
  const { writeNote } = await import("../../src/site/prospect/seats.ts");

  checkRibbonRows(writeItinerary);
  checkProspectKey(writeNote);
});

test("RW2 the Prospect's note writes the ruled gloss for a hamlet's plate and leaves the page's own for a town's, even where the link named a hamlet the lattice does not hold (Issue #1200)", async () => {
  const { writeNote } = await import("../../src/site/prospect/seats.ts");
  const { HAMLET_GLOSS } = await import("../../src/site/prospect/note-lines.ts");
  const furniture = () => ({
    noteTitle: new El("h2"),
    noteWhere: new El("p"),
    noteProse: new El("p"),
    gloss: new El("p"),
    key: new El("ol"),
    keyHead: new El("p"),
    era: new El("p"),
  });
  const plate = (hamlet: { ix: number; iy: number; sea: boolean; river: boolean } | null) => ({
    name: "Kaki",
    note: "A few cottages.",
    key: [],
    era: "standing",
    epithet: "a hamlet under the greenwood",
    founded: 837,
    year: 1059,
    hamlet,
  });
  const write = (f: ReturnType<typeof furniture>, hamlet: Parameters<typeof plate>[0]) =>
    writeNote(
      f as unknown as Parameters<typeof writeNote>[0],
      plate(hamlet) as unknown as Parameters<typeof writeNote>[1],
    );

  const hamlet = furniture();
  hamlet.gloss.textContent = "the page's town gloss";
  write(hamlet, { ix: 35, iy: 33, sea: false, river: false });
  assert.equal(hamlet.gloss.textContent, HAMLET_GLOSS);

  const town = furniture();
  town.gloss.textContent = "the page's town gloss";
  write(town, null);
  assert.equal(
    town.gloss.textContent,
    "the page's town gloss",
    "a plate that is no hamlet's leaves the gloss the page printed",
  );
});
