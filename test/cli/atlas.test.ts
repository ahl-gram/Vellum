import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { buildAtlas } from "../../src/cli/atlas.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";

test("the atlas includes the nautical plate under Other Draughtings", async () => {
  const seed = 42;
  const dir = "out/test-atlas-nautical";
  await rm(dir, { recursive: true, force: true });
  try {
    await buildAtlas(seed, { out: dir });
    const html = await readFile(join(dir, "index.html"), "utf8");
    const svg = await readFile(join(dir, "world-nautical.svg"), "utf8");
    assert.match(svg, /^<svg/);
    assert.match(html, /world-nautical\.svg/);
    assert.match(html, /<figcaption>Nautical<\/figcaption>/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("the atlas includes the thematic survey plates", async () => {
  const seed = 42;
  const dir = "out/test-atlas-themes";
  await rm(dir, { recursive: true, force: true });
  try {
    await buildAtlas(seed, { out: dir });
    const html = await readFile(join(dir, "index.html"), "utf8");
    assert.match(html, /Thematic Surveys/);
    for (const theme of ["vegetation", "climate", "moisture", "population"]) {
      const svg = await readFile(join(dir, `theme-${theme}.svg`), "utf8");
      assert.match(svg, /^<svg/, `${theme} plate written`);
      assert.match(html, new RegExp(`theme-${theme}\\.svg`), `${theme} linked`);
    }
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("the atlas carries a banner plate with one coat of arms per realm", async () => {
  const seed = 42;
  const dir = "out/test-atlas";
  await rm(dir, { recursive: true, force: true });
  try {
    await buildAtlas(seed, { out: dir });
    const html = await readFile(join(dir, "index.html"), "utf8");
    const world = generateWorld(defaultRecipe(seed));

    assert.match(html, /Banners of the Realms/);
    const banners = (html.match(/class="banner"/g) ?? []).length;
    assert.equal(banners, world.arms.length, "one banner per realm seat");
    assert.ok(world.arms.length >= 1, "fixture should have at least one realm");
    for (const name of world.names.realms) {
      assert.ok(html.includes(name), `expected a banner caption for ${name}`);
    }
    assert.ok(!html.includes("NaN"), "no NaN in the atlas");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("the atlas carries a Chronicle of the world's dated events", async () => {
  const seed = 42;
  const dir = "out/test-atlas-chronicle";
  await rm(dir, { recursive: true, force: true });
  try {
    await buildAtlas(seed, { out: dir });
    const html = await readFile(join(dir, "index.html"), "utf8");
    const world = generateWorld(defaultRecipe(seed));

    assert.match(html, /<h2>Chronicle<\/h2>/);
    const items = (html.match(/<li><span class="year">/g) ?? []).length;
    assert.equal(items, world.history.events.length, "one entry per event");
    assert.ok(world.history.events.length >= 1, "fixture should have events");
    assert.ok(!html.includes("NaN"), "no NaN in the chronicle");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("#412 the atlas carries the capital's prospect plate", async () => {
  const seed = 42;
  const dir = "out/test-atlas-prospect";
  await rm(dir, { recursive: true, force: true });
  try {
    await buildAtlas(seed, { out: dir });
    const html = await readFile(join(dir, "index.html"), "utf8");
    assert.match(html, /<h2>The Prospect of the Capital<\/h2>/);
    assert.match(
      html,
      /<figure><a href="prospect-capital\.svg"><img src="prospect-capital\.svg"/,
      "the plate anchors to its own image, like every other plate",
    );
    const svg = await readFile(join(dir, "prospect-capital.svg"), "utf8");
    assert.match(svg, /^<svg/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("#755 the atlas writes the capital from above, and in plan (#1492), beside its prospect, anchored like every plate", async () => {
  const dir = "out/test-atlas-birdseye";
  await rm(dir, { recursive: true, force: true });
  try {
    await buildAtlas(42, { out: dir });
    const html = await readFile(join(dir, "index.html"), "utf8");
    const section = html.slice(html.indexOf("<h2>The Prospect of the Capital</h2>"));
    assert.ok(html.includes("<h2>The Prospect of the Capital</h2>"), "the prospect's section was found");
    const rise = section.indexOf('<figure><a href="prospect-capital.svg">');
    const above = section.indexOf('<figure><a href="birdseye-capital.svg"><img src="birdseye-capital.svg"');
    assert.ok(rise >= 0 && above > rise, "the capital from above is anchored after the prospect, in its section");
    assert.ok(above < section.indexOf("</section>"), "and inside the section");
    const svg = await readFile(join(dir, "birdseye-capital.svg"), "utf8");
    assert.match(svg, /^<svg/);
    const plan = section.indexOf('<figure><a href="plan-capital.svg"><img src="plan-capital.svg"');
    assert.ok(plan > above, "the capital in plan is anchored after the capital from above (#1492)");
    assert.ok(plan < section.indexOf("</section>"), "and inside the section");
    assert.match(await readFile(join(dir, "plan-capital.svg"), "utf8"), /^<svg/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("the atlas joins the motion folio: links /shared/motion.css and its figures lift under the hand (#130)", async () => {
  const seed = 42;
  const dir = "out/test-atlas-motion";
  await rm(dir, { recursive: true, force: true });
  try {
    await buildAtlas(seed, { out: dir });
    const html = await readFile(join(dir, "index.html"), "utf8");
    assert.match(
      html,
      /<link rel="stylesheet" href="\/shared\/motion\.css">/,
      "atlas should link the shared motion desk so it joins the folio",
    );
    assert.match(
      html,
      /figure a img:hover\s*\{[^}]*transform:[^}]*translateY/,
      "atlas figures should lift under the hand",
    );
    assert.match(
      html,
      /<figure><a href="world-antique\.svg"><img/,
      "and the plate the lift fires on must be the link that earns it",
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("#433 the atlas carries the road from the capital, its plate written beside the others", async () => {
  const dir = "out/test-atlas-road";
  await rm(dir, { recursive: true, force: true });
  try {
    await buildAtlas(42, { out: dir });
    assert.ok(existsSync(join(dir, "ribbon-capital.svg")), "the road's plate is written beside the others");
    const svg = await readFile(join(dir, "ribbon-capital.svg"), "utf8");
    assert.match(svg, /^<svg/);
    assert.match(svg, /viewBox="0 0 1060 740"/);
    const html = await readFile(join(dir, "index.html"), "utf8");
    assert.match(html, /<h2>The Road from the Capital<\/h2>/);
    assert.match(html, /<figure><a href="ribbon-capital\.svg"><img src="ribbon-capital\.svg"/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
