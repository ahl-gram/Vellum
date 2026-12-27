const T = "/Users/ahl/CodeProjects/Vellum/.claude/worktrees/design-1611/src/";
const { defaultRecipe, generateWorld } = await import(T + "world/generate.ts");
const { prospectResultFor } = await import(T + "site/explorer/prospect-job.ts");
const { gzipSync } = await import("node:zlib");
for (const [seed, index] of [[42, 0], [42, 10], [61, 0], [34, 0], [47, 0]]) {
  const w = generateWorld(defaultRecipe(seed));
  for (const view of ["rise", "above", "plan"]) {
    const t = performance.now();
    const r = prospectResultFor(w, { index, hamlet: null, dress: "antique", year: null, view } as never);
    console.log(seed, index, r.name, view, "KB", Math.round(r.svg.length / 1000), "gz", Math.round(gzipSync(r.svg).length / 1000), "ms", Math.round(performance.now() - t), /viewBox="([^"]+)"/.exec(r.svg)?.[1]);
  }
}
