// The Issue #192 address grammar, pure and DOM-free. Ratified vocabulary (the 2026-07-26 comment on Issue #192): a bare `survey` flag or `year=N`, never both and no sentinel year; `survey=<t>` is reserved for mid-sweep addresses and deliberately not built.
import { parseYear } from "../shared/year.ts";
import type { PlateTarget } from "../../render/place-manifest.ts";
import type { HamletPlace } from "../../society/hamlets.ts";

export type Live = { kind: "survey" } | { kind: "year"; year: number };

export function parseLive(params: URLSearchParams): Live | null {
  const yearRaw = params.get("year");
  const year = yearRaw === null ? null : parseYear(yearRaw);
  if (params.has("survey")) return year === null ? { kind: "survey" } : null;
  return year === null ? null : { kind: "year", year };
}

// URLSearchParams cannot serialize a bare flag (`set("survey", "")` emits `survey=`), so finalizeHash respells exactly that one pair to the ratified bare form. Call finalizeHash INSTEAD of params.toString(), never after it.
export function emitLive(params: URLSearchParams, live: Live | null | undefined): void {
  if (!live) return;
  if (live.kind === "survey") params.set("survey", "");
  else params.set("year", String(live.year));
}

export function finalizeHash(params: URLSearchParams): string {
  return params.toString().replace(/(^|&)survey=(?=&|$)/, "$1survey");
}

export function forwardTarget(hash: string): string | null {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const live = parseLive(new URLSearchParams(raw));
  return live?.kind === "year" ? "/reading-room/#" + raw : null;
}

export function prospectTarget(hash: string, target: PlateTarget): string {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const keys =
    target.kind === "settlement"
      ? `i=${target.index}`
      : hamletPairs(target.hamlet)
          .map(([k, v]) => `${k}=${v}`)
          .join("&");
  return "/prospect/#" + (raw ? raw + "&" : "") + keys;
}

export const HAMLET_KEYS = /^(hx|hy|sea|river)(=|$)/;

export function readHamletPlace(get: (key: string) => string | null | undefined): HamletPlace | null {
  const ix = seedFromHash(get("hx") ?? null);
  const iy = seedFromHash(get("hy") ?? null);
  return ix === null || iy === null ? null : { ix, iy, sea: get("sea") === "1", river: get("river") === "1" };
}

export function hamletPairs(p: HamletPlace): ReadonlyArray<readonly [string, string]> {
  return [
    ["hx", String(p.ix)],
    ["hy", String(p.iy)],
    ...(p.sea ? ([["sea", "1"]] as const) : []),
    ...(p.river ? ([["river", "1"]] as const) : []),
  ];
}

export function ribbonTarget(hash: string, idx: number): string {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  return "/ribbon/#" + (raw ? raw + "&" : "") + "a=" + idx;
}

export function liveNow(state: {
  ages: boolean;
  chamber: "survey" | "ages" | null;
  year: number | null | undefined;
  pending: Live | null;
}): Live | null {
  if (!state.ages) return null;
  if (state.chamber === "survey") return { kind: "survey" };
  if (state.chamber === "ages" && state.year != null) return { kind: "year", year: state.year };
  return state.pending;
}

export function seedFromHash(raw: string | null): number | null {
  return raw !== null && /^\d+$/.test(raw) ? Number(raw) : null;
}
