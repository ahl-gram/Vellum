// The Prospect room's controller: resolves the address, pulls the plate through the SHARED render worker as a blob <img> (never inline <svg>: the cross-chart url(#) id rule), and re-engraves in place when the year control asks; the world itself never changes on this page.
import { runJob, usesWorker, initWorker } from "../explorer/worker-client.ts";
import { plateDressFor } from "../../prospect/dress/context.ts";
import type { PlateDress } from "../explorer/prospect-job.ts";
import { countLine, layOnTable, LAY_ON_PAGE, trialFace } from "../explorer/chart-drawer.ts";
import {
  emitTable,
  parseTable,
  prospectItemFrom,
  tableHash,
  type TableItem,
  type TableOverrides,
} from "../shared/table-address.ts";
import {
  deviceStorage as store,
  navigationTypeNow,
  readStoredTable,
  tableOnArrival,
  writeStoredTable,
  TRAVERSAL,
} from "../shared/table-store.ts";
import { errorText } from "../shared/error-text.ts";
import { parseProspectAddress, chartTarget, parseYear, ribbonTarget, viewHash, yearHash } from "./address.ts";
import { overridesOfLand, oneOf, PLATE_VIEWS, type PlateView } from "../shared/address-grammar.ts";
import { seedForDate } from "../../world/seed-of-the-day.ts";
import { HAMLET_DRAWN, HAMLET_GLOSS } from "./note-lines.ts";
import { bindProspectRoom, showPlate, writeFolio, writeNote, type RoomFurniture } from "./seats.ts";
import { $ } from "../shared/by-id.ts";
import { nextObjectUrl } from "../shared/object-url.ts";
import { foundAddress, pageFounder, writtenParams } from "../shared/written-world.ts";
import { bootHandOnce } from "../shared/primer-hand.ts";
import type { HamletPlace } from "../../society/hamlets.ts";

declare global {
  interface Window {
    __vellumProspectUsesWorker?: typeof usesWorker;
    __vellumProspectState?: () => {
      seed: number;
      index: number | null;
      hamlet: HamletPlace | null;
      year: number;
      presentYear: number;
      name: string;
      dress: PlateDress;
      era: string;
      keyRows: number;
      roads: boolean;
      svgLength: number;
      view: PlateView;
    } | null;
  }
}

const status = $("pp-status");
const warning = $("pp-warning");
const chartLink = $<HTMLAnchorElement>("pp-chart-link");
const ribbonLink = $<HTMLAnchorElement>("pp-ribbon-link");
const ribbonVerb = $("pp-ribbon-verb");
const yearForm = $<HTMLFormElement>("pp-year-form");
const yearInput = $<HTMLInputElement>("pp-year");
const layPress = $<HTMLButtonElement>("pp-lay");
const layCount = $("pp-lay-count");
const furniture: RoomFurniture = {
  stage: document.querySelector<HTMLElement>(".stage")!,
  sheet: $("sheet"),
  viewport: $("map-viewport"),
  map: $("map"),
  plate: $<HTMLImageElement>("pp-plate"),
  noteTitle: $("note-title"),
  noteWhere: document.querySelector<HTMLElement>("#note .card-where")!,
  noteProse: $("pp-note"),
  gloss: document.querySelector<HTMLElement>("#note .era-gloss")!,
  keyHead: $("pp-key-head"),
  key: $("pp-key"),
  era: $("pp-era"),
  folioTitle: $("folio-title"),
  folioSub: $("folio-sub"),
  pressed: $("pp-pressed"),
};
const sheet = bindProspectRoom(furniture);

const addr = parseProspectAddress(location.hash);
if (addr.hamlet !== null) {
  furniture.noteWhere.textContent = HAMLET_DRAWN;
  furniture.gloss.textContent = HAMLET_GLOSS;
}
const written = await foundAddress(location.hash, pageFounder());
if (written !== null)
  history.replaceState(null, "", "#" + writtenParams(new URLSearchParams(location.hash.slice(1)), written).toString());
// A bare visit lands on today's seed-of-the-day (UTC) and its capital, the same default world as every other surface.
const seed = (written?.seed ?? addr.seed ?? seedForDate(new Date())) >>> 0;
const dress = plateDressFor(addr.style ?? "antique");
// ONE object for the job and for the filed item: two copies of this literal is how the page and the card come to spell one plate two ways, which is what the one builder, `prospectItemFrom` in `src/site/shared/table-address.ts`, exists to prevent and what a divergent INPUT to it would defeat.
const overrides: TableOverrides =
  written !== null
    ? written.overrides
    : {
        ...(addr.type ? { mapType: addr.type } : {}),
        ...(addr.band ? { band: addr.band } : {}),
        ...overridesOfLand(addr),
      };

let view: PlateView = addr.view ?? "rise";
let last: ReturnType<NonNullable<Window["__vellumProspectState"]>> = null;
let lastUrl: string | null = null;
let drawGen = 0;
window.__vellumProspectUsesWorker = usesWorker;
window.__vellumProspectState = () => last;

const seated = (items: ReadonlyArray<TableItem>): ReadonlyArray<TableItem> =>
  items.reduce<ReadonlyArray<TableItem>>((kept, item) => layOnTable(kept, item).items, []);

