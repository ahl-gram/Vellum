import { test } from "node:test";
import assert from "node:assert/strict";
import { contentsRows, plateCounts, plateLine, type ContentsData } from "../../src/site/print-room/contents-markup.ts";
import { NUMERALS, numeralOf } from "../../src/site/print-room/plate-numbers.ts";
import { plateAspect } from "../../src/site/print-room/plate-aspect.ts";
import { composeAtlas } from "../../src/atlas/compose.ts";
import { generateWorld, defaultRecipe } from "../../src/world/generate.ts";

// The slip's contents (Issue #463): string in and string out like plate-markup.ts, so the rows unit-test in Node and the page and the runtime render one shape.
const ref = (key: string, title: string) => ({ key, title, href: `blob:http://127.0.0.1:4173/${key}` });
const DATA: ContentsData = {
  hero: ref("antique", "The world chart, drawn in the antique manner"),
  draughtings: [ref("topographic", "Topographic"), ref("ink", "Pen & ink"), ref("nautical", "Nautical")],
  themes: [
    ref("theme-vegetation", "Vegetation"),
    ref("theme-climate", "Temperature"),
    ref("theme-moisture", "Rainfall"),
    ref("theme-population", "Population"),
  ],
  regions: [ref("region-1", "The Environs of Laukuwelua"), ref("region-2", "The Environs of Toatauhe")],
  prospects: [ref("prospect-capital", "The Prospect of Laukuwelua")],
  ribbons: [ref("ribbon-capital", "The Road from Laukuwelua to Homaitani")],
  counts: { arms: 6, entries: 41, places: 30 },
  here: "theme-vegetation",
};

const rows = (html: string): string[] => [...html.matchAll(/<li[\s\S]*?<\/li>/g)].map((m) => m[0]);

test("unbound, the twelve rows stand in the mockup's words with no plates and no turns, each thematic survey its own row (#465 ruling 7)", () => {
  const html = contentsRows(null);
  const li = rows(html);
  assert.equal(li.length, 12, "twelve rows, i to xii");
  assert.deepEqual(
    li.map((r) => /<span class="cr-num">([ivx]+)<\/span>/.exec(r)?.[1]),
    ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"],
  );
  assert.deepEqual(
    li.slice(2, 6).map((r) => /A thematic survey of <em>([a-z]+)<\/em>/.exec(r)?.[1]),
    ["vegetation", "temperature", "rainfall", "population"],
    "iii to vi, one survey each, in the atlas's own order",
  );
  assert.match(li[0]!, /^<li>/, "nothing of the atlas is on the sheet yet");
  assert.match(
    li[0]!,
    /The chart, drawn in the <em>antique<\/em> manner/,
    "the atlas's first plate is the antique chart by construction, never 'as proofed' (the proof may be another style, skeptic round 2)",
  );
  assert.match(li[1]!, /Other draughtings: <em>topographic, pen &amp; ink, nautical<\/em>/);
  assert.match(li[6]!, /Regional surveys, two close-ins/);
  assert.match(li[7]!, /The prospect of the capital/);
  assert.match(li[8]!, /The road from the capital<\/span>/);
  assert.doesNotMatch(html, /class="plates"|class="turn"|data-plate=/, "nothing to turn to yet");
});

function checkBoundPlateRows(li: readonly string[]): void {
  assert.match(
    li[0]!,
    /<button class="turn" type="button" data-plate="antique">The chart, drawn in the <em>antique<\/em> manner<\/button>/,
  );
  assert.match(
    li[1]!,
    /Other draughtings: <button class="turn" type="button" data-plate="topographic"><em>topographic<\/em><\/button>, <button class="turn" type="button" data-plate="ink"><em>pen &amp; ink<\/em><\/button>, <button class="turn" type="button" data-plate="nautical"><em>nautical<\/em><\/button>/,
  );
  assert.match(
    li[2]!,
    /^<li class="on"><span class="cr-num">iii<\/span><span class="cr-text"><button class="turn here" type="button" data-plate="theme-vegetation">A thematic survey of <em>vegetation<\/em><\/button><\/span><div class="plates"><figure data-plate="theme-vegetation" class="here">/,
    "a survey's row is its turn, then its one thumbnail",
  );
  assert.match(
    li[3]!,
    /<span class="cr-num">iv<\/span><span class="cr-text"><button class="turn" type="button" data-plate="theme-climate">A thematic survey of <em>temperature<\/em><\/button><\/span><div class="plates"><figure data-plate="theme-climate"><button/,
  );
  assert.match(
    li[4]!,
    /<span class="cr-num">v<\/span>.*data-plate="theme-moisture">A thematic survey of <em>rainfall<\/em>/,
  );
  assert.match(
    li[5]!,
    /<span class="cr-num">vi<\/span>.*data-plate="theme-population">A thematic survey of <em>population<\/em>/,
  );
}

