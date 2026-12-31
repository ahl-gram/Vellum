// Issue #1611: the pages. node out/1611-capital-names/mock/ask.ts : two to decide on, one for each kind of map, and two to look at. Every count on them is read from data/counts.json (sweeps/report.ts), data/moves.json (probe/moves.ts), data/no-beasts.json (probe/no-beasts.ts) or data/contrast.json (probe/contrast.ts).
import { mkdirSync, readFileSync } from "node:fs";
import type { ArmId } from "./arms.ts";
import { arm, ask, dots, FULL, row, say, shown } from "./ask-kit.ts";
import { OUT } from "./out-root.ts";
mkdirSync(`${OUT}/sheets`, { recursive: true }); mkdirSync(`${OUT}/stills`, { recursive: true });
type Side = { both: number; one: number; larger: number; same: number; smaller: number; near: number; nearLarger: number; nearSame: number };
type Laid = { all: number; lost: number; gained: number; moved: number; charts: number; up: number; down: number; shrunk: number };
const C = JSON.parse(readFileSync(`${OUT}/data/counts.json`, "utf8")) as { painted: Side; today: Side } & Record<string, Laid>;
const still = (k: string): void => { if (C[k]!.lost + C[k]!.gained + C[k]!.moved !== 0) throw new Error(`${k} moves a name`); };
for (const k of ["painted", "antique", "topographic", "ink", "nautical"]) for (const a of ["small", "sans", "ink"]) still(`${k} ${a}`);
/** What D does to the realms' names, and to today's names with no beast drawn: a caption that says "the only one" or "chart 29" stops the page if the data says otherwise. */
type Pair = { seed: number; was: { gap: number; r: number }; is: { gap: number; r: number } };
type Moves = { moved: Array<{ seed: number; own: boolean }>; pairs: Pair[] };
const M = JSON.parse(readFileSync(`${OUT}/data/moves.json`, "utf8")) as Record<"painted" | "antique", Moves>, bare = (JSON.parse(readFileSync(`${OUT}/data/no-beasts.json`, "utf8")) as Record<string, { all: number; lost: string[]; gained: string[] }>)["antique size"]!;
const near = (m: Moves, at: "was" | "is"): number[] => { const limit = m.pairs.find((q) => q.seed === 42)!.was.gap + 1e-6; return m.pairs.filter((q) => q[at].gap <= limit).map((q) => q.seed); };
const only = <T,>(what: string, l: ReadonlyArray<T>, want: ReadonlyArray<T>): void => { if (JSON.stringify(l) !== JSON.stringify(want)) throw new Error(`${what}: ${JSON.stringify(l)}, not ${JSON.stringify(want)}`); };
const faintest = (id: string): string => { const l = (JSON.parse(readFileSync(`${OUT}/data/contrast.json`, "utf8")) as Record<string, { read: Array<{ t: string; layer: string; edge: number }> }>)[id]!.read.filter((n) => n.layer === "layer-feature-labels" && /^THE (CHIEFDOM OF REKEKOA|HAUWAIWA ATOLLS|RATOA ATOLLS)$/.test(n.t)); if (l.length !== 3) throw new Error(`${id}: ${l.length} realms`); return Math.min(...l.map((n) => n.edge)).toFixed(1); };
const BY = 4 / 3;
const strip = (id: string, tag: string, madeUp?: string): string => row(dots(id, BY, { tag, ...(madeUp ? { madeUp } : {}) }));
const COMMAS = (n: number): string => n.toLocaleString("en-US");

ask("ask-01-painted", "Capital or realm? Painted maps", () => {
  const p = C.painted, d = C["painted size"]!, before = near(M.painted, "was"), after = near(M.painted, "is"), parted = before.filter((q) => !after.includes(q));
  only("new near pairs", after.filter((q) => !before.includes(q)), [29]); for (const q of [42, 59]) if (!M.painted.moved.some((m) => m.seed === q && m.own)) throw new Error(`chart ${q}'s realm stays`);
  const nearestAlike = [...M.painted.pairs].filter((q) => q.was.r === 19).sort((a, b) => a.was.gap - b.was.gap); only("the nearest of one size", [nearestAlike[0]!.seed, nearestAlike.length], [59, p.same]);
  const turn = `<div class="row" style="flex-direction:column;gap:1px">${dots("29-deep-as-ruled", BY, { tag: "29 now" })}${dots("29-deep-size", BY, { tag: "29 under D" })}</div>`;
  const see = (a: ArmId, madeUp?: string): string => row(shown(`42-deep-${a}`, FULL, undefined, madeUp ? { madeUp } : {})) + strip(`42-deep-${a}`, "42") + strip(`59-deep-${a}`, "59");
  return say(`Of charts 1 to 120, ${p.both} name both: the realm’s name is as large as its capital’s on ${p.same} and larger on ${p.larger}. Under each map, as a plain screen shows them: chart 42’s pair, and chart 59’s, the nearest of those ${p.same}.`)
    + arm("", "As it is now", see("as-ruled"))
    + arm("A", "Small letters for the towns", see("small"), "So for every castle town, each a little larger. Big letters are left for realms, ranges and the sea. This undoes Issue #59, which set castle towns in them. No other name moves.")
    + arm("B", "Another font for the realm", see("sans"), "A plain font today’s topographic map already uses, so no font is added. No name moves.")
    + arm("C", "Another ink for the realm", see("ink", "the inks are my picks"), "Gold here and on the bright sea, red on the pale one: every dress needs an ink picked for it. No name moves.")
    + arm("D", "A step apart in size", see("size") + turn, `The capital grows. The realm is the larger by a quarter on ${d.up} charts, the capital on ${d.down}, so ${d.shrunk} realms shrink from what you saw. ${M.painted.moved.length} realms’ names move, chart 42’s and 59’s among them, and so do ${d.moved} other names. That parts ${parted.length} pairs as near as chart 42’s and makes 1 new one: chart 29’s, in the last two strips.`);
});

