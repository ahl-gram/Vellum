// The Glass's glyph presses over a zoomed chart (Issue #1098): each reads at 4.5:1 or better against the ground its own fill makes, read at rest with the pointer parked off the Glass on the Explorer opened zoomed (EZ5).
import { mouseMove } from "../../support/input.ts";
import { makeSettle, sameJson } from "../../support/settle.ts";
import type { Payload, SuiteContext } from "../../types.ts";
import { LENS } from "../print-room/print.ts";
import { GLYPH_LINES } from "./glyphs.ts";
import { FLOOR_PLAIN, grounds, open, size, withStyle } from "./stage.ts";
import { settleSlid } from "./zoomed.ts";

export const EZ5_AT = "/explorer/#seed=42&cx=0.5000&cy=0.5000&k=2.7440";
// The fill as it stood before Issue #1098, with !important so it wins over the fix at whatever specificity the fix is written; it sets no colour, so it leaves grounds' text-hiding style alone.
export const HALF_INK = ".zoom-btn { background: rgb(from var(--chart-ink) r g b / 0.5) !important; }";
const ROSTER = ["\u2693\uFE0E", "+", "\u2212", "\u2302"];
// 2026-12-01: at EZ5_AT with the fill back at half ink, Hold the sheet and Draw nearer read 3.17 and 4.00 on the Mac harness browser and 3.21 and 4.03 on the CI runner (run 46776482840, lane B), the nearer the 4.5 floor Draw nearer on the runner, 0.47 under it.
const WITNESS = [ROSTER[0]!, ROSTER[1]!];

type Presses = { zoomed: boolean; hovered: boolean; glyphs: string[] };
const PRESSES: Payload<Presses> = `(() => {
  const shown = [...document.querySelectorAll(".corner.br.zoomery button")].filter((b) => b.getBoundingClientRect().width > 0);
  return { zoomed: document.getElementById("map-viewport").classList.contains("zoomed"), hovered: shown.some((b) => b.matches(":hover, :focus-visible")), glyphs: shown.map((b) => b.textContent.trim()).filter((t) => t) };
})()`;

export async function ez5GlassPresses(ctx: SuiteContext): Promise<void> {
  await ctx.setTouch(false);
  await size(ctx, 1024, 768);
  const at = await open(ctx, EZ5_AT, 1024, 768, { w: 1024, h: 768 }, "EZ5");
  await settleSlid(ctx, EZ5_AT);
  const lens = await ctx.evaluate(LENS);
  await mouseMove(ctx.send, 512, 1);
  const presses = await makeSettle(ctx)(PRESSES, sameJson, "EZ5 parked");
  const lines = (await makeSettle(ctx)(GLYPH_LINES, sameJson, "EZ5 ink")).filter((g) => g.piece === "Glass");
  const read = await grounds(ctx, lines);
  const half = await withStyle(ctx, "ez5-half", HALF_INK, () => grounds(ctx, lines));
  const faults: string[] = [];
  if (!at) faults.push("the Explorer is no chart room at 1024x768");
  if (!lens.zoomed || !presses.zoomed) faults.push("the address left the chart unzoomed");
  if (presses.hovered)
    faults.push("a press of the Glass is hovered or focused, so the read is not of the presses at rest");
  if ([...presses.glyphs].sort().join(" ") !== [...ROSTER].sort().join(" "))
    faults.push(`the Glass shows ${presses.glyphs.join(" ")}, not ${ROSTER.join(" ")}`);
  for (const glyph of presses.glyphs) if (!read.some((g) => g.t === glyph)) faults.push(`no read of ${glyph}`);
  for (const g of read.filter((x) => x.ratio < FLOOR_PLAIN)) faults.push(`${g.t} reads ${g.ratio.toFixed(2)}`);
  for (const glyph of WITNESS) {
    const g = half.find((x) => x.t === glyph);
    if (!g || !(g.ratio < FLOOR_PLAIN))
      faults.push(
        `${glyph} reads ${g ? g.ratio.toFixed(2) : "nothing"} with its fill at half ink, so the read cannot see the fill fail`,
      );
  }
  const say = (gs: typeof read): string => gs.map((g) => `${g.t}:${g.ratio.toFixed(2)}`).join(", ");
  ctx.check(
    "EZ5 on the Explorer opened zoomed at 1024x768 (seed 42, k 2.744), its finer sheet drawn and the pointer parked off the Glass, every press of the Glass whose face is a glyph reads at 4.5:1 or better against the ground its own fill makes over the chart; in the same run with that fill taken back to half ink, as it stood before, Hold the sheet and Draw nearer read under 4.5:1, so the read can see the fill fail (Issue #1098; the floor for a press whose face is a glyph, Alex, 2026-11-02, Issue #1160)",
    faults.length === 0,
    `${say(read)}; half ink ${say(half)}` +
      (faults.length ? `; ${faults.length} faults: ${faults.slice(0, 6).join("; ")}` : ""),
  );
}
