// Defects 2 and 3 of the Epic #1611 round, measured on the tree's engine. node 1611-defects.ts <firstSeed> <lastSeed>
const T = "/Users/ahl/CodeProjects/Vellum/.claude/worktrees/design-1611/";
const { defaultRecipe, generateWorld } = await import(T + "src/world/generate.ts");
const { LOD_BANDS, lodWindowFor, quantizeCenter } = await import(T + "src/world/lod.ts");
const { generateRegionWorld, regionTitle } = await import(T + "src/world/region.ts");
const { renderMap } = await import(T + "src/render/map-renderer.ts");
const { spacedTextBox, prunePoints } = await import(T + "src/render/geometry.ts");
const { createProjection, marginFor } = await import(T + "src/render/transform.ts");
const { glyphDensity, GLYPH_MTN_REL, GLYPH_HILL_REL } = await import(T + "src/render/layers/glyphs.ts");
const { minMax } = await import(T + "src/core/grid.ts");
const [a, b] = process.argv.slice(2).map(Number) as [number, number];
type Row = { seed: number; band: number; cx: number; cy: number; seaName: string; seaLand: number; seaCells: number; cap: number; drawn: number; spaced: number };
const measure = (w: any, seed: number, band: number, cx: number, cy: number): Row => {
  const svg: string = renderMap(w, { style: "antique", legend: true });
  const proj = createProjection(w.elev.w, w.elev.h, 1500, marginFor(1500));
  const name = w.names.sea as string;
  let seaLand = -1, seaCells = 0;
  const m = [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].find((t) => t[2] === name && t[1]!.includes('font-style="italic"') && t[1]!.includes('letter-spacing'));
  if (m) {
    const num = (k: string) => Number(new RegExp(`(?:^| )${k}="([^"]+)"`).exec(m[1]!)![1]);
    const box = spacedTextBox(num("x"), num("y"), name, num("font-size"), num("letter-spacing"));
    seaLand = 0;
    for (let gy = 0; gy < w.elev.h; gy++) for (let gx = 0; gx < w.elev.w; gx++) {
      const x = proj.px(gx), y = proj.py(gy);
      if (x < box.x || x > box.x + box.w || y < box.y || y > box.y + box.h) continue;
      seaCells++;
      if (w.elev.data[gx + gy * w.elev.w] > w.seaLevel) seaLand++;
    }
  }
  const { zoom, capScale } = glyphDensity(w.elev.w, w.region);
  const span = Math.max(1e-9, minMax(w.elev).max - w.seaLevel);
  const c: Array<{ x: number; y: number; rel: number; i: number }> = [];
  for (let gy = 1; gy < w.elev.h - 1; gy++) for (let gx = 1; gx < w.elev.w - 1; gx++) {
    const i = gx + gy * w.elev.w, rel = (w.elev.data[i] - w.seaLevel) / span;
    if (rel > GLYPH_MTN_REL) c.push({ x: proj.px(gx), y: proj.py(gy), rel, i });
  }
  c.sort((p, q) => q.rel - p.rel || p.i - q.i);
  const cap = Math.round(260 * capScale);
  return { seed, band, cx, cy, seaName: name, seaLand, seaCells, cap, drawn: (svg.slice(0, svg.indexOf('<g id="furniture"')).match(/href="#gl-mtn-/g) ?? []).length, spaced: prunePoints(c, 15 * zoom, 1e9).length };
};
for (const [seed, cx, cy] of [[34, 0.4375, 0.75], [61, 0.3125, 0.34375]] as const) { const whole = generateWorld(defaultRecipe(seed)); const win = lodWindowFor(cx, cy, LOD_BANDS[2]!.sizeUV); const region = generateRegionWorld(whole, { window: win, gridW: 320, gridH: 240, title: regionTitle(whole, win), detail: true }); console.log(regionTitle(whole, win), JSON.stringify(measure(region, seed, 2, cx, cy))); }
for (let seed = 1; seed <= 0; seed++) {
  const whole = generateWorld(defaultRecipe(seed));
  console.log(JSON.stringify(measure(whole, seed, 0, 0.5, 0.5)));
  const seen = new Set<string>();
  for (const s of whole.settlements) {
    if (s.kind !== "capital" && s.kind !== "seat" && s.kind !== "town") continue;
    for (const band of [1, 2]) {
      const q = quantizeCenter(s.x / (whole.elev.w - 1), s.y / (whole.elev.h - 1), LOD_BANDS[band]!.sizeUV);
      const win = lodWindowFor(q.cx, q.cy, LOD_BANDS[band]!.sizeUV);
      const key = JSON.stringify(win);
      if (seen.has(key)) continue;
      seen.add(key);
      const region = generateRegionWorld(whole, { window: win, gridW: 320, gridH: 240, title: regionTitle(whole, win), detail: true });
      console.log(JSON.stringify(measure(region, seed, band, (win.u0 + win.u1) / 2, (win.v0 + win.v1) / 2)));
    }
  }
}
