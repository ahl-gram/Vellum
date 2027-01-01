import { test } from "node:test";
import assert from "node:assert/strict";
import { boxesOverlap, pointBoxDistance } from "../../src/render/geometry.ts";
import { arcBox, seatSeaName } from "../../src/render/layers/sea-name.ts";
import { seatRose } from "../../src/render/layers/sea-rose.ts";
import { layOut } from "../../src/render/map-renderer.ts";
import type { World } from "../../src/world/types.ts";
import { spotsOf } from "../../test-support/name-contrast.ts";
import { all, attrsOf, FULL, sheetOf } from "../../test-support/painted-dom.ts";
import { worldFor } from "../../test-support/seed-worlds.ts";

const chart42 = worldFor(42);

/** Chart 42's sheet over a sea of our own making: how far each cell lies from land. */
const overSea = (offshore: (gx: number, gy: number) => number) => {
  const { w } = chart42.elev;
  const oceanDist = chart42.oceanDist.map((_, i) => offshore(i % w, Math.floor(i / w)));
  return layOut({ ...chart42, oceanDist }, { ...FULL, legend: false }).ctx;
};
const openSea = overSea((gx, gy) => 60 - Math.hypot(gx - 200, gy - 140) / 10);

test("the sea's name is set in the largest of its sizes that the open water has room for, and of the places with room at the one furthest from land (Issue #1641)", () => {
  const alone = seatSeaName(openSea, []);
  assert.equal(alone?.size, 44, "the largest, with nothing in the way");
  const off = Math.hypot(alone.gx - 200, alone.gy - 140);
  assert.ok(off <= 3, `at the open sea's own middle, give or take the search's step: ${off} cells off`);

  const inTheMiddle = { x: openSea.proj.px(200) - 20, y: openSea.proj.py(140) - 20, w: 40, h: 40 };
  const beside = seatSeaName(openSea, [inTheMiddle]);
  assert.equal(beside?.size, 44, "it moves before it shrinks");
  assert.ok(!boxesOverlap(arcBox(openSea, beside), inTheMiddle, 9), "nine units clear of what stands there");

  const sizes = [14, 10, 8, 6, 4].map((half) => {
    const strait = overSea((_gx, gy) => (Math.abs(gy - 120) <= half ? 20 : 0));
    return seatSeaName(strait, [])?.size ?? null;
  });
  assert.deepEqual(sizes, [44, 40, 28, 24, null], "as a strait narrows, and none at all where eighteen has no room");
});

test("a painted sheet's sea name stands in capitals on a curve that rises at its middle, over no land and no other name, mark or panel (Issue #1641)", () => {
  for (const [seed, size] of [
    [42, 28],
    [23, 44],
    [6, 18],
    [3, 36],
  ] as const) {
    const world = worldFor(seed);
    const { ctx, labelled } = layOut(world, FULL);
    const sheet = sheetOf(world);
    const [, name] = all(sheet, "#layer-sea-name text");
    assert.equal(name?.textContent, world.names.sea.toUpperCase(), `chart ${seed}`);
    assert.equal(name.getAttribute("font-size"), size.toFixed(1), `chart ${seed}: as large as its water allows`);
    const spots = spotsOf(sheet, name);
    const [start, middle] = [spots[0]!, spots[Math.floor(spots.length / 10) * 5]!];
    assert.ok(start[1] - middle[1] > 5, `chart ${seed}: the middle is ${start[1] - middle[1]} above the ends`);
    const { proj } = ctx;
    const { w, data } = world.elev;
    const ashore = spots.filter(([x, y]) => {
      const cell = Math.round((x - proj.px(0)) / proj.scale) + Math.round((y - proj.py(0)) / proj.scale) * w;
      return data[cell]! > world.seaLevel;
    });
    assert.deepEqual(ashore, [], `chart ${seed}: no letter on land`);
    const others = ctx.labels.claimed().filter((box) => box !== labelled.seaSpot?.box);
    assert.ok(others.length > 30, `chart ${seed}: there are others to keep off`);
    const met = others.filter((b) => spots.some(([x, y]) => boxesOverlap({ x, y, w: 0, h: 0 }, b)));
    assert.deepEqual(met, [], `chart ${seed}: no letter on another's room`);
  }
});

