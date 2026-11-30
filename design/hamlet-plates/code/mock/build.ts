// node out/1200-round/mock/build.ts   (from the designer tree's root; Issue #1200 design round, no source edited)
// Draws every place in every direction and both plate dresses into the main checkout's out/1200-round/ (OUT_ROOT, overridable with OUT_1200=): the plate SVGs and their 1400 px PNG twins (rsvg-convert), the contact sheets, the crop pages, the small-sizes sheet, the words sheet, the shot list for `scripts/design/shoot.ts`, and manifest.json with what each plate measured. Exits 1 if any plate carries NaN or a subject spelt with a colon in a class or id.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { prospectPlate } from "../../../src/prospect/finished.ts";
import { buildProspectInput } from "../../../src/prospect/input.ts";
import { STYLES } from "../../../src/render/style.ts";
import { PLACES, LOKAI, type Place } from "./places.ts";
import { armsFor, draw, DRESSES, findHamlet, type Arm, type Dress, type Drawn } from "./render.ts";
import { worldOf } from "./hamlet-site.ts";
import { DRAWN_HAMLET, DRAWN_TODAY, HAMLET_INLAND_NOTES, HAMLET_RIVER_NOTES, HAMLET_SEA_NOTES } from "./words.ts";

const OUT_ROOT = process.env["OUT_1200"] ?? "/Users/ahl/CodeProjects/Vellum/out/1200-round";
const PLATES = join(OUT_ROOT, "plates");
const PNG = join(PLATES, "png");
const SHEETS = join(OUT_ROOT, "sheets");
const STILLS = join(OUT_ROOT, "stills");
for (const d of [PLATES, PNG, SHEETS, STILLS]) mkdirSync(d, { recursive: true });

const fileOf = (slug: string, arm: string, dress: Dress): string => `plate-${slug}-${arm}-${dress}`;
const problems: string[] = [];

function writePlate(base: string, svg: string): void {
  if (svg.includes("NaN")) problems.push(`${base}: NaN`);
  if (/(class|id)="[^"]*hamlet:/.test(svg)) problems.push(`${base}: a colon-spelt subject in a class or id`);
  writeFileSync(join(PLATES, `${base}.svg`), svg);
  execFileSync("rsvg-convert", ["-w", "1400", join(PLATES, `${base}.svg`), "-o", join(PNG, `${base}.png`)]);
}

type Row = {
  readonly file: string;
  readonly place: string;
  readonly seed: number;
  readonly name: string;
  readonly closeUp: string;
  readonly closeUpTitle: string;
  readonly window: Place["window"];
  readonly key: string;
  readonly cell: readonly [number, number];
  readonly water: string;
  readonly mainChartWater: string;
  readonly arm: string;
  readonly dress: Dress;
  readonly bytes: number;
  readonly epithet: string;
  readonly treatment: string;
  readonly note: string;
  readonly plateKey: ReadonlyArray<string>;
};
const manifest: Row[] = [];
const waterWord = (sea: boolean, river: boolean): string => (sea ? "the sea" : river ? "a river" : "no water");

type PlaceDrawn = { readonly place: Place; readonly closeUpTitle: string; readonly arms: ReadonlyArray<Arm>; readonly drawn: ReadonlyArray<Drawn> };
const all: PlaceDrawn[] = [];
for (const place of PLACES) {
  const { world, hamlet, closeUpTitle } = findHamlet(place);
  const arms = armsFor(place);
  const drawn: Drawn[] = [];
  for (const arm of arms) {
    for (const dress of DRESSES) {
      const d = draw(place, world, hamlet, arm, dress);
      const base = fileOf(place.slug, arm.id, dress);
      writePlate(base, d.plate.svg);
      drawn.push(d);
      manifest.push({
        file: `plates/${base}.svg`,
        place: place.slug,
        seed: place.seed,
        name: place.name,
        closeUp: place.closeUp,
        closeUpTitle,
        window: place.window,
        key: `hamlet:${hamlet.ix},${hamlet.iy}`,
        cell: [hamlet.x, hamlet.y],
        water: waterWord(hamlet.sea, hamlet.river),
        mainChartWater: waterWord(hamlet.mainSea, hamlet.mainRiver),
        arm: arm.id,
        dress,
        bytes: d.plate.svg.length,
        epithet: d.epithet,
        treatment: d.treatment,
        note: d.note,
        plateKey: d.plate.key.map((k) => `${k.letter}. ${k.label}`),
      });
    }
  }
  all.push({ place, closeUpTitle, arms, drawn });
  console.log(`${place.slug}: ${hamlet.name} hamlet:${hamlet.ix},${hamlet.iy} cell (${hamlet.x},${hamlet.y}), close-up water ${waterWord(hamlet.sea, hamlet.river)}, main chart ${waterWord(hamlet.mainSea, hamlet.mainRiver)}; ${arms.length * 2} plates`);
}

