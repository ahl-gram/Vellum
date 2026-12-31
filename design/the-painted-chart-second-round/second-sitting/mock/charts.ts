// Issue #1616, second sitting: every sheet the pages show. node out/1616-second/mock/charts.ts [part of a name ...] ; with --list it only says what it would draw. Writes charts/<id>.svg and, for each, one line of what is on it into data/charts/<id>.json.
import { mkdirSync, writeFileSync } from "node:fs";
import { encodeJpeg as trial } from "../../../design/the-painted-chart/measure/own-encoder/encode.ts";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { antiqueSheet, type Marks } from "./antique.ts";
import { DEEPEST, LOOK_IDS, SEEDS } from "./charts-list.ts";
import { landing, zoomFor, type Pace } from "./depths.ts";
import { DRESSES, type DressId } from "./dress.ts";
import { keeping } from "./lone-trees.ts";
import { LOOKS, type LookId } from "./looks.ts";
import type { Rule } from "./names.ts";
import { OUT } from "./out-root.ts";
import { covered, type PanelWay } from "./panels.ts";
import { asJpeg, FINENESS, pictureOf } from "./picture.ts";
import { extraOf, frameWords, planSheet, pictureFor, sheetSvg, type SheetOptions } from "./sheet.ts";
import { closeUp, ENVIRONS, worldOf, type Place } from "./worlds.ts";

type Job = { readonly id: string; readonly run: () => { readonly svg: string; readonly facts: unknown } };
const jobs: Job[] = [];
type Own = { readonly look?: LookId; readonly dress?: DressId; readonly rule?: Rule; readonly panels?: PanelWay; readonly castle?: number; readonly words?: string; readonly lone?: number; readonly key?: boolean };
/** A painted sheet as ruled: the deep sea unless another is named, the firm edge, the key on vellum, the sea named in the margin, ruling 6's rule. */
function painted(id: string, at: number | Place, own: Own = {}): void {
  jobs.push({ id, run: () => {
    const place = typeof at === "number" ? null : at, world = place ? closeUp(place).world : worldOf(at as number), look = LOOKS[own.look ?? "deep"], zoom = place?.zoom ?? 1;
    const opts: SheetOptions = { dress: DRESSES[own.dress ?? "brush"], key: own.key === false ? null : "vellum", zoom, ...(own.rule ? { rule: own.rule } : {}), ...(own.panels ? { panels: own.panels } : {}), ...(own.castle ? { castle: own.castle } : {}), ...(own.words ? { words: own.words } : {}) };
    const plan = planSheet(world, look, opts);
    let picture: string;
    if (own.lone === undefined) picture = pictureFor(plan);
    else { const reading = readSheet({ world, proj: plan.proj, coast: plan.coast, names: plan.names }), view = { scale: FINENESS, zoom }; picture = asJpeg(pictureOf(reading, look, zoom, FINENESS, { ...extraOf(plan), keep: keeping(reading, view, "paint-stamps", own.lone) })); }
    return { svg: sheetSvg(plan, picture), facts: { title: world.title.title, zoom, growth: +plan.growth.toFixed(3), seats: plan.seats.map((s) => ({ name: s.name, kind: s.kind, box: [s.box.x, s.box.y, s.box.w, s.box.h].map((v) => +v.toFixed(1)) })), named: plan.placed.map((p) => p.seat.name), waters: plan.waters.map((w) => w.name), stayed: plan.stayed.map((w) => w.name), panels: plan.panels, under: plan.seats.flatMap((s) => plan.panels.map((p) => [s.name, s.kind, +covered(s, p).toFixed(2)] as const)).filter((u) => u[2] > 0) } };
  } });
}
/** No key on any of them but one, so that the marks and the names are all that differs: the key today's sheet draws would still show today's marks. */
function antique(id: string, at: number | Place, marks: Marks = "today", rule: Rule = "fall", legend = false): void {
  jobs.push({ id, run: () => { const place = typeof at === "number" ? null : at, c = place ? closeUp(place) : null, r = antiqueSheet(c?.world ?? worldOf(at as number), { marks, rule, legend, ...(c ? { recipe: c.recipe } : {}) }); return { svg: r.svg, facts: { stayed: r.stayed.map((w) => w.name), waters: r.waters.map((w) => w.name), named: r.placed.map((p) => p.seat.name), seats: r.seats.map((s) => ({ name: s.name, kind: s.kind, box: [s.box.x, s.box.y, s.box.w, s.box.h].map((v) => +v.toFixed(1)) })) } }; } });
}

