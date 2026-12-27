import { readFileSync } from "node:fs"; import { execFileSync } from "node:child_process";
const O = "/Users/ahl/CodeProjects/Vellum/out/1611-plates"; const probes = JSON.parse(readFileSync(O + "/data/glance-probes.json", "utf8")).filter(Boolean);
const lin = (v: number) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
["today-42-antique", "42-bright", "42-deep", "42-limned", "42-storybook"].forEach((c, i) => { const P = JSON.parse(probes[i * 4]).pts; const b = execFileSync("magick", [`${O}/stills/card-${c}.png`, "-alpha", "off", "-blur", "0x0.7", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 27 });
  const L = (x: number, y: number) => { const j = (Math.round(y) * 1200 + Math.round(x)) * 3; return 0.2126 * lin(b[j]!) + 0.7152 * lin(b[j + 1]!) + 0.0722 * lin(b[j + 2]!); };
  const v: number[] = []; for (const [x, y, nx, ny] of P) { const X = x + (1200 - 1500) / 2, Y = y + (630 - 1158) / 2; if (X < 10 || X > 1190 || Y < 10 || Y > 620) continue; const a = L(X + 4 * nx, Y + 4 * ny), d = L(X - 4 * nx, Y - 4 * ny); v.push((Math.max(a, d) + 0.05) / (Math.min(a, d) + 0.05)); }
  v.sort((p, q) => p - q); console.log(c, "n", v.length, "median", v[v.length >> 1]!.toFixed(3), "p75", v[(v.length * 3) >> 2]!.toFixed(3)); });