function checkBoundBackRows(li: readonly string[]): void {
  assert.match(
    li[6]!,
    /Regional surveys: <button class="turn" type="button" data-plate="region-1"><em>The Environs of Laukuwelua<\/em><\/button>, <button[^>]*data-plate="region-2"><em>The Environs of Toatauhe<\/em><\/button>/,
  );
  assert.match(
    li[7]!,
    /<button class="turn" type="button" data-plate="prospect-capital">The prospect of <em>Laukuwelua<\/em><\/button>/,
  );
  assert.match(
    li[8]!,
    /<span class="cr-num">ix<\/span><span class="cr-text"><button class="turn" type="button" data-plate="ribbon-capital">The road <em>from Laukuwelua to Homaitani<\/em><\/button><\/span><div class="plates"><figure data-plate="ribbon-capital">/,
  );
  assert.match(
    li[9]!,
    /<button class="turn" type="button" data-plate="banners">The banners of every realm<\/button> <span class="n">&middot; 6 arms<\/span>/,
  );
  assert.match(
    li[10]!,
    /<button class="turn" type="button" data-plate="chronicle">The chronicle<\/button> <span class="n">&middot; 41 entries<\/span>/,
  );
  assert.match(
    li[11]!,
    /<button class="turn" type="button" data-plate="gazetteer">The gazetteer<\/button> <span class="n">&middot; 30 places<\/span>/,
  );
}

