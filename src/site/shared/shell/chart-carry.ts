// The chart a reader has open rides the head cluster's roads and home's own cards (Issue #1351 rulings 5, 8, 9 and 10): the address names it, or the folio of a Prospect or a Ribbon opened bare, and a page that names none leaves the tab's last one standing. The served links stay bare, so with scripts off they open the day's chart.
import { readStored, writeStored } from "../storage.ts";

export const CHART_KEY = "vellum.chart.v1";
export const PLATE_KEY = "vellum.plate.v1";
/** By the boxes they stand in: the pointing hand's note and the Primer's press hang in the same head and carry their own addresses. */
export const ROADS = "header.chrome :is(nav.rooms, nav.trail, .also) a[href], .lf-card-enter";
const PROSPECT = "/prospect/";
const TAKES_A_CHART: readonly string[] = [
  PROSPECT,
  "/explorer/",
  "/ribbon/",
  "/explorer/portfolio/",
  "/print-room/",
  "/reading-room/",
];
const TAKES_A_SENTENCE = "/writing-room/";

const NAMES_A_CHART = /^(seed|found)=/;
const A_SENTENCE = /^found=/;
const ON_THE_PLATE = /^(i|hx|hy|sea|river|year|view)(=|$)/;
const STAYS_BEHIND = /^(survey|a|b|table)(=|$)/;
/** How a chart is drawn and where it is looked at, which leaves every town in its place. A key of the world missed here only opens the capital. */
const DRESS = /^(style|theme|legend|arms|beasts|cx|cy|k)(=|$)/;

const pairsOf = (hash: string): readonly string[] =>
  hash
    .replace(/^#/, "")
    .split("&")
    .filter((pair) => pair !== "");

export function chartIn(hash: string): string | null {
  const pairs = pairsOf(hash);
  if (!pairs.some((pair) => NAMES_A_CHART.test(pair))) return null;
  return pairs.filter((pair) => !STAYS_BEHIND.test(pair) && !ON_THE_PLATE.test(pair)).join("&");
}

const worldIn = (hash: string): string =>
  pairsOf(chartIn(hash) ?? "")
    .filter((pair) => !DRESS.test(pair))
    .sort()
    .join("&");

export function keysFor(path: string, chart: string | null, plate: string | null): string | null {
  if (chart === null) return null;
  if (path === TAKES_A_SENTENCE) return pairsOf(chart).some((pair) => A_SENTENCE.test(pair)) ? chart : null;
  if (!TAKES_A_CHART.includes(path)) return null;
  if (path !== PROSPECT || plate === null || worldIn(plate) !== worldIn(chart)) return chart;
  return [chart, ...pairsOf(plate).filter((pair) => ON_THE_PLATE.test(pair))].join("&");
}

export interface CarryPage {
  readonly doc: Document;
  readonly address: () => string;
  readonly onLeave: (run: () => void) => void;
  readonly getStorage: () => Storage;
}

const PRESSES = ["pointerdown", "click", "contextmenu"] as const;

function standing(page: CarryPage): URL {
  const here = new URL(page.address());
  const drawn = page.doc.querySelector<HTMLElement>("[data-chart]")?.dataset.chart;
  if (drawn !== undefined && chartIn(here.hash) === null)
    here.hash = [`seed=${drawn}`, ...pairsOf(here.hash)].join("&");
  return here;
}

export function bindChartCarry(page: CarryPage): void {
  const lay = (e: Event): void => {
    const road = e.target instanceof Element ? e.target.closest(ROADS) : null;
    if (road === null) return;
    const here = standing(page);
    const route = road.getAttribute("href")!.split("#")[0]!;
    const chart = chartIn(here.hash) ?? readStored(page.getStorage, CHART_KEY);
    const keys = keysFor(new URL(route, here).pathname, chart, readStored(page.getStorage, PLATE_KEY));
    road.setAttribute("href", keys === null ? route : `${route}#${keys}`);
  };
  for (const type of PRESSES) page.doc.addEventListener(type, lay);
  page.onLeave(() => {
    const here = standing(page);
    const chart = chartIn(here.hash);
    if (chart === null) return;
    writeStored(page.getStorage, CHART_KEY, chart);
    if (here.pathname === PROSPECT) writeStored(page.getStorage, PLATE_KEY, here.hash);
  });
}
