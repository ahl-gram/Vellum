import { test } from "node:test";
import assert from "node:assert/strict";
import { createRng } from "../../src/core/rng.ts";
import { createLabelArena, type RenderCtx } from "../../src/render/context.ts";
import type { Pt } from "../../src/render/geometry.ts";
import type { CartouchePlan } from "../../src/render/layers/cartouche.ts";
import { firstBerth, seaDecorLayer } from "../../src/render/layers/sea-decor.ts";
import { STYLES } from "../../src/render/style.ts";
import { renderSvg } from "../../src/render/svg.ts";
import { createProjection } from "../../src/render/transform.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { renderMap } from "../../src/render/map-renderer.ts";

const HALF = 45;
const A = { x: 200, y: 200 };
const B = { x: 600, y: 600 };
const C = { x: 1000, y: 200 };
const squareAt = (o: { x: number; y: number }) => ({ x: o.x - HALF, y: o.y - HALF, w: HALF * 2, h: HALF * 2 });
const HERO = { style: "antique", legend: true } as const;

// The centre of a decor glyph on a 1500-wide sheet, from its group's first move-to: the ship's hull opens at (-16.25, -2.5) from it and the serpent's tail at (-51, 0) (`shipNode` and `serpentNode` in `src/render/layers/sea-decor.ts`).
const decorCentre = (svg: string, id: string, dx: number, dy: number): { x: number; y: number } | null => {
  const m = new RegExp(`<g id="${id}"[^>]*><path d="M(-?[\\d.]+) (-?[\\d.]+)`).exec(svg);
  return m === null ? null : { x: Number(m[1]) + dx, y: Number(m[2]) + dy };
};

const GRID = { w: 1501, h: 401 };
const NO_TITLE = { rect: { x: 0, y: 0, w: 0, h: 0 } } as unknown as CartouchePlan;

const seaOpenOnlyAt = (k: number, deepestFirst: ReadonlyArray<Pt>): RenderCtx => {
  const oceanDist = new Float64Array(GRID.w * GRID.h);
  for (const [i, o] of deepestFirst.entries()) oceanDist[o.x + o.y * GRID.w] = 20 - i;
  return {
    world: { elev: GRID, oceanDist },
    style: STYLES.antique,
    proj: createProjection(GRID.w, GRID.h, (GRID.w - 1) * k, 0),
    rng: createRng(1),
    labels: createLabelArena(),
  } as unknown as RenderCtx;
};

const decorOn = (ctx: RenderCtx, k: number, decor: { serpent?: boolean } = {}) => {
  const layer = seaDecorLayer(ctx, NO_TITLE, null, decor);
  assert.ok(layer !== null, "the antique dress drew no decor layer");
  const svg = renderSvg(layer);
  return {
    serpent: decorCentre(svg, "sea-serpent", 51 * k, 0),
    ship: decorCentre(svg, "sea-ship", 16.25 * k, 2.5 * k),
  };
};

const fromA = (dx: number, dy: number): Pt => ({ x: A.x + dx, y: A.y + dy });
const seatOf = (o: Pt, k: number) => ({ x: o.x * k, y: o.y * k });
const HAIR = 0.01;
const SIDES = { left: [-1, 0], right: [1, 0], above: [0, -1], below: [0, 1] } as const;
const freeSidesOfA = (ctx: RenderCtx, k: number, reach: number): string[] =>
  Object.entries(SIDES)
    .filter(([, [dx, dy]]) => ctx.labels.tryClaim({ ...seatOf(fromA(dx * reach, dy * reach), k), w: 0, h: 0 }, 0))
    .map(([side]) => side);

test("the decor ship walks past a taken berth to the next free one, and claims that one alone", () => {
  const labels = createLabelArena();
  labels.claim({ x: A.x + HALF + 4, y: A.y - 10, w: 40, h: 20 });
  assert.equal(firstBerth(labels, [A, B, C], HALF), B);
  assert.equal(labels.tryClaim({ x: B.x - 1, y: B.y - 1, w: 2, h: 2 }, 0), false, "B's square was not claimed");
  assert.equal(labels.tryClaim({ x: C.x - 1, y: C.y - 1, w: 2, h: 2 }, 0), true, "C's square was claimed too");
});

