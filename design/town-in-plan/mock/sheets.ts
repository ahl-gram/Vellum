// Issue #1492 round: the contact sheets and their shot list, served from the main checkout's root so a sheet reaches both out/1492/ and design/kit/fonts.css. Run from the tree after build.ts: node out/1492/mock/sheets.ts, then node scripts/design/shoot.ts /Users/ahl/CodeProjects/Vellum/out/1492/sheets/shots.json --site /Users/ahl/CodeProjects/Vellum
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { PLACES } from "./places.ts";
import { OUT_ROOT } from "./root.ts";

const SHEETS = `${OUT_ROOT}sheets/`;
const STILLS = `${OUT_ROOT}stills/`;
mkdirSync(SHEETS, { recursive: true });
const URL_ROOT = "/out/1492/";
const sizes = JSON.parse(readFileSync(`${OUT_ROOT}sizes.json`, "utf8")) as Array<{ file: string; bytes: number }>;
const kb = (file: string): string => {
  const r = sizes.find((s) => s.file === file);
  return r === undefined ? "" : `${Math.round(r.bytes / 1024)} KB`;
};

const head = (title: string): string => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>
<link rel="stylesheet" href="/design/kit/fonts.css">
<style>
body{margin:0;padding:18px 24px 28px;background:#2b2118;color:#efe3c6;font-family:'EB Garamond',serif}
h1{font-family:'IM Fell English SC',serif;font-weight:400;font-size:24px;margin:0 0 4px}
h2{font-family:'IM Fell English SC',serif;font-weight:400;font-size:17px;margin:16px 0 6px;color:#e2cfa2}
p.why{font-family:'IM Fell English',serif;font-style:italic;font-size:15px;margin:0 0 10px;color:#d9c8a0;max-width:1500px}
.row{display:flex;gap:14px;align-items:flex-start}
figure{margin:0}
figcaption{font-size:13.5px;line-height:1.3;margin-top:4px;color:#efe3c6;max-width:410px}
figcaption b{font-family:'IM Fell English SC',serif;font-weight:400;font-size:14.5px}
img{display:block;background:#f2e8cf}
</style></head><body>
`;

const fig = (file: string, w: number, label: string): string =>
  `<figure><img src="${URL_ROOT}stills/${file}" style="width:${w}px;height:${Math.round((w * 384) / 520)}px" alt=""><figcaption>${label}${kb(file) ? ` <i>(${kb(file)})</i>` : ""}</figcaption></figure>`;

const COLUMNS = [
  { key: "rise", label: "<b>Today: from the rise</b>, the control" },
  { key: "bird", label: "<b>Today: from above</b>, the control" },
  { key: "plan-a", label: "<b>A, the coloured survey</b>: the Issue #793 working drawing on the built furniture" },
  { key: "plan-b", label: "<b>B, the engraved ichnography</b> (mine): every house a mass of ink, the hills hachured" },
] as const;
// 410 wide, just past the 400 at which the built small-size rule sets the key aside, so the sheet shows each plate's key.
const SHEET_W = 4 * 410 + 3 * 14 + 48;

type Shot = { url: string; width: number; height: number; mobile: boolean; out: string; waitMs?: number; probe?: string; full?: boolean; clip?: { x: number; y: number; width: number; height: number; scale?: number } };
const shots: Shot[] = [];
const PROBE = "document.documentElement.scrollWidth";

for (const p of PLACES) {
  const rows = (["antique", "ink"] as const)
    .map((dress) => `<h2>The ${dress} dress</h2><div class="row">${COLUMNS.map((c) => fig(`${c.key}-${p.slug}-${dress}.svg`, 410, c.label)).join("")}</div>`)
    .join("");
  writeFileSync(`${SHEETS}${p.slug}.html`, `${head(p.title)}<h1>${p.title}</h1><p class="why">Seed ${p.seed}, index ${p.index}${p.year === null ? ", at the world's own year" : `, at An. ${p.year}`}. Today's two plates first, then the plan as a third view in each direction. Every plate is real engine output; the plan plates are the round's drawer (out/1492/mock/), under the built furniture.</p>${rows}</body></html>`);
  shots.push({ url: `${URL_ROOT}sheets/${p.slug}.html`, width: SHEET_W, height: 740, mobile: false, out: `${STILLS}sheet-${p.slug}.png`, waitMs: 1500, probe: PROBE, full: true });
}

type Arm = { corner?: string | null; houses: number; numerals: number; seaNamed: boolean };
type ArmRow = { slug: string; houses: number; numerals: number; clearest: Arm; bottomRight: Arm };
const arms = JSON.parse(readFileSync(`${OUT_ROOT}measure/key-arms.json`, "utf8")) as ArmRow[];
const cover = (a: Arm, r: ArmRow): string => `covers ${a.houses} of ${r.houses} houses and ${a.numerals} of ${r.numerals} key numbers; the sea's name ${a.seaNamed ? "lettered" : "left to the key"}`;
const keySheet = arms
  .map((r) => `<h2>${r.slug.startsWith("census-") ? `a witness from the census, ${r.slug.slice(7)}` : r.slug}${r.clearest.corner === "bottom-right" || r.clearest.corner === null ? ": the clearest corner is the bird's-eye's own, so the two arms are one plate" : ""}</h2><div class="row">${fig(`plan-a-keyclear-${r.slug}-antique.svg`, 560, `<b>The clearest corner</b> (${r.clearest.corner ?? "no key"}): ${cover(r.clearest, r)}`)}${fig(`plan-a-keybr-${r.slug}-antique.svg`, 560, `<b>The bird's-eye's corner</b> (bottom-right): ${cover(r.bottomRight, r)}`)}</div>`)
  .join("");
writeFileSync(`${SHEETS}key.html`, `${head("Issue #1492, where the key sits")}<h1>Where the key sits on the plan</h1><p class="why">Direction A in the antique, at all nine places. The two arms differ in the key's seat alone: the sea's name and the neighbours' names are seated first, clear of the key as it would stand at the bird's-eye's corner, and every other mark is the same in both. Left, the key takes the corner covering the fewest houses and key numbers (then the fewest towers, gates, landmarks, ships and neighbours), never the sea's name or a neighbour's name; right, it is held at bottom right. The nine places come first, then two witnesses from the census where the clearest corner spares the most. Counted on the plate: a house is covered when any corner of it lies under the panel, a number when its haloed box meets it.</p>${keySheet}</body></html>`);
shots.push({ url: `${URL_ROOT}sheets/key.html`, width: 2 * 560 + 14 + 48, height: 1500, mobile: false, out: `${STILLS}sheet-key.png`, waitMs: 2000, probe: PROBE, full: true });

const turned = ["capital-laukuwelua", "capital-grurgthohold", "town-tau"]
  .map((slug) => `<div class="row">${fig(`bird-${slug}-antique.svg`, 520, `<b>${slug}</b>: today, from above`)}${fig(`plan-a-${slug}-antique.svg`, 520, "<b>A, north up</b>, as drawn on every sheet")}${fig(`plan-a-turned-${slug}-antique.svg`, 520, "<b>A, turned to the bird's-eye's view</b> (mine): the far side up, so both views from above face one way")}</div>`)
  .join("");
writeFileSync(`${SHEETS}turned.html`, `${head("Issue #1492, which way the plan faces")}<h1>Which way the plan faces</h1><p class="why">The bird's-eye looks at each town from its own side, seaward or uphill, so its top is a different quarter of the compass at every town. The plan drawn north up turns the town against it; turned to the bird's-eye's view, the two plates from above face one way and the cardinal words follow the view, as the prospect's do.</p>${turned}</body></html>`);
shots.push({ url: `${URL_ROOT}sheets/turned.html`, width: 3 * 520 + 2 * 14 + 48, height: 1500, mobile: false, out: `${STILLS}sheet-turned.png`, waitMs: 1500, probe: PROBE, full: true });

const lean = `<div class="row"><figure><img src="/design/town-plans/stills/crop-plan-land-capital-laukuwelua-antique.png" style="width:640px" alt=""><figcaption><b>Issue #793's still</b>, the full houses, as ruling 6 saw the plan (design/town-plans/stills/, archived)</figcaption></figure><figure><img src="${URL_ROOT}stills/crop-plan-a-capital-laukuwelua-antique.png" style="width:640px" alt=""><figcaption><b>A, as drawn here</b>: the lean houses ruling 3 gave the bird's-eye, which the plan must share</figcaption></figure></div>`;
writeFileSync(`${SHEETS}lean.html`, `${head("Issue #1492, full and lean houses")}<h1>The houses: what ruling 6 saw, and what the plan stands now</h1><p class="why">Seed 42, Laukuwelua, at twice size. The plan of Issue #793's sitting stood the full houses; ruling 3 then gave the bird's-eye the lean ones, and the plan stands the bird's-eye's houses so both views of one town agree.</p>${lean}</body></html>`);

for (const p of PLACES)
  for (const k of ["plan-a", "plan-b", "bird"] as const)
    for (const dress of ["antique", "ink"] as const) {
      if (k === "bird" && !(p.slug === "capital-laukuwelua" && dress === "antique")) continue;
      const f = `${k}-${p.slug}-${dress}`;
      shots.push({ url: `${URL_ROOT}sheets/view.html?f=${f}.svg&w=1040`, width: 1040, height: 768, mobile: false, out: `${STILLS}full-${f}.png`, waitMs: 700, probe: PROBE });
      shots.push({ url: `${URL_ROOT}sheets/view.html?f=${f}.svg&w=1040`, width: 1040, height: 768, mobile: false, out: `${STILLS}crop-${f}.png`, waitMs: 700, clip: { x: 260, y: 258, width: 520, height: 384, scale: 2 } });
    }

// After the crops it shows, which this same list takes.
shots.push({ url: `${URL_ROOT}sheets/lean.html`, width: 2 * 640 + 14 + 48, height: 600, mobile: false, out: `${STILLS}sheet-lean.png`, waitMs: 1500, probe: PROBE, full: true });

writeFileSync(`${SHEETS}shots.json`, JSON.stringify(shots, null, 1));
console.log(`${shots.length} shots listed in ${SHEETS}shots.json`);
