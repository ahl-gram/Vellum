// The top line and the route tree as typed data. Home has no name on the line (the wordmark carries the home link), and labels stay mixed-case: the Fell SC cut sets the small caps.
/** A name on the top line, by what it opens. Routes here are root-absolute, in trailing-slash directory form. */
export type TopName =
  | { readonly opens: "page"; readonly label: string; readonly href: string }
  | { readonly opens: "menu"; readonly label: string; readonly rows: readonly string[] }
  | { readonly opens: "chart"; readonly label: string };

export const TOP_LINE: readonly TopName[] = [
  { opens: "page", label: "Today", href: "/seed-of-the-day/" },
  { opens: "menu", label: "Explorer", rows: ["/explorer/", "/prospect/", "/ribbon/", "/explorer/portfolio/"] },
  { opens: "menu", label: "Rooms", rows: ["/print-room/", "/reading-room/", "/writing-room/", "/gallery/"] },
  { opens: "chart", label: "Atelier" },
  { opens: "menu", label: "Help", rows: ["/primer/", "/faq/", "/glossary/"] },
];

/** Every page the top line reaches, in its order. */
export const LINE_ROUTES: readonly string[] = TOP_LINE.flatMap((name) =>
  name.opens === "page" ? [name.href] : name.opens === "menu" ? name.rows : [],
);

/** The routes seated straight under home, in the order the discovery files list them; ROUTE_CHILDREN seats the rest. */
export const TOP_ROOMS: readonly string[] = [
  "/seed-of-the-day/",
  "/explorer/",
  "/writing-room/",
  "/reading-room/",
  "/print-room/",
  "/gallery/",
  "/primer/",
  "/faq/",
  "/glossary/",
];

export const ROUTE_NAMES: Readonly<Record<string, string>> = {
  "/": "Vellum",
  "/seed-of-the-day/": "The Seed of the Day",
  "/explorer/": "The Explorer",
  "/writing-room/": "The Writing Room",
  "/reading-room/": "The Reading Room",
  "/print-room/": "The Print Room",
  "/gallery/": "The Gallery",
  "/primer/": "The Primer",
  "/faq/": "Questions & Answers",
  "/glossary/": "The Glossary",
  "/prospect/": "The Prospect",
  "/ribbon/": "The Wayfarer's Ribbon",
  "/explorer/portfolio/": "The Portfolio",
};

export const ROUTE_CHILDREN: Readonly<Record<string, readonly string[]>> = {
  "/explorer/": ["/prospect/", "/ribbon/", "/explorer/portfolio/"],
  "/reading-room/": ["/prospect/"],
  "/faq/": ["/primer/"],
};

export interface Crumb {
  readonly name: string;
  readonly href: string;
}

export interface Trail {
  readonly crumbs: readonly Crumb[];
  readonly current: boolean;
  readonly also: readonly Crumb[];
}

const crumbOf = (href: string): Crumb => {
  const name = ROUTE_NAMES[href];
  if (name === undefined) throw new Error(`no ROUTE_NAMES entry for ${href}: every route the trail names needs one`);
  return { name, href };
};

export function seatOf(route: string): string | null | undefined {
  for (const room of TOP_ROOMS) {
    if (room === route) return null;
    if (ROUTE_CHILDREN[room]?.includes(route)) return room;
  }
  return undefined;
}

export function aliasesOf(route: string): readonly string[] {
  const seat = seatOf(route);
  return TOP_ROOMS.filter((parent) => parent !== seat && ROUTE_CHILDREN[parent]?.includes(route));
}

const onTheLine = (route: string): boolean => TOP_LINE.some((name) => name.opens === "page" && name.href === route);

export function trailFor(path: string): Trail | null {
  const seat = seatOf(path);
  if (seat === undefined) return null;
  return {
    crumbs: ["/", ...(seat === null ? [] : [seat]), path].map(crumbOf),
    current: !onTheLine(path),
    also: aliasesOf(path).map(crumbOf),
  };
}
