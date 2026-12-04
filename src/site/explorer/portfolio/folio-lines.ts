// The Portfolio's period voice (Issue #521 Sub 3 of Issue #401), pure and DOM-free so the wording is unit-testable
// the way the Chart Table's countLine is. Ruled 2026-09-08: direction C's picture with direction A's
// words, so nothing here says "sheaf".
import { countWord, sheetCount } from "../../shared/count-words.ts";

const NUMERALS = ["i", "ii", "iii", "iv", "v", "vi"] as const;

export function roman(n: number): string {
  return NUMERALS[n - 1] ?? String(n);
}

const capital = (line: string): string => line.charAt(0).toUpperCase() + line.slice(1);

export function boundLine(groups: ReadonlyArray<{ readonly name: string; readonly count: number }>): string {
  if (groups.length === 0) return "";
  const total = groups.reduce((n, g) => n + g.count, 0);
  const parts = groups.map((g, i) => `${i === 0 ? sheetCount(g.count) : countWord(g.count)} from ${g.name}`);
  const list = parts.length === 1 ? parts[0]! : `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)!}`;
  return `${capital(list)}, ${total === 1 ? "" : "each "}drafted here again from its chart's number.`;
}

export function draftedLine(drawn: number, total: number): string {
  if (total === 0) return "";
  if (drawn >= total) return `${capital(sheetCount(total))} drafted`;
  if (drawn === 0) return `none of ${countWord(total)} drafted · a moment more`;
  return `${countWord(drawn)} of ${countWord(total)} drafted · the rest a moment more`;
}

export const BARE_LINE = "No sheets were gathered for this portfolio. The table is laid at the Explorer.";

export const PLATE_TITLE = "How a Portfolio is Gathered";
export const PLATE_SOURCE = "a plate of the house, drawn from The Isle of Rahai, chart № 42";

export function sheetLine(title: string, at: number, of: number): string {
  return `${title} · Sheet ${roman(at)} of ${roman(of)}`;
}

export function beneathLine(beneath: number): string {
  return beneath > 0 ? `${countWord(beneath)} beneath it` : "the last of them";
}

/** The slip's where-line, which the mockup writes with the tally: "six sheets gathered at the Explorer". */
export function gatheredLine(count: number): string {
  return `${sheetCount(count)} gathered at the Explorer`;
}
