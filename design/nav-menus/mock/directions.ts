// Issue #1351 round: the whole directions as data, every name and address read from the site's own nav model (`src/layouts/nav.ts`), so a menu lists only rooms the site has; the one exception is the coming room, a labelled stand-in.
import { NAV_ITEMS, ROUTE_CHILDREN, ROUTE_NAMES } from "../../../src/layouts/nav.ts";

export type DirectionId = "today" | "five" | "four" | "opens" | "fiveoff" | "fouroff" | "fiveopens" | "ruled";
export type Row = { readonly kind: "room"; readonly href: string } | { readonly kind: "standin"; readonly words: string } | { readonly kind: "head"; readonly words: string };
export type Top =
  | { readonly kind: "page"; readonly label: string; readonly href: string }
  | { readonly kind: "menu"; readonly label: string; readonly rows: readonly Row[] }
  | { readonly kind: "chart"; readonly label: string };
export interface Direction {
  readonly id: DirectionId;
  readonly title: string;
  readonly tops: readonly Top[];
  readonly chartOnLine: boolean;
  readonly whole: boolean;
}

const room = (href: string): Row => {
  if (ROUTE_NAMES[href] === undefined) throw new Error(`${href} is not a route the site names`);
  return { kind: "room", href };
};
export const nameOf = (href: string): string => ROUTE_NAMES[href]!;

const labelOf = (href: string): string => NAV_ITEMS.find((i) => i.href === href)!.label;
const TODAY: Top = { kind: "page", label: labelOf("/seed-of-the-day/"), href: "/seed-of-the-day/" };
const EXPLORER: Top = { kind: "page", label: labelOf("/explorer/"), href: "/explorer/" };

// Alex's own list and order (Issue #1351 comment 6810562925).
const HIS_FOUR = ["/print-room/", "/reading-room/", "/writing-room/", "/gallery/"].map(room);
const HELP: Top = { kind: "menu", label: "Help", rows: ["/primer/", "/faq/", "/glossary/"].map(room) };
// The room Epic Issue #1611's Sub 13 will build: it has no name yet, so its row says what it is and is never a link.
export const COMING: Row = { kind: "standin", words: "a room to come" };
const OFF_THE_EXPLORER = ROUTE_CHILDREN["/explorer/"]!.map(room);
const BY_WAY: Row = { kind: "head", words: "by way of the Explorer" };

const ROOMS_FOUR: Top = { kind: "menu", label: "Rooms", rows: [...HIS_FOUR, COMING] };
const ROOMS_ALL: Top = { kind: "menu", label: "Rooms", rows: [...HIS_FOUR, COMING, BY_WAY, ...OFF_THE_EXPLORER] };
const EXPLORER_OPENS: Top = { kind: "menu", label: "Explorer", rows: [room("/explorer/"), ...OFF_THE_EXPLORER] };
const ATELIER: Top = { kind: "chart", label: "Atelier" };

// The menu's first question is whether the chart of the atelier hangs from a name on the line (A) or stays at the trail's end (B); its second is where the Prospect, the Ribbon and the Portfolio go: in Rooms set apart (A), under the Explorer (B), or off the line as today (C).
export type Chart = "A" | "B";
export type Three = "A" | "B" | "C";
const compose = (id: DirectionId, title: string, chart: Chart, three: Three, whole: boolean): Direction => ({
  id,
  title,
  chartOnLine: chart === "A",
  whole,
  tops: [TODAY, three === "B" ? EXPLORER_OPENS : EXPLORER, three === "A" ? ROOMS_ALL : ROOMS_FOUR, ...(chart === "A" ? [ATELIER] : []), HELP],
});

// Three are drawn whole, in every room and every state; the other three are the pairs of answers left over, built so the working page can answer any pair and a question's still can vary one thing.
export const DIRECTIONS: readonly Direction[] = [
  { id: "today", title: "Today, nine names", tops: [], chartOnLine: false, whole: true },
  compose("five", "Five names", "A", "A", true),
  compose("four", "Four names", "B", "A", true),
  compose("opens", "Four names, the Explorer opens", "B", "B", true),
  compose("fiveopens", "Five names, the Explorer opens", "A", "B", false),
  compose("fiveoff", "Five names, the other three off the line", "A", "C", false),
  compose("fouroff", "Four names, the other three off the line", "B", "C", false),
  // Added after the sitting: 1A with 2B as Alex ruled it (Issue #1351 comment 8164639883), which is `fiveopens` without the stand-in row, since the coming room has no row until it ships.
  { id: "ruled", title: "As ruled", chartOnLine: true, whole: true, tops: [TODAY, EXPLORER_OPENS, { kind: "menu", label: "Rooms", rows: HIS_FOUR }, ATELIER, HELP] },
];
export const direction = (id: DirectionId): Direction => DIRECTIONS.find((d) => d.id === id)!;
