import { test } from "node:test";
import assert from "node:assert/strict";
import { deflateSync, inflateSync } from "node:zlib";
import type { Rgb } from "../../../src/render/paint/arithmetic.ts";
import type { MarkKind } from "../../../src/render/paint/mark-kinds.ts";
import { MARK_BOX, markParts } from "../../../src/render/paint/mark-parts.ts";
import { markPicture, type Mark } from "../../../src/render/paint/mark-picture.ts";
import { TEST_LOOK } from "../../../test-support/paint-look.ts";
import { faultsOf, rowOf, shortHash, totalsOf, type MeasuredSheet } from "../../../test-support/paint-pins.ts";
import { decodePng } from "../../../test-support/png-decode.ts";

const KINDS = Object.keys(MARK_BOX) as MarkKind[];
/** The whole map, and the fourth close-up, where a place is drawn house by house. */
const VIEWS = { far: { growth: 1, fineness: 4 }, near: { growth: 2.52, fineness: 2 } } as const;
type View = keyof typeof VIEWS;
const RED: Rgb = [212, 85, 63];
const BLUE: Rgb = [63, 115, 181];

const markOf = (kind: MarkKind, view: View, tint: Rgb = RED): Mark =>
  kind === "capital" || kind === "seat" ? { kind, tint, ...VIEWS[view] } : { kind, ...VIEWS[view] };
const pictured = (kind: MarkKind, view: View, tint?: Rgb) => {
  const { png, box } = markPicture(TEST_LOOK, markOf(kind, view, tint));
  return { png, box, read: decodePng(Buffer.from(png)) };
};
const EVERY = KINDS.flatMap((kind) => (Object.keys(VIEWS) as View[]).map((view) => ({ kind, view })));

const PINS = [
  "capital-far 5cfa4917 e0c16d85",
  "capital-near 3a4a5df0 63f16944",
  "seat-far da40fc54 df62a495",
  "seat-near 9377f87b 1132b186",
  "town-far a8c5c984 c3e9195c",
  "town-near 194c8f64 cb5081b9",
  "village-far 24a1925c ac6175ec",
  "village-near ec3e2a46 acb8dc4e",
  "hamlet-far 974235d1 a616111c",
  "hamlet-near c3acbd10 471d4f76",
  "farmstead-far 1737f493 05943c7a",
  "farmstead-near 5e90c9eb 5cabedfc",
  "mill-far 1e377f38 15acf231",
  "mill-near 1d5ddc89 70bc03bb",
  "ruin-far 9eab15ac 7e86ef84",
  "ruin-near a5375fe7 4a57bc01",
];

test("the small pictures are the same on every machine, in their dots and in their packing (Issue #1641)", () => {
  assert.deepEqual(
    PINS.map((row) => row.split(" ")[0]),
    EVERY.map(({ kind, view }) => `${kind}-${view}`),
    "a small picture has no row, or a row has no picture",
  );
  const measured = EVERY.map(({ kind, view }): MeasuredSheet => {
    const { png, read } = pictured(kind, view);
    const parts = [
      { name: "dots", hash: shortHash(read.bytes), reads: totalsOf(read.bytes) },
      { name: "png", hash: shortHash(png), reads: totalsOf(png) },
    ];
    return { sheet: `${kind}-${view}`, parts };
  });
  const faults = faultsOf("small pictures", PINS, measured);
  assert.ok(
    faults.length === 0,
    [
      `${process.platform} ${process.arch}, Node ${process.version}`,
      ...faults,
      "The rows as read here, to paste only where the change is meant:",
      ...measured.map(rowOf),
    ].join("\n"),
  );
});

/** Read off the round Alex ruled from, `MARK_BOX` in `design/the-painted-chart-second-round/second-sitting/mock/places.ts`: every name on its sheets was placed round these. */
const RULED = {
  capital: { x: -13.6, y: -26, w: 27.1, h: 28.4 },
  seat: { x: -10, y: -19.1, w: 20, h: 21.2 },
  town: { x: -8.4, y: -12.7, w: 17, h: 14.6 },
  village: { x: -7, y: -5.7, w: 14.5, h: 6.8 },
  hamlet: { x: -3.6, y: -3.9, w: 7.9, h: 4.6 },
  farmstead: { x: -4.1, y: -3.1, w: 8.8, h: 4.2 },
  mill: { x: -3.6, y: -4.5, w: 6.3, h: 5.8 },
  ruin: { x: -4.3, y: -10.5, w: 8.9, h: 11.6 },
};
const SOLID = 230;

