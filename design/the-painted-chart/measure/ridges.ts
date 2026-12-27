const T = "/Users/ahl/CodeProjects/Vellum/.claude/worktrees/design-1611/";
const { buildHeightfield } = await import(T + "src/terrain/heightfield.ts");
const { defaultRecipe } = await import(T + "src/world/generate.ts");
const seaMod = await import(T + "src/terrain/sealevel.ts").catch(() => null);
const pick = seaMod?.pickSeaLevel ?? ((elev: any, land: number) => { const s = Float64Array.from(elev.data).sort(); return s[Math.floor((1 - land) * s.length)]!; });
console.log("sea level from", seaMod ? "the engine" : "a quantile");
const { minMax } = await import(T + "src/core/grid.ts");
for (const seed of [42, 7, 61]) for (const w of [undefined, 0.1, 0.7, 1.0]) {
  const r = defaultRecipe(seed);
  const elev = buildHeightfield({ seed, gridW: r.gridW, gridH: r.gridH, mapType: r.mapType, ...(w === undefined ? {} : { ridgedWeight: w }) });
  const sea = pick(elev, r.landFraction), span = minMax(elev).max - sea;
  let land = 0, mtn = 0, hill = 0;
  for (const e of elev.data) if (e > sea) { land++; const rel = (e - sea) / span; if (rel > 0.5) mtn++; else if (rel > 0.3) hill++; }
  console.log({ seed, type: r.mapType, ridgedWeight: w ?? "as shipped", land, highGroundPct: +((100 * mtn) / land).toFixed(1), middlePct: +((100 * hill) / land).toFixed(1) });
}