let table: ReadonlyArray<TableItem> = seated(
  tableOnArrival(parseTable(location.hash), readStoredTable(store), navigationTypeNow()),
);

/** Built from the DRAWN plate, never the address: `addr.index` may be null and would emit no `i`, colliding with a hand-typed capital, and the year is the one actually pressed. */
function filedItem(): TableItem | null {
  return last === null
    ? null
    : prospectItemFrom({
        seed,
        overrides,
        style: addr.style ?? "antique",
        index: last.index,
        hamlet: last.hamlet,
        year: last.year,
        view: last.view,
      });
}

function paintLay(): void {
  const item = filedItem();
  if (!item) {
    layPress.style.display = "none";
    return;
  }
  layPress.style.display = "";
  const trial = layOnTable(table, item);
  const face = trialFace(trial, LAY_ON_PAGE);
  layPress.textContent = face.label;
  layPress.classList.toggle("dim", face.refuses);
  layCount.textContent = countLine(table);
}

layPress.addEventListener("click", () => {
  const item = filedItem();
  if (!item) return;
  const laid = layOnTable(table, item);
  if (laid.refused) {
    paintLay();
    return;
  }
  table = laid.items;
  writeStoredTable(store, table);
  history.replaceState(null, "", tableHash(location.hash, emitTable(table)));
  chartLink.href = chartTarget(location.hash);
  if (last?.index != null) ribbonLink.href = ribbonTarget(location.hash, last.index);
  paintLay();
});

// A page served from the browser's back/forward cache runs no boot code at all, so this is the only place the table it froze can be brought up to date (Issue #634, measured: pageshow fires with persisted true and nothing else does).
window.addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  const held = seated(tableOnArrival(parseTable(location.hash), readStoredTable(store), TRAVERSAL));
  if (emitTable(held) === emitTable(table)) return;
  table = held;
  history.replaceState(null, "", tableHash(location.hash, emitTable(table)));
  chartLink.href = chartTarget(location.hash);
  if (last?.index != null) ribbonLink.href = ribbonTarget(location.hash, last.index);
  paintLay();
});

function writeRoads(res: { readonly index: number | null; readonly name: string; readonly roads: boolean }): void {
  chartLink.href = chartTarget(location.hash);
  if (res.index !== null) ribbonLink.href = ribbonTarget(location.hash, res.index);
  ribbonVerb.textContent = `Take the road from ${res.name} in`;
  ribbonLink.style.display = res.roads ? "" : "none";
}

function draw(year: number | null, writeAddress: boolean): void {
  const myGen = ++drawGen;
  const t0 = performance.now();
  status.textContent = "The engraver is at the plate…";
  runJob({ kind: "prospect", seed, overrides, index: addr.index, hamlet: addr.hamlet, dress, year, view })
    .then((res) => {
      if (myGen !== drawGen) return;
      lastUrl = nextObjectUrl(lastUrl, new Blob([res.svg], { type: "image/svg+xml" }));
      showPlate(furniture, res, seed, lastUrl);
      sheet.rebase();
      if (writeAddress) history.replaceState(null, "", yearHash(location.hash, res.year));
      writeRoads(res);
      yearInput.value = String(res.year);
      writeFolio(furniture, res, seed, dress, Math.round(performance.now() - t0));
      writeNote(furniture, res);
      status.textContent = "";
      sheet.room.layout();
      last = {
        seed,
        index: res.index,
        hamlet: res.hamlet,
        year: res.year,
        presentYear: res.presentYear,
        name: res.name,
        dress,
        era: res.era,
        keyRows: res.key.length,
        roads: res.roads,
        svgLength: res.svg.length,
        view: res.view,
      };
      paintView();
      viewSwitch.style.display = res.hamlet === null ? "" : "none";
      // AFTER `last`, never before it: the press files what `last` names, and painted a beat early it reads the previous plate or none at all.
      paintLay();
      void bootHandOnce();
    })
    .catch((err: unknown) => {
      if (myGen !== drawGen) return;
      status.textContent = "The engraver slipped: " + errorText(err);
    });
}

yearForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const year = parseYear(yearInput.value);
  if (year === null) {
    yearInput.value = last === null ? "" : String(last.year);
    return;
  }
  if (last !== null && year === last.year) return;
  draw(year, true);
});

const viewSwitch = $("pp-view");
const viewPresses = [...document.querySelectorAll<HTMLButtonElement>("#pp-view [data-view]")];

function paintView(): void {
  for (const press of viewPresses) press.setAttribute("aria-pressed", String(press.dataset["view"] === view));
}

function setView(next: PlateView): void {
  if (next === view) return;
  view = next;
  history.replaceState(null, "", viewHash(location.hash, view));
  paintView();
  draw(last === null ? addr.year : last.year, last !== null);
}

for (const press of viewPresses)
  press.addEventListener("click", () => setView(oneOf(press.dataset["view"] ?? null, PLATE_VIEWS) ?? "rise"));
paintView();

chartLink.href = chartTarget(location.hash);
ribbonLink.style.display = "none";
layPress.style.display = "none";
await initWorker();
if (!usesWorker()) warning.hidden = false;
draw(addr.year, false);