test("the decor ship keeps its first berth whenever it is free", () => {
  assert.equal(firstBerth(createLabelArena(), [A, B], HALF), A);
});

test("the decor ship takes no berth when every berth is taken", () => {
  const labels = createLabelArena();
  labels.claim(squareAt(A));
  labels.claim(squareAt(B));
  assert.equal(firstBerth(labels, [A, B], HALF), undefined);
});

test("the hero chart carries its decor ship (seed 42, antique, legend)", () => {
  const svg = renderMap(generateWorld(defaultRecipe(42)), HERO);
  assert.ok(svg.includes('<g id="sea-ship"'), "the hero chart drew no decor ship");
});

test("a walked ship keeps its distance from the decor serpent (seed 98, antique, legend)", () => {
  const svg = renderMap(generateWorld(defaultRecipe(98)), HERO);
  const serpent = decorCentre(svg, "sea-serpent", 51, 0);
  const ship = decorCentre(svg, "sea-ship", 16.25, 2.5);
  assert.ok(serpent !== null, "fixture drift: seed 98 no longer draws its decor serpent");
  assert.ok(ship !== null, "the decor ship was lost beside the serpent");
  const apart = Math.hypot(serpent.x - ship.x, serpent.y - ship.y);
  assert.ok(apart > 260, `the ship stands ${apart.toFixed(1)} px from the serpent, inside the 260 px it keeps`);
});

test("the decor serpent tries the deepest berth alone", () => {
  for (const [deepest, next] of [
    [A, C],
    [C, A],
  ] as const) {
    const free = seaOpenOnlyAt(1, [deepest, next]);
    assert.deepEqual(decorOn(free, 1).serpent, deepest, "the serpent left a free deepest berth");
    const taken = seaOpenOnlyAt(1, [deepest, next]);
    taken.labels.claim(squareAt(deepest));
    const { serpent, ship } = decorOn(taken, 1);
    assert.equal(serpent, null, "the serpent walked on to the next berth");
    assert.deepEqual(ship, next, "fixture drift: the next berth was not free");
  }
});

test("the decor ship's square ends 45 px from its centre on a 1500 px sheet, and in proportion on a wider one", () => {
  for (const k of [1, 2]) {
    const ctx = seaOpenOnlyAt(k, [A]);
    assert.deepEqual(decorOn(ctx, k, { serpent: false }).ship, seatOf(A, k), `fixture drift: no ship at k ${k}`);
    assert.deepEqual(freeSidesOfA(ctx, k, 45 - HAIR), [], `the ship's square stops short of 45 px at k ${k}`);
    assert.deepEqual(freeSidesOfA(ctx, k, 45), Object.keys(SIDES), `the ship's square runs past 45 px at k ${k}`);
  }
});

test("the decor ship passes a berth 260 px from the decor serpent for one farther off, in proportion on a wider sheet", () => {
  const near = [fromA(260, 0), fromA(240, 98)];
  const past = fromA(260, 2);
  for (const k of [1, 2]) {
    const { serpent, ship } = decorOn(seaOpenOnlyAt(k, [A, ...near, past]), k);
    assert.deepEqual(serpent, seatOf(A, k), `fixture drift: no serpent at k ${k}`);
    assert.deepEqual(ship, seatOf(past, k), `the ship does not stand just past 260 px from the serpent at k ${k}`);
  }
});

test("the decor serpent's square ends 60 px from its centre on a 1500 px sheet, and in proportion on a wider one", () => {
  for (const k of [1, 2]) {
    const ctx = seaOpenOnlyAt(k, [A]);
    assert.deepEqual(decorOn(ctx, k).serpent, seatOf(A, k), `fixture drift: no serpent at k ${k}`);
    assert.deepEqual(freeSidesOfA(ctx, k, 60 - HAIR), [], `the serpent's square stops short of 60 px at k ${k}`);
    assert.deepEqual(freeSidesOfA(ctx, k, 60), Object.keys(SIDES), `the serpent's square runs past 60 px at k ${k}`);
  }
});