test("#755 row viii names the prospect and the bird's-eye of the capital, each a turn and a thumbnail", () => {
  const html = contentsRows({
    ...DATA,
    prospects: [
      ref("prospect-capital", "The Prospect of Laukuwelua"),
      ref("birdseye-capital", "The Bird's-eye of Laukuwelua"),
    ],
  });
  const eighth = rows(html)[7]!;
  assert.ok(
    eighth.includes(
      'The prospect of <em>Laukuwelua</em></button>, <button class="turn" type="button" data-plate="birdseye-capital">the bird\'s-eye of <em>Laukuwelua</em>',
    ),
    eighth,
  );
  const figures = [...eighth.matchAll(/<figure[^>]*data-plate="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(figures, ["prospect-capital", "birdseye-capital"]);
});

test("bound, every plate is a turn and a thumbnail, the regions and the prospect are named, the counts ride the last three rows", () => {
  const html = contentsRows(DATA);
  const li = rows(html);
  assert.equal(li.length, 12);
  checkBoundPlateRows(li);
  checkBoundBackRows(li);
  const figures = [...html.matchAll(/<figure[^>]*data-plate="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(
    figures,
    [
      "antique",
      "topographic",
      "ink",
      "nautical",
      "theme-vegetation",
      "theme-climate",
      "theme-moisture",
      "theme-population",
      "region-1",
      "region-2",
      "prospect-capital",
      "ribbon-capital",
    ],
    "twelve thumbnails under their rows",
  );
  assert.match(
    html,
    /<figure data-plate="theme-vegetation" class="here"><button class="thumb" type="button" data-plate="theme-vegetation" aria-label="Turn to Vegetation"><img src="blob:http:\/\/127\.0\.0\.1:4173\/theme-vegetation" alt=""><\/button><figcaption>Vegetation<\/figcaption><\/figure>/,
    "a thumbnail is a button on the plate's own blob",
  );
  assert.equal(
    (html.match(/class="(?:turn )?here"/g) ?? []).length,
    2,
    "the plate on the sheet is inked once as a turn and once as a thumbnail",
  );
  assert.match(li[0]!, /^<li>/, "the proof's row is not on");
  assert.match(li[3]!, /^<li>/, "nor the next survey's");
});

test("the back matter rows turn (#497): the page on the stage inks its row alone, and no thumbnail rides the last three rows", () => {
  const html = contentsRows({ ...DATA, here: "gazetteer" });
  const li = rows(html);
  assert.match(li[11]!, /^<li class="on">/, "the gazetteer's row is on while its page is on the sheet");
  assert.match(li[11]!, /<button class="turn here" type="button" data-plate="gazetteer">The gazetteer<\/button>/);
  assert.equal((html.match(/class="turn here"/g) ?? []).length, 1, "one inked turn");
  assert.equal((html.match(/class="here"/g) ?? []).length, 0, "no thumbnail to ink (the #497 ruling)");
  assert.match(li[9]!, /^<li>/, "the other matter rows are not on");
  assert.doesNotMatch(li[9]! + li[10]! + li[11], /class="plates"|class="thumb"/);
});

test("a matter section without content offers no turn: no arms and no history leave rows x and xi as counts alone; the gazetteer always turns", () => {
  const html = contentsRows({ ...DATA, counts: { arms: 0, entries: 0, places: 0 }, here: null });
  const li = rows(html);
  assert.doesNotMatch(li[9]!, /<button/);
  assert.doesNotMatch(li[10]!, /<button/);
  assert.match(li[9]!, /The banners of every realm <span class="n">&middot; 0 arms<\/span>/);
  assert.match(li[10]!, /The chronicle <span class="n">&middot; 0 entries<\/span>/);
  assert.match(
    li[11]!,
    /<button class="turn" type="button" data-plate="gazetteer">The gazetteer<\/button> <span class="n">&middot; 0 places<\/span>/,
    "the gazetteer's table stands even with nothing in it",
  );
});

test("every value the host hands in is escaped: a title with markup stays text, an href stays inside its attribute", () => {
  const html = contentsRows({
    ...DATA,
    regions: [{ key: "region-1", title: `The Environs of <script>`, href: `x" onerror="alert(1)` }],
    ribbons: [{ key: "ribbon-capital", title: "The Road from <script> to X", href: "y" }],
    here: null,
  });
  assert.doesNotMatch(html, /<script>/);
  assert.doesNotMatch(html, /onerror="/);
  assert.match(html, /<em>The Environs of &lt;script&gt;<\/em>/);
  assert.doesNotMatch(html, /class="here"/, "nothing inked when nothing is on the sheet");
});

test("#433 a world whose capital has no road says so on the road's row and offers no turn", () => {
  const li = rows(contentsRows({ ...DATA, ribbons: [], here: null }));
  assert.match(li[8]!, /The road from the capital: none for this world/);
  assert.doesNotMatch(li[8]!, /<button|class="plates"/);
});

test("the counts read the atlas's own html: banner figures, chronicle entries, gazetteer rows less the head", () => {
  const counts = plateCounts({
    bannersHtml: `<div class="banners"><figure class="banner"><svg/></figure><figure class="banner"><svg/></figure></div>`,
    chronicleHtml: `<ol class="chronicle"><li><span class="year">1</span> a</li><li><span class="year">2</span> b</li><li><span class="year">3</span> c</li></ol>`,
    gazetteerHtml: `<table><thead><tr><th>Place</th></tr></thead><tbody><tr><td>A</td></tr><tr><td>B</td></tr></tbody></table>`,
  });
  assert.deepEqual(counts, { arms: 2, entries: 3, places: 2 });
});

// The hand fixtures above are written to the regexes; this one reads the producer, so a changed <li> or <tr> in compose.ts reds here instead of printing "0 entries".
test("the counts match the world the atlas was composed from (seed 42): its arms, its chronicle's events, its settlements", () => {
  const world = generateWorld(defaultRecipe(42));
  const atlas = composeAtlas(world, { width: 400 });
  assert.deepEqual(plateCounts(atlas), {
    arms: world.arms.length,
    entries: world.history.events.length,
    places: world.settlements.length,
  });
  assert.ok(
    world.arms.length > 0 && world.history.events.length > 0 && world.settlements.length > 0,
    "the witness world has all three",
  );
});

test("a plate's aspect reads its viewBox, then its width and height, and is null with neither (the prospect plate is 520x384, not the chart's 1500x1157.931)", () => {
  assert.equal(
    plateAspect(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 384" width="520" height="384">`),
    520 / 384,
  );
  assert.equal(
    plateAspect(`<svg viewBox="0 0 520 384" width="999" height="999">`),
    520 / 384,
    "the viewBox wins over a disagreeing width and height (guard-prover round 2 found the agreeing fixture pinned nothing)",
  );
  assert.equal(plateAspect(`<svg width="1500" height="1157.931">`), 1500 / 1157.931);
  assert.equal(plateAspect(`<svg viewBox="0 0 0 10">`), null, "a degenerate box is no aspect");
  assert.equal(plateAspect(`<svg>`), null);
});

test("the folio's plate line names the plate by its row's numeral and reads the title mid-sentence; each thematic survey has its own (#465 ruling 7)", () => {
  assert.equal(
    plateLine("hero", "The world chart, drawn in the antique manner"),
    "plate i of the bound atlas · the world chart, drawn in the antique manner",
  );
  assert.equal(plateLine("draughting", "Pen & ink"), "plate ii of the bound atlas · drawn in the pen & ink manner");
  assert.equal(plateLine("theme", "Vegetation", 0), "plate iii of the bound atlas · a thematic survey of vegetation");
  assert.equal(plateLine("theme", "Temperature", 1), "plate iv of the bound atlas · a thematic survey of temperature");
  assert.equal(plateLine("theme", "Rainfall", 2), "plate v of the bound atlas · a thematic survey of rainfall");
  assert.equal(plateLine("theme", "Population", 3), "plate vi of the bound atlas · a thematic survey of population");
  assert.equal(
    plateLine("region", "The Environs of Laukuwelua"),
    "plate vii of the bound atlas · a regional survey, the environs of Laukuwelua",
  );
  assert.equal(
    plateLine("prospect", "The Prospect of Laukuwelua"),
    "plate viii of the bound atlas · the prospect of Laukuwelua",
  );
  assert.equal(
    plateLine("ribbon", "The Road from Laukuwelua to Homaitani"),
    "plate ix of the bound atlas · the road from Laukuwelua to Homaitani",
  );
  assert.throws(
    () => numeralOf(NUMERALS.length),
    RangeError,
    "a row past the table throws rather than printing an arabic numeral among the romans",
  );
});

test("#755 the plate line names the bird's-eye in the sentence's case", () => {
  assert.equal(
    plateLine("prospect", "The Bird's-eye of Laukuwelua"),
    "plate viii of the bound atlas · the bird's-eye of Laukuwelua",
  );
});