ask("ask-02-today", "Capital or realm? Today’s maps", () => {
  const p = C.today; only("realms that move", M.antique.moved.map((m) => m.seed), [87]); only("rivers lost", bare.lost, ["68 THE WATERS OF DUGNOT", "68 THE WATERS OF CHEGUNG", "96 WADI FARAI"]); only("a river and a lake gained", bare.gained, ["40 THE WATERS OF CHOSHNO", "40 THE DAINLOO NOR"]);
  const see = (a: ArmId, madeUp?: string): string => row(shown(`42-antique-${a}`, FULL, undefined, madeUp ? { madeUp } : {})) + strip(`42-antique-${a}`, "42") + strip(`87-antique-${a}`, "87");
  return say(`Milder here: the realm’s name is a little smaller on all ${p.both}. Any change redraws every map kept in the repo, so it would ride with Issue #1130. Under each map: chart 42’s pair, and chart 87’s, the nearest of 120.`)
    + arm("", "As they are today", see("as-ruled"))
    + arm("A", "Small letters for the towns", see("small"), "As on the painted map, and the same in all four styles. It undoes Issue #59 here too. No other name moves.")
    + arm("B", "Another font for the realm", see("sans"), `On the topographic map the two fonts trade places, and there the realm gets harder to read: chart 42’s faintest falls from ${faintest("42-topographic-as-ruled")} to ${faintest("42-topographic-sans")}, and under 4.5 is faint. No name moves.`)
    + arm("C", "Another ink for the realm", see("ink", "the inks are my picks"), "Red here. The pen and ink map has one ink, so there it is only grey. No name moves.")
    + arm("D", "A step apart in size", see("size"), `The capital grows; the realm keeps its size. Chart 87’s realm, above, also steps aside, the only one on 120 maps that moves. On most others the two come a hair closer. Of ${COMMAS(bare.all)} names, ${bare.lost.length} rivers’ are lost, and a river’s and a lake’s gained.`);
});

const DRESS = [["deep", "Painted, deep sea"], ["bright", "Painted, bright sea"], ["limned", "Painted, limned sea"], ["antique", "Today’s antique"], ["topographic", "Today’s topographic"], ["ink", "Today’s pen and ink"], ["nautical", "Today’s nautical"]] as const;
const FOUR = [["as-ruled", "now"], ["small", "A"], ["sans", "B"], ["ink", "C"], ["size", "D"]] as const;
ask("see-03-every-dress", "The four in every dress", () => say("Chart 42, as a plain screen shows it.") + DRESS.map(([k, title]) => arm("", title, FOUR.map(([a, t]) => strip(`42-${k}-${a}`, t)).join(""))).join(""));

ask("see-04-also-tried", "Also tried", () => say("Chart 42. Not offered, except A and C worn together, which would be your pick to make.")
  + arm("", "A and C together", row(shown("42-deep-small-ink", FULL, undefined, { tag: "the whole map", madeUp: "the inks are my picks" })) + strip("42-deep-small-ink", "plain screen") + strip("42-antique-small-ink", "plain screen"), "Small letters for the towns, and gold or red for the realm.")
  + arm("", "The house’s old-style font", strip("42-deep-plate", "plain screen") + row(dots("42-deep-plate-sharp", 2 / 3, { tag: "sharp screen" })) + strip("42-antique-plate", "plain screen") + row(dots("42-antique-plate-sharp", 2 / 3, { tag: "sharp screen" })), "The one our prospect plates are lettered in. Handsome on a sharp screen, but on a plain one it only looks fainter.")
  + arm("", "Slanted", strip("42-deep-slant", "plain screen") + strip("42-antique-slant", "plain screen"), "The key says italic is water, and it would no longer be true.")
  + arm("", "Lighter", strip("42-deep-light", "plain screen") + strip("42-antique-light", "plain screen") + strip("42-topographic-light", "plain screen"), "Clear enough painted, too faint on the topographic map."));
