import { rasterizeSvg } from "../../../../src/site/shared/rasterize.ts";
(globalThis as Record<string, unknown>)["pressAll"] = async (arms: string[]) => {
  const rows = [];
  for (const arm of arms) {
    const svg = await (await fetch(`/${arm}.svg`)).text();
    const t = performance.now();
    const out = await rasterizeSvg(svg, { scale: 2 });
    const ms = Math.round(performance.now() - t);
    const bmp = await createImageBitmap(out.blob);
    const c = new OffscreenCanvas(3, 1).getContext("2d")!;
    [[0.5, 0.33], [0.62, 0.55], [0.1, 0.75]].forEach(([x, y], i) => c.drawImage(bmp, bmp.width * x! - 60, bmp.height * y! - 60, 120, 120, i, 0, 1, 1));
    const d = [...c.getImageData(0, 0, 3, 1).data];
    const at = (i: number): string => d.slice(i * 4, i * 4 + 4).join(",");
    rows.push({ arm, png: `${out.width}x${out.height}`, bytes: out.blob.size, ms, mountains: at(0), woods: at(1), sea: at(2) });
  }
  return JSON.stringify(rows);
};
