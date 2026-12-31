import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_STYLES } from "../../scripts/build/hero-charts.ts";
import { DRAUGHTINGS } from "../../src/atlas/draughtings.ts";
import { THEMATIC } from "../../src/atlas/thematic.ts";
import { main } from "../../src/cli/main.ts";
import { RIBBON_DRESSES } from "../../src/itinerary/dress/context.ts";
import { PROSPECT_DRESSES } from "../../src/prospect/dress/context.ts";
import { STYLES, type StyleName } from "../../src/render/style.ts";
import { STYLE_NAMES } from "../../src/site/shared/address-grammar.ts";

const EVERY = Object.keys(STYLES).sort() as StyleName[];

test("every style the engine draws is one an address may name, one the command line's help lists and one its refusal offers (Issue #1617)", async (t) => {
  const log = t.mock.method(console, "log", () => undefined);
  await main(["help"]);
  const help = String(log.mock.calls[0]?.arguments[0]);
  const refusal = await main(["chart", "--style", "no such style"]).then(String, (e: unknown) => String(e));
  const listed = (words: string, pattern: RegExp): string[] => (pattern.exec(words)?.[1] ?? "").split(" | ").sort();
  assert.deepEqual([...STYLE_NAMES].sort(), EVERY, "STYLE_NAMES");
  assert.deepEqual(listed(help, /--style <s> +(.+?) {2}\(default/), EVERY, "the help");
  assert.deepEqual(listed(refusal, /\(use (.+)\)/), EVERY, "the refusal");
});

type Place = Readonly<Record<StyleName, "in" | "out">>;

const CHOSEN: ReadonlyArray<readonly [list: string, styles: readonly StyleName[], place: Place]> = [
  [
    "the committed charts",
    HERO_STYLES,
    { antique: "in", topographic: "in", ink: "in", nautical: "in", painted: "out" },
  ],
  [
    "the bound atlas's draughtings, which follow its antique first plate",
    DRAUGHTINGS.map((d) => d.style),
    { antique: "out", topographic: "in", ink: "in", nautical: "in", painted: "out" },
  ],
  [
    "the bound atlas's thematic surveys",
    THEMATIC.map((t) => t.style),
    { antique: "in", topographic: "in", ink: "in", nautical: "in", painted: "out" },
  ],
  [
    "the town plates",
    PROSPECT_DRESSES,
    { antique: "in", topographic: "out", ink: "in", nautical: "out", painted: "out" },
  ],
  [
    "the road strips",
    RIBBON_DRESSES,
    { antique: "in", topographic: "out", ink: "in", nautical: "out", painted: "out" },
  ],
];

test("a list that chooses its styles holds each one written in for it here, and none written out (Issue #1617)", () => {
  for (const [list, styles, place] of CHOSEN)
    assert.deepEqual(
      [...new Set(styles)].sort(),
      EVERY.filter((style) => place[style] === "in"),
      list,
    );
});