const lokaiWorld = worldOf(LOKAI.seed);
for (const dress of DRESSES) {
  const svg = prospectPlate(lokaiWorld, LOKAI.index, STYLES[dress], lokaiWorld.title.year);
  writePlate(`plate-42-lokai-village-today-${dress}`, svg);
  const input = buildProspectInput(lokaiWorld, LOKAI.index);
  console.log(`42-lokai: ${input.name} (${input.kind}, world ${LOKAI.index}) ${dress}, ${svg.length} bytes`);
}

const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const head = (title: string, extra = ""): string => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
<link rel="stylesheet" href="/design/kit/fonts.css">
<style>
body{margin:0;padding:24px;background:#3d2f1f;color:#efe6cf;font-family:"EB Garamond","Iowan Old Style",Georgia,serif;font-size:16px}
h1{font-family:"IM Fell English SC","Iowan Old Style",Georgia,serif;font-weight:400;font-size:30px;margin:0 0 4px}
h2{font-family:"IM Fell English SC","Iowan Old Style",Georgia,serif;font-weight:400;font-size:22px;margin:18px 0 8px}
.lede{font-family:"IM Fell English","Iowan Old Style",Georgia,serif;font-style:italic;margin:0 0 14px;max-width:1500px;line-height:1.35}
.grid{display:grid;gap:18px 20px;align-items:start}
figure{margin:0}
figure img{display:block;background:#f2e8cf}
figcaption{margin-top:6px;line-height:1.3;font-size:15px}
figcaption b{font-family:"IM Fell English SC","Iowan Old Style",Georgia,serif;font-weight:400;font-size:17px}
figcaption i{font-family:"IM Fell English","Iowan Old Style",Georgia,serif}
.facts{font-size:14px;opacity:.92;margin:0 0 10px;line-height:1.35}
table{border-collapse:collapse;font-size:15px}td,th{border:1px solid #8a7458;padding:6px 8px;vertical-align:top;text-align:left}
th{font-family:"IM Fell English SC","Iowan Old Style",Georgia,serif;font-weight:400}
${extra}
</style></head><body>`;

const sheetCols = (n: number): number => Math.min(4, n);
const thousands = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const capOf = (d: Drawn): string =>
  `<figcaption><b>${esc(d.arm.label)}</b>, ${d.dress}<br><i>${esc(d.epithet)}</i><br>note: ${esc(d.note)}<br>key: ${esc(d.plate.key.map((k) => k.label).join("; "))}<br>${thousands(d.plate.svg.length)} bytes</figcaption>`;

type Shot = { url: string; width: number; height: number; mobile: boolean; out: string; waitMs?: number; probe?: string; full?: boolean; clip?: { x: number; y: number; width: number; height: number; scale?: number } };
const shots: Shot[] = [];
const URL_BASE = "/out/1200-round/sheets";
const PROBE = "document.documentElement.scrollWidth";

for (const pd of all) {
  const { place, closeUpTitle, arms, drawn } = pd;
  const h = drawn[0]!.hamlet;
  const cols = sheetCols(arms.length);
  const width = 48 + cols * 520 + (cols - 1) * 20;
  const facts = `chart ${place.seed}, ${esc(closeUpTitle)} (${esc(place.closeUp)}), window ${esc(JSON.stringify(place.window))}; the hamlet <b>${esc(h.name)}</b>, lattice spot hamlet:${h.ix},${h.iy}, world cell (${h.x}, ${h.y}); its close-up draws ${waterWord(h.sea, h.river)} beside it, the main chart sets ${waterWord(h.mainSea, h.mainRiver)} beside that cell. Why this place: ${esc(place.why)}.`;
  let html = head(`Issue #1200, ${h.name}`, `.grid{grid-template-columns:repeat(${cols},520px)}`);
  html += `<h1>${esc(h.name)}, chart ${place.seed}</h1><p class="lede">${facts}</p>`;
  for (const dress of DRESSES) {
    html += `<h2>${dress === "antique" ? "The antique dress" : "The ink dress"}</h2><div class="grid">`;
    for (const d of drawn.filter((x) => x.dress === dress))
      html += `<figure><img src="../plates/${fileOf(place.slug, d.arm.id, dress)}.svg" width="520" height="384" alt="">${capOf(d)}</figure>`;
    html += `</div>`;
  }
  html += `</body></html>`;
  writeFileSync(join(SHEETS, `${place.slug}.html`), html);
  shots.push({ url: `${URL_BASE}/${place.slug}.html`, width, height: 900, mobile: false, out: join(STILLS, `sheet-${place.slug}.png`), waitMs: 900, probe: PROBE, full: true });

  const crop = head(`Issue #1200, ${h.name}, crops`, `body{margin:0;padding:0}img{position:absolute;left:20px}`);
  const cropH = 20 + drawn.length * 404;
  let body = "";
  drawn.forEach((d, i) => {
    const top = 20 + i * 404;
    body += `<img src="../plates/${fileOf(place.slug, d.arm.id, d.dress)}.svg" width="520" height="384" style="top:${top}px" alt="">`;
    shots.push({
      url: `${URL_BASE}/crop-${place.slug}.html`,
      width: 600,
      height: cropH,
      mobile: false,
      out: join(STILLS, `crop2x-${place.slug}-${d.arm.id}-${d.dress}-hamlet.png`),
      waitMs: 700,
      clip: { x: 20 + 150, y: top + 112, width: 350, height: 160, scale: 2 },
    });
    if (d.dress === "antique")
      shots.push({
        url: `${URL_BASE}/crop-${place.slug}.html`,
        width: 600,
        height: cropH,
        mobile: false,
        out: join(STILLS, `crop2x-${place.slug}-${d.arm.id}-${d.dress}-words.png`),
        waitMs: 700,
        clip: { x: 20 + 100, y: top + 24, width: 320, height: 86, scale: 2 },
      });
  });
  writeFileSync(join(SHEETS, `crop-${place.slug}.html`), crop + `${body}<div style="height:${cropH}px"></div></body></html>`);
}

const overviewPlaces = all.filter((pd) => !pd.place.strand);
{
  let html = head("Issue #1200, every hamlet at a glance", `.grid{grid-template-columns:repeat(3,400px)}`);
  html += `<h1>Every hamlet at a glance, antique dress</h1><p class="lede">Each row one hamlet on the close-up named: today's engine (the control), direction A (today's picture with a hamlet's words), direction B (a hamlet drawn as a hamlet). Plates at 400 px here; the room shows a plate 678 px wide at a 1280 by 800 window and 545 px in the 1024 by 768 desk frame (measured by the room shots' probe, sheets/room-shots-result.json). Chart 42's village Lokai, as the room draws it today, closes the sheet for scale.</p>`;
  for (const pd of overviewPlaces) {
    const h = pd.drawn[0]!.hamlet;
    html += `<h2>${esc(h.name)}, chart ${pd.place.seed}: ${esc(waterWord(h.sea, h.river))} (${esc(pd.place.closeUp)})</h2><div class="grid">`;
    for (const d of pd.drawn.filter((x) => x.dress === "antique" && ["control", "a", "b"].includes(x.arm.id)))
      html += `<figure><img src="../plates/${fileOf(pd.place.slug, d.arm.id, "antique")}.svg" width="400" alt=""><figcaption><b>${esc(d.arm.label)}</b><br><i>${esc(d.epithet)}</i></figcaption></figure>`;
    html += `</div>`;
  }
  html += `<h2>For scale: Lokai, a village of chart 42, today</h2><div class="grid"><figure><img src="../plates/plate-42-lokai-village-today-antique.svg" width="400" alt=""><figcaption><b>Today's village plate</b></figcaption></figure></div></body></html>`;
  writeFileSync(join(SHEETS, "overview.html"), html);
  shots.push({ url: `${URL_BASE}/overview.html`, width: 1340, height: 900, mobile: false, out: join(STILLS, "sheet-overview.png"), waitMs: 1200, probe: PROBE, full: true });
}

{
  const strand = all.filter((pd) => pd.place.strand);
  let html = head("Issue #1200, the inland hamlet before the main chart's coast", `.grid{grid-template-columns:repeat(4,400px)}`);
  html += `<h1>The inland hamlet before the main chart's coast</h1><p class="lede">Drawn inland, as its close-up draws it, a hamlet takes no water. Today's plate still dresses the ground in front of it from the main chart two cells toward the viewer, which for these hamlets is the main chart's sea and beach, so it picks the strand: dunes and palms, and "of the strand". Three ways to read that ground: as today; the open fields wherever the strand would be picked; or the land behind the coast (the band without the main chart's sea and beach, else the hamlet's own cell, else the fields). Antique dress, directions A and B.</p>`;
  for (const pd of strand) {
    const h = pd.drawn[0]!.hamlet;
    for (const dir of ["a", "b"] as const) {
      html += `<h2>${esc(h.name)}, chart ${pd.place.seed}, direction ${dir.toUpperCase()}</h2><div class="grid">`;
      for (const d of pd.drawn.filter((x) => x.dress === "antique" && (x.arm.id === "control" || x.arm.id.startsWith(dir))))
        html += `<figure><img src="../plates/${fileOf(pd.place.slug, d.arm.id, "antique")}.svg" width="400" alt=""><figcaption><b>${esc(d.arm.label)}</b><br><i>${esc(d.epithet)}</i></figcaption></figure>`;
      html += `</div>`;
    }
  }
  html += `</body></html>`;
  writeFileSync(join(SHEETS, "strand.html"), html);
  shots.push({ url: `${URL_BASE}/strand.html`, width: 1740, height: 900, mobile: false, out: join(STILLS, "sheet-strand.png"), waitMs: 1200, probe: PROBE, full: true });
}

{
  const pick = ["42-kaki", "42-raukona", "42-poakoa-loatunui", "15-vlarvladov"];
  const widths = [400, 240, 150];
  let html = head("Issue #1200, the plate at its small sizes", `.row{display:flex;gap:18px;align-items:flex-end;margin-bottom:8px}.row figure{margin:0}`);
  html += `<h1>The plate at its small sizes</h1><p class="lede">Each plate at 400 px (the furniture's first small size, past which the key, the horizon names and the margin words stand down), 240 px (past which the cartouche and the medals stand down) and 150 px (a cutting in the Chart Table's drawer, 9.4rem). Antique dress.</p>`;
  for (const slug of pick) {
    const pd = all.find((p) => p.place.slug === slug)!;
    for (const id of pd.place.strand === "both" ? ["control", "a-land", "b-land"] : ["control", "a", "b"]) {
      const d = pd.drawn.find((x) => x.arm.id === id && x.dress === "antique")!;
      html += `<h2>${esc(pd.place.name)}, ${esc(d.arm.label)}</h2><div class="row">`;
      for (const w of widths) html += `<figure><img src="../plates/${fileOf(slug, id, "antique")}.svg" width="${w}" alt=""><figcaption>${w} px</figcaption></figure>`;
      html += `</div>`;
    }
  }
  html += `</body></html>`;
  writeFileSync(join(SHEETS, "small-sizes.html"), html);
  shots.push({ url: `${URL_BASE}/small-sizes.html`, width: 900, height: 900, mobile: false, out: join(STILLS, "sheet-small-sizes.png"), waitMs: 1200, probe: PROBE, full: true });
}

{
  let html = head("Issue #1200, a hamlet's words");
  html += `<h1>A hamlet's words</h1><p class="lede">What the plate's banderole and the room's engraver's note say for each hamlet: today (the town's words the plan's build would give a hamlet with no drawing half), direction A, and direction B. The note is the one line the room's lore writer draws for the place, on its own fork (seed-of-the-day), then the line its ground adds; which line a given hamlet draws is not ruled, the lists are.</p>`;
  html += `<table><tr><th>hamlet</th><th>water</th><th>today: banderole</th><th>A: banderole</th><th>B: banderole</th><th>today: note</th><th>A and B: note</th></tr>`;
  for (const pd of all) {
    const ant = (id: string) => pd.drawn.find((d) => d.arm.id === id && d.dress === "antique")!;
    const h = pd.drawn[0]!.hamlet;
    html += `<tr><td>${esc(h.name)}, chart ${pd.place.seed}<br>${esc(pd.place.closeUp)}</td><td>${esc(waterWord(h.sea, h.river))}</td><td><i>${esc(ant("control").epithet)}</i></td><td><i>${esc(ant("a").epithet)}</i></td><td><i>${esc(ant("b").epithet)}</i></td><td>${esc(ant("control").note)}</td><td>${esc(ant("a").note)}</td></tr>`;
  }
  html += `</table>`;
  const list = (title: string, xs: ReadonlyArray<string>) => `<h2>${title}</h2><ul>${xs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  html += list("The round's note lines, by the sea", HAMLET_SEA_NOTES) + list("By a river", HAMLET_RIVER_NOTES) + list("Inland", HAMLET_INLAND_NOTES);
  html += `<h2>The room's fixed lines</h2><p>The chart folio's second line says today, after the world's title (and the slip's where line says it until the first plate is drawn, when the epithet takes its place): <i>${esc(DRAWN_TODAY)}</i>. For a hamlet the round writes: <i>${esc(DRAWN_HAMLET)}</i>. "%a" in a line is one of the culture's aromatic goods (<code>AROMATIC_GOODS</code> in src/society/lore.ts).</p></body></html>`;
  writeFileSync(join(SHEETS, "words.html"), html);
  shots.push({ url: `${URL_BASE}/words.html`, width: 1600, height: 900, mobile: false, out: join(STILLS, "sheet-words.png"), waitMs: 900, probe: PROBE, full: true });
}

writeFileSync(join(OUT_ROOT, "manifest.json"), JSON.stringify(manifest, null, 1));
writeFileSync(join(SHEETS, "shots.json"), JSON.stringify(shots, null, 1));
console.log(`plates ${manifest.length + 2}, shots ${shots.length}`);
if (problems.length > 0) {
  console.log(problems.join("\n"));
  process.exitCode = 1;
}
