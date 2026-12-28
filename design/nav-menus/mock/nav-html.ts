// Issue #1351 round: the pure rewrite from a built page and a direction to the same page wearing that direction's head cluster. Every edit is anchored on the built markup and throws where its anchor is missing, so a page that changed shape is never half dressed.
import { nameOf, type Direction, type Row, type Top } from "./directions.ts";

const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const SEP = '<span class="sep" aria-hidden="true">·</span>';

export type Mottoes = ReadonlyMap<string, string>;

const rowHtml = (row: Row, path: string, mottoes: Mottoes): string => {
  if (row.kind === "head") return `<li class="menu-by">${esc(row.words)}</li>`;
  if (row.kind === "standin") return `<li><span class="menu-standin">${esc(row.words)}</span></li>`;
  const motto = mottoes.get(row.href);
  if (motto === undefined) throw new Error(`${row.href} says no motto`);
  return row.href === path
    ? `<li><span class="menu-here">${esc(nameOf(row.href))}</span> <span class="menu-you">you are here</span></li>`
    : `<li><a href="${row.href}">${esc(nameOf(row.href))}<span class="menu-motto">${esc(motto)}</span></a></li>`;
};

export const holds = (top: Top, path: string): boolean => top.kind === "menu" && top.rows.some((r) => r.kind === "room" && r.href === path);

const topHtml = (top: Top, path: string, chart: string, mottoes: Mottoes): string => {
  if (top.kind === "page") return top.href === path ? `<span aria-current="page">${esc(top.label)}</span>` : `<a href="${top.href}">${esc(top.label)}</a>`;
  if (top.kind === "chart") {
    const moved = chart
      .replace('<details class="atelier-fold">', '<details class="atelier-fold on-line" name="head">')
      .replace('<summary class="atelier-press">the chart of the atelier</summary>', `<summary class="menu-press">${esc(top.label)}</summary>`);
    if (moved === chart || !moved.includes("menu-press")) throw new Error("the chart's fold is not the markup this round knows");
    return moved;
  }
  const lit = holds(top, path);
  const here = lit ? `<span class="menu-room">${esc(nameOf(path))}</span>` : "";
  return `<details class="menu${lit ? " holds" : ""}" name="head"><summary class="menu-press"><span class="menu-name">${esc(top.label)}</span>${here}</summary><ul class="menu-sheet">${top.rows.map((r) => rowHtml(r, path, mottoes)).join("")}</ul></details>`;
};

const once = (html: string, what: string, from: RegExp, to: (m: string) => string): string => {
  const hits = html.match(new RegExp(from.source, `${from.flags.replace("g", "")}g`)) ?? [];
  if (hits.length !== 1) throw new Error(`${what}: ${hits.length} matches, not one`);
  return html.replace(from, (m) => to(m));
};

const FOLD = /<details class="atelier-fold">[\s\S]*?<\/details>/;

export function dressHead(html: string, dir: Direction, path: string, mottoes: Mottoes): string {
  if (dir.id === "today") return html;
  const chart = html.match(FOLD)?.[0];
  if (chart === undefined) throw new Error(`${path} carries no chart of the atelier`);
  let page = html;
  if (dir.chartOnLine) page = once(page, "the chart's fold", FOLD, () => "");
  else page = page.replace('<details class="atelier-fold">', '<details class="atelier-fold" name="head">');
  page = once(page, "the nav", /<nav class="rooms"[^>]*>[\s\S]*?<\/nav>/, () => `<nav class="rooms" aria-label="The rooms">\n    ${dir.tops.map((t) => topHtml(t, path, chart, mottoes)).join(SEP)}\n  </nav>`);
  const onLine = dir.tops.some((t) => t.kind === "page" && t.href === path);
  if (!onLine) page = page.replace('<span class="here">', '<span aria-current="page">');
  if (path === "/primer/") {
    page = once(page, "the Primer's alias line", /<p class="also">/, () => '<p class="also also-primer">');
    page = page.replaceAll('<path class="road track" d="M158 330', '<path class="road track track-primer" d="M158 330');
  }
  return page;
}
