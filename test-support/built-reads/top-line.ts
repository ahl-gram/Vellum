import { PLACES } from "../../src/layouts/atelier-chart.ts";
import { ROUTE_NAMES, TOP_LINE, type TopName } from "../../src/layouts/nav.ts";
import { faults, same, text } from "../built-dom.ts";

const FOLD = 'details[name="head"]:not([open])';

const rowOf = (href: string, route: string): unknown =>
  href === route ? [null, `${ROUTE_NAMES[href]} you are here`] : [href, ROUTE_NAMES[href]];

function pageFaults(e: Element, name: Extract<TopName, { opens: "page" }>, route: string): string[] {
  const read = [e.tagName, e.getAttribute("href"), e.getAttribute("aria-current"), text(e)];
  const want = name.href === route ? ["SPAN", null, "page", name.label] : ["A", name.href, null, name.label];
  return faults([same(read, want) || `${name.label} reads ${JSON.stringify(read)}`]);
}

function menuFaults(e: Element, name: Extract<TopName, { opens: "menu" }>, route: string): string[] {
  const rows = [...e.querySelectorAll(":scope > ul.menu-sheet > li")].map((li) => [
    li.querySelector("a")?.getAttribute("href") ?? null,
    text(li),
  ]);
  return faults([
    same(
      rows,
      name.rows.map((href) => rowOf(href, route)),
    ) || `${name.label}'s rows read ${JSON.stringify(rows)}`,
    e.classList.contains("holds") === name.rows.includes(route) ||
      `${name.label} is lit for a page it does not hold, or dark for one it does`,
  ]);
}

function foldFaults(e: Element, label: string): string[] {
  const press = text(e.querySelector(":scope > summary.menu-press > .menu-name"));
  return faults([
    e.matches(FOLD) || `${label} is not a shut fold of the head's one set`,
    press === label || `${label}'s press reads ${JSON.stringify(press)}`,
  ]);
}

const kindOf = (e: Element): string =>
  e.matches("details.menu") ? "menu" : e.matches("details.atelier-fold") ? "chart" : "page";

export function topLineFaults(doc: Document, route: string): string[] {
  const navs = [...doc.querySelectorAll('header.chrome > nav.rooms[aria-label="The rooms"]')];
  if (navs.length !== 1) return [`${navs.length} top lines`];
  const kids = [...navs[0]!.children];
  const names = kids.filter((_, i) => i % 2 === 0);
  const dots = kids.filter((_, i) => i % 2 === 1);
  if (
    !same(
      names.map(kindOf),
      TOP_LINE.map((n) => n.opens),
    )
  )
    return [`the names open ${JSON.stringify(names.map(kindOf))}`];
  return [
    ...faults([
      dots.every((d) => d.matches('.sep[aria-hidden="true"]')) || "the names are not parted by hidden dots",
      doc.querySelectorAll(`header.chrome ${FOLD}`).length === TOP_LINE.filter((n) => n.opens !== "page").length ||
        "a fold in the head stands off the line, or open",
    ]),
    ...TOP_LINE.flatMap((name, i) => {
      const e = names[i]!;
      if (name.opens === "page") return pageFaults(e, name, route);
      return [...foldFaults(e, name.label), ...(name.opens === "menu" ? menuFaults(e, name, route) : [])];
    }),
  ];
}

export function atelierFaults(doc: Document, route: string): string[] {
  const chart = doc.querySelector(
    'nav.rooms > details.atelier-fold > nav.atelier[aria-label="The chart of the atelier"]',
  );
  if (chart === null) return ["no chart of the atelier hangs from the line"];
  const links = [...chart.querySelectorAll("a.place")].map((a) => a.getAttribute("href"));
  const here = [...chart.querySelectorAll("g.place.here > .pip")].map((pip) => pip.getAttribute("cx"));
  const own = PLACES[route];
  return faults([
    same(
      links.sort(),
      Object.keys(PLACES)
        .filter((r) => r !== route)
        .sort(),
    ) || `its places link to ${JSON.stringify(links)}`,
    same(here, own === undefined ? [] : [String(own.x)]) || `its pins stand at ${JSON.stringify(here)}`,
    chart.querySelectorAll("g.you").length === here.length || "'you are here' does not go with the pin",
    chart.querySelector("[aria-current]") === null || "it carries a page mark",
  ]);
}
