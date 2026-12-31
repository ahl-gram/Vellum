// Issue #1611: a wide sheet for each place, the control first: every arm whole at the plain screen's own width and, under it, the pair one to one. node out/1611-capital-names/mock/wide.ts
import { ARMS, type ArmId } from "./arms.ts";
import { grid, h2, page, type Clip } from "./page.ts";
import { PAIRS, PLAIN } from "./cuts.ts";
const NAME: Readonly<Record<ArmId, string>> = { "as-ruled": "As it is now", small: "A. Small letters for the towns", sans: "B. Another font for the realm", ink: "C. Another ink for the realm (the inks are my picks)", size: "D. A step apart in size", plate: "Tried: the prospect plate's letters", light: "Tried: lighter", slant: "Tried: slanted", "small-ink": "A and C together (the inks are my picks)" };
const sheet = (name: string, title: string, chart: string, where: keyof typeof PAIRS, note: string): void => {
  const [x, y] = PAIRS[where], clip: Clip = [Math.min(x, 1500 - PLAIN), y - 20, PLAIN, 150], ids = Object.keys(ARMS) as ArmId[], of = (a: ArmId) => ({ id: `${chart}-${a}`, head: NAME[a] });
  page(name, 1732, title, note, `${h2("The whole map, as wide as a plain screen shows it")}${grid(ids.map(of), PLAIN)}${h2("The pair, one sheet unit to a dot")}${grid(ids.map((a) => ({ ...of(a), clip })), PLAIN)}`);
};
page("wide-42-close", 1732, "Chart 42 close up, two steps down", "The same lettering on a close-up of the capital. Its sizes there are the engine's own for a close-up, 24 for a capital; the arms' are in mock/arms.ts. Close-ups were drawn for chart 42 only and not counted.", (["deep", "antique"] as const).map((k) => `${h2(k === "deep" ? "Painted" : "Today's antique")}${grid((["as-ruled", "small", "sans", "ink", "size"] as const).map((a) => ({ id: `42-depth-2-${k}-${a}`, head: NAME[a] })), PLAIN)}`).join(""));
sheet("wide-42-painted", "Chart 42, painted", "42-deep", "42-deep", "The chart the question was asked of. The capital is Laukuwelua, its realm the Chiefdom of Rekekoa.");
sheet("wide-59-painted", "Chart 59, painted", "59-deep", "59-deep", "Of charts 1 to 120, the one where the two are the same size and stand nearest: Lehoawau and the Karo Atolls.");
sheet("wide-42-today", "Chart 42, today's antique", "42-antique", "42-today", "As the command line draws it, with no key.");
sheet("wide-87-today", "Chart 87, today's antique", "87-antique", "87-today", "Of charts 1 to 120, the one where the two stand nearest: Dodai and the Shogunate of Shotetsai.");
