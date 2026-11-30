import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { generateShowcases } from "../../scripts/build/generate-showcases.ts";
import { HERO_CHART_DIRS, regenHeroCharts } from "../../scripts/build/regen-hero-charts.ts";

// Scriptorium Sub 4 (Issue #205): build-time generation replaces the homegrown site build. SPEC: the ratified 2026-07-21 comment on Issue #202, section 2 and decision D; the hero-charts decision ratified 2026-07-24 (option a, the goldens stay committed).

const root = (p = "") => fileURLToPath(new URL(`../../${p}`, import.meta.url));

test("build-site.ts is retired; charts:regen and the showcase step replace it", () => {
  assert.ok(!existsSync(root("scripts/build-site.ts")), "build-site.ts should be deleted (decision D)");
  const pkg = JSON.parse(readFileSync(root("package.json"), "utf8")) as { scripts: Record<string, string> };
  assert.equal(pkg.scripts["site"], undefined, "npm run site is retired");
  assert.equal(
    pkg.scripts["astro:generate"],
    "node scripts/build/clean-generated.ts && node scripts/build/kit-fonts.ts && node scripts/build/place-files.ts && node scripts/build/build-app-bundles.ts && node scripts/build/generate-showcases.ts && node scripts/build/generate-discovery.ts && node scripts/build/primer-steps.ts && node scripts/build/primer-pictures/main.ts",
    "astro:generate must generate the showcases into generated/ (tsc emit retired at Sub 9, #260), then the discovery files (#286)",
  );
  assert.equal(
    pkg.scripts["charts:regen"],
    "node scripts/build/regen-hero-charts.ts",
    "the thin golden-writer successor",
  );
  assert.equal(pkg.scripts["dev"], "npm run astro:dev", "local preview repoints to the Astro dev server");
  assert.equal(
    pkg.scripts["build"],
    "npm run astro:generate && astro build",
    "the deploy build is the Astro build since the Sub 5 cutover (#206)",
  );
});

test("generateShowcases writes the atlas and gallery a deploy expects", { timeout: 180_000 }, async () => {
  const tmp = root("out/test-showcases");
  rmSync(tmp, { recursive: true, force: true });
  await generateShowcases(tmp);

  const atlasIndex = join(tmp, "atlas", "index.html");
  assert.ok(existsSync(atlasIndex), "atlas/index.html should exist");
  const atlasHtml = readFileSync(atlasIndex, "utf8");
  assert.ok(
    atlasHtml.includes('href="/shared/fonts.css"'),
    "atlas links the root-absolute fonts.css it hard-depends on",
  );
  assert.ok(
    atlasHtml.includes('href="/shared/motion.css"'),
    "atlas links the root-absolute motion.css it hard-depends on",
  );
  const atlasSvgs = readdirSync(join(tmp, "atlas")).filter((f) => f.endsWith(".svg"));
  assert.equal(
    atlasSvgs.length,
    14,
    "atlas should hold 14 SVGs (hero + 3 draughtings + 4 themes + 2 regions + the capital's prospect, #412, + the capital from above, #755, + the capital in plan, #1492, + the road from the capital, #433)",
  );
  assert.ok(atlasSvgs.includes("prospect-capital.svg"), "the capital's prospect plate is written (#412)");
  assert.ok(atlasSvgs.includes("birdseye-capital.svg"), "the capital seen from above is written (#755)");
  assert.ok(atlasSvgs.includes("plan-capital.svg"), "the capital in plan is written (#1492)");
  assert.ok(atlasSvgs.includes("ribbon-capital.svg"), "the road from the capital is written (#433)");
  assert.ok(
    atlasHtml.includes("The Isle of Rahai: a Vellum atlas"),
    "the atlas must be the seed-42 hero world's bound volume",
  );

  const galleryFiles = readdirSync(join(tmp, "gallery"));
  assert.equal(galleryFiles.filter((f) => f.endsWith(".svg")).length, 12, "gallery should hold 12 SVGs");
  assert.ok(galleryFiles.includes("index.css"), "gallery should hold the generated page css");
  assert.ok(!galleryFiles.includes("index.html"), "the standalone gallery shell retired with the #268 re-shell");
  assert.ok(galleryFiles.includes("chart-100.svg"), "the first card must be seed 100");
  assert.ok(galleryFiles.includes(`chart-${100 + 11 * 7919}.svg`), "the last card must sit 11 prime strides along");
  rmSync(tmp, { recursive: true, force: true });
});

test(
  "the no-arg CLI generates into ./generated relative to CWD (the exact astro:generate invocation)",
  { timeout: 180_000 },
  () => {
    const scratch = root("out/test-showcases-cli");
    rmSync(scratch, { recursive: true, force: true });
    mkdirSync(scratch, { recursive: true });
    execFileSync(process.execPath, [root("scripts/build/generate-showcases.ts")], { cwd: scratch });
    assert.ok(
      existsSync(join(scratch, "generated", "atlas", "index.html")),
      "the CLI should write <cwd>/generated/atlas",
    );
    assert.ok(
      existsSync(join(scratch, "generated", "gallery", "index.css")),
      "the CLI should write <cwd>/generated/gallery",
    );
    rmSync(scratch, { recursive: true, force: true });
  },
);

test("charts:regen writes the single committed charts dir (docs/ retired at Sub 5)", () => {
  assert.deepEqual([...HERO_CHART_DIRS], ["src/static/charts"]);
});

test(
  "regenHeroCharts writes the committed golden set, identically, into every charts dir",
  { timeout: 120_000 },
  async () => {
    const tmpA = root("out/test-charts-a");
    const tmpB = root("out/test-charts-b");
    for (const t of [tmpA, tmpB]) rmSync(t, { recursive: true, force: true });
    await regenHeroCharts([tmpA, tmpB]);

    const committed = readdirSync(root("src/static/charts"))
      .filter((f) => f.endsWith(".svg"))
      .sort();
    for (const dir of [tmpA, tmpB]) {
      const written = readdirSync(dir)
        .filter((f) => f.endsWith(".svg"))
        .sort();
      assert.deepEqual(written, committed, "the successor must write exactly the committed golden filenames");
    }
    for (const name of committed) {
      const a = readFileSync(join(tmpA, name), "utf8");
      assert.ok(a.startsWith("<svg") || a.startsWith("<?xml"), `${name} should be an SVG document`);
      assert.equal(a, readFileSync(join(tmpB, name), "utf8"), `${name} must be identical across charts dirs`);
    }
    for (const t of [tmpA, tmpB]) rmSync(t, { recursive: true, force: true });
  },
);