test("where no size of the curved name has room, the sea's name stands where every other style puts it, in the sea's ink (Issue #1641)", () => {
  const world = worldFor(20);
  const placed = ["x", "y", "font-size", "font-style", "letter-spacing"];
  const [, name] = all(sheetOf(world), "#layer-sea-name text");
  const engraved = all(sheetOf(world, { style: "antique" }), "#layer-feature-labels text").find(
    (el) => el.textContent === world.names.sea,
  )!;
  assert.equal(name?.textContent, world.names.sea);
  assert.deepEqual(attrsOf(name, placed), attrsOf(engraved, placed));
});

test("the great rose is as wide as the open water the names and panels leave, up to 158 units, and a reach of forty is too small to draw (Issue #1641)", () => {
  assert.equal(seatRose(openSea, [])?.reach, 158);
  const room = overSea(() => 20);
  assert.equal(
    seatRose(room, [])?.reach.toFixed(1),
    (20 * room.proj.scale * 1.12).toFixed(1),
    "the shore cuts its tips",
  );
  const wall = { x: 0, y: 0, w: room.proj.px(160), h: room.proj.heightPx };
  const beyond = seatRose(room, [wall])!;
  assert.ok(room.proj.px(beyond.gx) - wall.w >= beyond.reach / 1.02, "clear of what stands beside it");
  assert.equal(
    seatRose(
      overSea(() => 8),
      [],
    ),
    null,
  );
  const covered = { x: 0, y: 0, w: room.proj.widthPx, h: room.proj.heightPx };
  assert.equal(seatRose(room, [covered]), null);
});