test("each mark's box is the ruled one, and its picture laid by its own box puts no solid paint outside it (Issue #1641)", () => {
  assert.deepEqual(MARK_BOX, RULED);
  for (const { kind, view } of EVERY) {
    const { growth, fineness } = VIEWS[view];
    const { read, box } = pictured(kind, view);
    const own = MARK_BOX[kind];
    const size = [read.width / fineness, read.height / fineness];
    assert.deepEqual([box.w, box.h], size, `${kind} ${view} is laid at another size than its dots make`);
    /** Rounding a picture's size to whole dots moves its middle by a quarter of a dot at most. */
    const off = [box.x + box.w / 2 - (own.x + own.w / 2) * growth, box.y + box.h / 2 - (own.y + own.h / 2) * growth];
    const middle = `${kind} ${view} is laid ${off.map((v) => v.toFixed(3)).join(" ")} off its box's middle`;
    assert.ok(Math.max(...off.map(Math.abs)) <= 0.25 / fineness, middle);
    let solid = 0;
    const strays: string[] = [];
    for (let i = 0; i < read.width * read.height; i++) {
      if (read.bytes[i * 4 + 3]! < SOLID) continue;
      solid++;
      const x = box.x + ((i % read.width) + 0.5) / fineness;
      const y = box.y + (Math.floor(i / read.width) + 0.5) / fineness;
      const inside =
        x > own.x * growth && x < (own.x + own.w) * growth && y > own.y * growth && y < (own.y + own.h) * growth;
      if (!inside) strays.push(`${x} ${y}`);
    }
    assert.ok(solid > 0, `${kind} ${view} has no solid paint, so this reads nothing`);
    assert.deepEqual(strays, [], `${kind} ${view} has solid paint outside its box`);
  }
});

/** Swept 2026-12-31 over both kinds at four sizes: 124 dots change at fewest, 0.935 of them nearer their own colour at worst, the lowest at 0.221 of the height. */
const FLAG = { fewest: 100, own: 0.9, lowest: 0.25 };

test("a capital's and a realm seat's flag is in its realm's colour, and nothing else of the mark is (Issue #1641)", () => {
  const distance = (a: ReadonlyArray<number>, b: Rgb): number => Math.hypot(...b.map((v, q) => v - a[q]!));
  for (const kind of ["capital", "seat"] as const)
    for (const view of ["far", "near"] as const) {
      const [red, blue] = [RED, BLUE].map((tint) => pictured(kind, view, tint).read);
      const rows: number[] = [];
      let nearer = 0;
      for (let i = 0; i < red!.width * red!.height; i++) {
        const [inRed, inBlue] = [red!, blue!].map(({ bytes }) => [...bytes.subarray(i * 4, i * 4 + 4)]);
        if (inRed!.join() === inBlue!.join()) continue;
        rows.push(Math.floor(i / red!.width));
        if (distance(inRed!, RED) < distance(inRed!, BLUE) && distance(inBlue!, BLUE) < distance(inBlue!, RED))
          nearer++;
      }
      assert.ok(rows.length > FLAG.fewest, `${kind} ${view}: only ${rows.length} dots change with the realm's colour`);
      assert.ok(
        nearer > rows.length * FLAG.own,
        `${kind} ${view}: ${nearer} of ${rows.length} dots take the realm's own colour`,
      );
      assert.ok(
        Math.max(...rows) < red!.height * FLAG.lowest,
        `${kind} ${view}: a dot in row ${Math.max(...rows)} of ${red!.height} changes with the realm, below its flag`,
      );
    }
});

/** A place's growth at each depth of a close-up, from the whole map in. */
const DEPTHS = { whole: 1, first: 1.26, second: 1.587, third: 2, fourth: 2.52 };

test("every place is drawn house by house from the third close-up in, and as one small mark before it (Issue #1616)", () => {
  for (const kind of KINDS) {
    const { whole, first, second, third, fourth } = DEPTHS;
    assert.notDeepEqual(markParts(kind, third), markParts(kind, whole), `${kind}: one drawing at both depths`);
    for (const depth of [first, second]) assert.deepEqual(markParts(kind, depth), markParts(kind, whole), kind);
    assert.deepEqual(markParts(kind, fourth), markParts(kind, third), kind);
  }
});

const packedOf = (png: Buffer): Buffer => {
  const at = png.indexOf("IDAT");
  return png.subarray(at + 4, at + 4 + png.readUInt32BE(at - 4));
};
/** 2026-12-31, all eight kinds in three looks at ten growths and finenesses: 1.23 at worst, on a capital at eight dots a unit. The fixed codes cost about a fifth. */
const HEAVIEST = 1.35;

test("a small picture weighs little more than Node's own packer makes of the same rows (Issue #1641)", () => {
  for (const { kind, view } of EVERY) {
    const packed = packedOf(Buffer.from(markPicture(TEST_LOOK, markOf(kind, view)).png));
    const ratio = packed.length / deflateSync(inflateSync(packed), { level: 9 }).length;
    assert.ok(ratio < HEAVIEST, `${kind} ${view}: ${packed.length} bytes, ${ratio.toFixed(2)} of Node's`);
  }
});