// The four worlds, and chart 42 on its three seas and in its three sets of marks.
for (const s of SEEDS) painted(`${s}-deep`, s);
for (const l of LOOK_IDS) for (const d of ["brush", "pen"] as const) if (l !== "deep" || d === "pen") painted(`42-${l}${d === "pen" ? "-pen" : ""}`, 42, { look: l, dress: d });
painted("42-deep-first", 42, { dress: "first", rule: "seek" });
// Close-ups in the three sets of marks: the capital at the second depth and the fourth, and the deepest.
const CAPITAL2 = landing(42, "Laukuwelua", 2), CAPITAL4 = landing(42, "Laukuwelua", 4);
for (const [id, p] of [["42-capital-2", CAPITAL2], ["42-capital-4", CAPITAL4], ["42-deepest", DEEPEST]] as const) for (const d of ["brush", "pen", "first"] as const) painted(`${id}${d === "brush" ? "" : `-${d}`}`, p, { dress: d });
for (const l of ["bright", "limned"] as const) painted(`42-deepest-${l}`, DEEPEST, { look: l });
// Names on marks: the worst sheet of 120, and chart 42 as today's rule would have it.
painted("119-deep", 119);
painted("42-deep-fall", 42, { rule: "fall" });
// The one whole map of 120 where the new key covers a place that today's own key does not.
antique("46-antique-key", 46, "today", "fall", true); for (const w of ["home", "move"] as const) painted(`46-${w}`, 46, { panels: w });
// The same rule with the panels moved off, as the names page wears them; and the inked villages on three more worlds, for probe/seen.ts.
for (const s of [42, 47, 119]) painted(`${s}-move`, s, { panels: "move" });
for (const s of SEEDS) if (s !== 42) painted(`${s}-deep-pen`, s, { dress: "pen" });
// Today's antique, and the same sheet with the redrawn marks truly placed.
antique("42-antique", 42); antique("42-antique-fall", 42, "pictures", "fall"); antique("42-antique-stay", 42, "pictures", "stay");
antique("42-deepest-antique", DEEPEST);
const LEAL = [1, 3, 5].map((d) => [d, landing(84, "Leal", d)] as const);
antique("84-antique", 84); antique("84-antique-pictures", 84, "pictures", "stay"); antique("84-antique-dots", 84, "dots", "stay");
for (const [d, p] of LEAL) { antique(`84-depth-${d}-antique`, p); antique(`84-depth-${d}-pictures`, p, "pictures", "stay"); }
// Panels over places.
for (const w of ["home", "move", "through"] as const) { painted(`34-close-${w}`, ENVIRONS["34-close"], { panels: w }); painted(`42-deepest-${w}`, DEEPEST, { panels: w }); painted(`34-${w}`, 34, { panels: w }); painted(`61-${w}`, 61, { panels: w }); }
antique("34-close-antique", ENVIRONS["34-close"]);
// One place down the five depths, at each pace; and its castle half as big again.
for (const d of [1, 2, 3, 4, 5]) for (const pace of ["step", "round-one", "none"] as const satisfies ReadonlyArray<Pace>) painted(`depth-${d}-${pace}`, { ...landing(42, "Toatauhe", d), zoom: zoomFor(pace, d) }, { key: false });
antique("61-antique", 61);
for (const seed of [3, 6]) painted(`${seed}-deep`, seed);
antique("depth-5-antique", landing(42, "Toatauhe", 5));
for (const d of [3, 5]) painted(`depth-${d}-castle`, landing(42, "Toatauhe", d), { castle: 1.5, key: false });
for (const share of [0.5, 0]) { painted(`42-lone-${share * 100}`, 42, { lone: share }); painted(`42-capital-2-lone-${share * 100}`, CAPITAL2, { lone: share }); painted(`42-deepest-lone-${share * 100}`, DEEPEST, { lone: share }); }
// The same sheet pressed otherwise: how fine, how hard, and the colour at half the fineness of the light. The two colour arms are both the trial encoder's, so that nothing else differs between them.
const PRESSED = { "fine-1": [1, 80, null], "fine-2": [2, 80, null], "quality-70": [1.5, 70, null], "quality-90": [1.5, 90, null], "colour-full": [1.5, 80, false], "colour-half": [1.5, 80, true] } as const;
for (const l of ["deep", "bright"] as const) for (const [arm, [scale, quality, halved]] of Object.entries(PRESSED)) jobs.push({ id: `42-${l}-${arm}`, run: () => {
  const plan = planSheet(worldOf(42), LOOKS[l], { dress: DRESSES.brush, key: "vellum" }), p = pictureOf(readSheet({ world: plan.world, proj: plan.proj, coast: plan.coast, names: plan.names }), plan.look, 1, scale, extraOf(plan));
  return { svg: sheetSvg(plan, halved === null ? asJpeg(p, quality) : `data:image/jpeg;base64,${Buffer.from(trial(p, quality, halved)).toString("base64")}`), facts: { scale, quality, halved } };
} });
// The bottom margin on the limned sea.
for (const [id, w] of [["parchment", "PARCHMENT SEA"], ["pale", "PALE SEA"]] as const) painted(`42-limned-${id}`, 42, { look: "limned", words: frameWords(42, LOOKS.limned).replace("LIMNED SEA", w) });

const args = process.argv.slice(2), list = args.includes("--list"), only = args.filter((a) => a !== "--list"), wanted = jobs.filter((j) => only.length === 0 || only.some((o) => (o.endsWith("$") ? j.id === o.slice(0, -1) : j.id.includes(o))));
if (list) console.log(wanted.map((j) => j.id).join("\n"));
else {
  mkdirSync(`${OUT}/charts`, { recursive: true }); mkdirSync(`${OUT}/data/charts`, { recursive: true });
  for (const j of wanted) { const { svg, facts } = j.run(); writeFileSync(`${OUT}/charts/${j.id}.svg`, svg); writeFileSync(`${OUT}/data/charts/${j.id}.json`, JSON.stringify(facts)); console.log(`${j.id} ${(svg.length / 1e6).toFixed(2)} MB`); }
}