test("a painted sheet's great rose lies in the sea under everything else, held to the water, and takes the small compass's place (Issue #1641)", () => {
  const sheet = sheetOf(chart42);
  const rose = sheet.querySelector("#layer-sea-rose");
  assert.ok(rose !== null && rose.parentElement!.firstElementChild === rose, "first on the map");
  assert.equal(sheet.querySelector("#layer-compass"), null);
  assert.deepEqual(
    [...rose.querySelectorAll("path[fill]")].map((petals) => [
      petals.getAttribute("d")!.split("Z").length - 1,
      petals.getAttribute("fill-opacity"),
    ]),
    [
      [16, null],
      [16, "0.34"],
    ],
    "sixteen petals, one half of each pale",
  );
  const { ctx, labelled } = layOut(chart42, FULL);
  const { gx, gy, reach } = labelled.openWater.rose!;
  const tips = [
    ...rose
      .querySelector("path[fill]")!
      .getAttribute("d")!
      .matchAll(/L([\d.-]+) ([\d.-]+)Z/g),
  ].map(([, x, y]) => (Math.hypot(Number(x) - ctx.proj.px(gx), Number(y) - ctx.proj.py(gy)) / reach).toFixed(2));
  const quarter = ["1.00", "0.50", "0.74", "0.50"];
  assert.deepEqual(tips, [quarter, quarter, quarter, quarter].flat(), "four long petals, four shorter and eight short");
  const held = rose.querySelector("[mask]")!;
  const id = /^url\(#(.+)\)$/.exec(held.getAttribute("mask")!)![1];
  const [square, land] = [...rose.querySelectorAll(`mask[id="${id}"] > *`)];
  assert.equal(square!.getAttribute("fill"), "#fff", "drawn all round where it lies");
  assert.deepEqual(attrsOf(land!, ["fill", "fill-rule"]), ["#000", "evenodd"], "and not on land");
  const coast = sheet.querySelector("#layer-land path")!.getAttribute("d");
  const cut = sheet.querySelector(`defs > path[id="${land!.getAttribute("href")!.slice(1)}"]`);
  assert.equal(cut?.getAttribute("d"), coast, "along the coast the sheet already carries");
  assert.equal(held.getAttribute("opacity"), "0.66");
});

test("a painted sheet's great rose keeps off every name, mark and panel, the sea's own name among them, and may lie where the small compass would (Issue #1641)", () => {
  const over = [42, 20, 6, 23].map((seed) => {
    const { ctx, plans, labelled } = layOut(worldFor(seed), FULL);
    const { name, rose } = labelled.openWater;
    assert.ok(rose !== null, `chart ${seed} has room for one`);
    const [x, y] = [ctx.proj.px(rose.gx), ctx.proj.py(rose.gy)];
    const sea = name === null ? labelled.seaSpot!.box : arcBox(ctx, name);
    const taken = ctx.labels.claimed().filter((box) => box !== plans.compass!.box);
    const crossed = [...taken, sea].filter((b) => pointBoxDistance(x, y, b) < rose.reach / 1.02 - 1e-6);
    assert.deepEqual(crossed, [], `chart ${seed}: nothing within its reach of ${rose.reach}`);
    return pointBoxDistance(x, y, plans.compass!.box) < rose.reach / 1.02;
  });
  assert.ok(over.includes(true), "on one of them it lies over the small compass's room");
});

test("where the great rose has no room the small compass stands as today, and where that has none there is neither (Issue #1641)", () => {
  const within = (cells: number): string[] => {
    const oceanDist = chart42.oceanDist.map((d) => Math.min(d, cells));
    return all(sheetOf({ ...chart42, oceanDist }), "#layer-sea-rose, #layer-compass").map((el) => el.id);
  };
  assert.deepEqual([99, 7, 6].map(within), [["layer-sea-rose"], ["layer-compass"], []]);
});

test("a sheet of any width has its sea name and its rose where the 1500 one has them, unless something of its own stands there (Issue #1641)", () => {
  const laid = (world: World, widthPx: number) => {
    const { ctx, plans, labelled } = layOut(world, { ...FULL, widthPx });
    const own = [labelled.seaSpot?.box, plans.compass?.box];
    const marks = ctx.labels.claimed().filter((box) => !own.includes(box));
    return { ctx, marks, water: labelled.openWater };
  };
  for (const [seed, widthPx] of [
    [36, 2400],
    [72, 2400],
    [103, 900],
  ] as const) {
    const world = worldFor(seed);
    assert.deepEqual(laid(world, widthPx).water, laid(world, 1500).water, `chart ${seed}, ${widthPx} wide`);
  }

  const crowded = worldFor(80);
  const wide = laid(crowded, 2400);
  const [there, moved] = [laid(crowded, 1500), wide].map(({ water }) => arcBox(wide.ctx, water.name!));
  assert.ok(
    wide.marks.some((b) => boxesOverlap(b, there!)),
    "chart 80 at 2400 has a mark where the 1500 sheet has the name",
  );
  assert.deepEqual(
    wide.marks.filter((b) => boxesOverlap(b, moved!)),
    [],
    "so its name looks again",
  );

  const shifted = worldFor(71);
  const narrow = laid(shifted, 900);
  const { proj } = narrow.ctx;
  const [stood, stands] = [laid(shifted, 1500), narrow].map(({ water }) => {
    const { gx, gy, reach } = water.rose!;
    return { x: proj.px(gx), y: proj.py(gy), reach: reach * 0.6 };
  });
  assert.ok(
    narrow.marks.some((b) => pointBoxDistance(stood!.x, stood!.y, b) < stood!.reach / 2),
    "chart 71 at 900 has a mark inside the 1500 sheet's rose",
  );
  assert.deepEqual(
    narrow.marks.filter((b) => pointBoxDistance(stands!.x, stands!.y, b) < stands!.reach * 0.95),
    [],
    "so its rose looks again",
  );

  for (const [seed, widthPx] of [
    [10, 900],
    [77, 4200],
  ] as const) {
    const { ctx, labelled } = layOut(worldFor(seed), { ...FULL, widthPx });
    const { name, rose } = labelled.openWater;
    const sea = name === null ? labelled.seaSpot!.box : arcBox(ctx, name);
    const near = pointBoxDistance(ctx.proj.px(rose!.gx), ctx.proj.py(rose!.gy), sea);
    const ring = (rose!.reach * 0.86 * widthPx) / 1500;
    assert.ok(near > ring, `chart ${seed}, ${widthPx} wide: its rose keeps off its sea's name`);
  }
});

test("two painted sheets on one page share no id that draws a different thing in each (Issue #1482)", () => {
  const drawnBy = (seed: number): Map<string, string> =>
    new Map(
      all(sheetOf(worldFor(seed)), "#layer-sea-name [id], #layer-sea-rose [id]").map((el) => [el.id, el.outerHTML]),
    );
  const [one, other] = [drawnBy(42), drawnBy(23)];
  assert.equal(one.size, 2, "the curve and the mask");
  assert.deepEqual(
    [...one.keys()].filter((id) => other.has(id)),
    [],
  );
});
