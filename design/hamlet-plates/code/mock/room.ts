// node out/1200-round/mock/room.ts   (from the designer tree's root; Issue #1200 design round, no source edited)
// The Prospect room as the plan's build would show a hamlet: the room built from this tree (`npm run build`) opens a town of the same chart, then a script lays the round's hamlet plate in its frame and writes the room's lines as the plan's job and `writeNote`, `writeFolio` and `writeRoads` in src/site/prospect/ would for a hamlet: the slip's title, where line, note, key and era, the folio's title and second line, the view switch and the Ribbon's road hidden. Writes the shot list to the main checkout's out/1200-round/sheets/room-shots.json, shot with --site set to this tree's dist/.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { PLACES } from "./places.ts";
import { armsFor, draw, findHamlet, type Drawn } from "./render.ts";
import { DRAWN_HAMLET, DRAWN_TODAY } from "./words.ts";

const OUT_ROOT = process.env["OUT_1200"] ?? "/Users/ahl/CodeProjects/Vellum/out/1200-round";

type Want = { readonly slug: string; readonly arm: string; readonly town: number; readonly width: number; readonly height: number };
const WANTS: ReadonlyArray<Want> = [
  { slug: "42-kaki", arm: "control", town: 6, width: 1280, height: 800 },
  { slug: "42-kaki", arm: "a", town: 6, width: 1280, height: 800 },
  { slug: "42-kaki", arm: "b", town: 6, width: 1280, height: 800 },
  { slug: "42-kaki", arm: "b", town: 6, width: 1024, height: 768 },
  { slug: "42-poakoa-loatunui", arm: "control", town: 5, width: 1280, height: 800 },
  { slug: "42-poakoa-loatunui", arm: "b", town: 5, width: 1280, height: 800 },
  { slug: "42-raukona", arm: "b", town: 1, width: 1280, height: 800 },
  { slug: "15-vlarvladov", arm: "control", town: 0, width: 1280, height: 800 },
  { slug: "15-vlarvladov", arm: "b-land", town: 0, width: 1280, height: 800 },
];

function payload(d: Drawn) {
  const today = d.arm.words === "today";
  return {
    svg: d.plate.svg,
    name: d.hamlet.name,
    seed: d.place.seed,
    alt: `The prospect of ${d.hamlet.name}, chart ${d.place.seed}`,
    folioTitle: `The Prospect of ${d.hamlet.name} · Chart № ${d.place.seed}`,
    folioSub: `${d.world.title.title} · ${today ? DRAWN_TODAY : DRAWN_HAMLET}`,
    where: `${d.epithet} · founded An. ${d.hamlet.founded}`,
    note: d.note,
    key: d.plate.key.map((k) => [k.letter, k.label]),
    era: `Standing · An. ${d.world.title.year}`,
    year: d.world.title.year,
  };
}

const script = (p: ReturnType<typeof payload>): string => `(async () => {
  const P = ${JSON.stringify(p)};
  const until = async (f) => { for (let i = 0; i < 300; i++) { if (f()) return true; await new Promise((r) => setTimeout(r, 50)); } return false; };
  if (!(await until(() => window.__vellumProspectState && window.__vellumProspectState()))) return "the room never drew";
  const $ = (id) => document.getElementById(id);
  const img = $("pp-plate");
  const loaded = new Promise((r) => img.addEventListener("load", r, { once: true }));
  img.src = URL.createObjectURL(new Blob([P.svg], { type: "image/svg+xml" }));
  img.alt = P.alt;
  await loaded;
  $("folio-title").textContent = P.folioTitle;
  $("folio-sub").textContent = P.folioSub;
  $("note-title").textContent = P.name;
  document.querySelector("#note .card-where").textContent = P.where;
  $("pp-note").textContent = P.note;
  $("pp-key").replaceChildren(...P.key.map(([n, t]) => { const li = document.createElement("li"); const a = document.createElement("span"); a.className = "cr-num"; a.textContent = n; const b = document.createElement("span"); b.className = "cr-text"; b.textContent = t; li.append(a, b); return li; }));
  $("pp-key-head").hidden = P.key.length === 0;
  $("pp-era").textContent = P.era;
  $("pp-view").style.display = "none";
  $("pp-ribbon-link").style.display = "none";
  $("pp-year").value = String(P.year);
  return "laid";
})()`;

const shots = WANTS.map((w) => {
  const place = PLACES.find((p) => p.slug === w.slug)!;
  const { world, hamlet } = findHamlet(place);
  const arm = armsFor(place).find((a) => a.id === w.arm)!;
  const d = draw(place, world, hamlet, arm, "antique");
  return {
    url: `/prospect/#seed=${place.seed}&i=${w.town}`,
    width: w.width,
    height: w.height,
    mobile: false,
    out: join(OUT_ROOT, "stills", `room-${w.slug}-${w.arm}-${w.width}x${w.height}.png`),
    waitMs: 2600,
    script: script(payload(d)),
    scriptWaitMs: 1200,
    probe: `JSON.stringify({ scrollWidth: document.documentElement.scrollWidth, plate: document.getElementById("pp-plate").alt, plateBox: (({ x, y, width, height }) => [x, y, width, height].map(Math.round))(document.getElementById("pp-plate").getBoundingClientRect()), where: document.querySelector("#note .card-where").textContent, view: getComputedStyle(document.getElementById("pp-view")).display, road: getComputedStyle(document.getElementById("pp-ribbon-link")).display })`,
  };
});
writeFileSync(join(OUT_ROOT, "sheets", "room-shots.json"), JSON.stringify(shots, null, 1));
console.log(`room shots ${shots.length}`);
