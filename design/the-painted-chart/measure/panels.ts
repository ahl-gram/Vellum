// Issue #1611: how often a panel lies over a town's mark on today's sheets. A scratch copy of src/ whose renderMap leaves its panel plans on globalThis. node panels.ts <firstSeed> <lastSeed>
const T = "/private/tmp/claude-501/s/983160137280/scratchpad/1611-fifth/";
const { defaultRecipe, generateWorld } = await import(T + "src/world/generate.ts");
const { LOD_BANDS, lodWindowFor, quantizeCenter } = await import(T + "src/world/lod.ts");
const { generateRegionWorld, regionTitle } = await import(T + "src/world/region.ts");
const { renderMap } = await import(T + "src/render/map-renderer.ts");
const [a, b] = process.argv.slice(2).map(Number) as [number, number];
const say = (w: any, seed: number, band: number, cx: number, cy: number): void => {
  renderMap(w, { style: "antique", legend: true });
  const { plans, proj, scalebar } = (globalThis as any).__plans;
  const under = (b: any, s: any): boolean => { if (!b) return false; const x = proj.px(s.x), y = proj.py(s.y); return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; };
  const on = w.settlements.filter((s: any) => { const x = proj.px(s.x), y = proj.py(s.y); return x >= proj.margin && y >= proj.margin && x <= proj.widthPx - proj.margin && y <= proj.heightPx - proj.margin; });
  const hid = (b: any): string[] => on.filter((s: any) => under(b, s)).map((s: any) => `${s.name}/${s.kind}`);
  console.log(JSON.stringify({ seed, band, cx, cy, places: on.length, title: hid(plans.cartouche.rect), scale: hid(scalebar), legend: hid(plans.legend?.box) }));
};
for (let seed = a; seed <= b; seed++) {
  const whole = generateWorld(defaultRecipe(seed));
  say(whole, seed, 0, 0.5, 0.5);
  const at: Array<[number, number, number]> = [];
  if (seed === 34) at.push([2, 0.4375, 0.75]);
  for (const s of whole.settlements) if (s.kind === "capital" || s.kind === "seat" || s.kind === "town") for (const band of [1, 2]) at.push([band, s.x / (whole.elev.w - 1), s.y / (whole.elev.h - 1)]);
  const seen = new Set<string>();
  for (const [band, x, y] of at) {
    const q = quantizeCenter(x, y, LOD_BANDS[band]!.sizeUV);
    const win = lodWindowFor(q.cx, q.cy, LOD_BANDS[band]!.sizeUV);
    const key = JSON.stringify(win);
    if (seen.has(key)) continue;
    seen.add(key);
    say(generateRegionWorld(whole, { window: win, gridW: 320, gridH: 240, title: regionTitle(whole, win), detail: true }), seed, band, (win.u0 + win.u1) / 2, (win.v0 + win.v1) / 2);
  }
}
