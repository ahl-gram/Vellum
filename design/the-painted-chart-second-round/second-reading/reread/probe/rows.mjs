// Align the first read's stills with the new ones row by row (longest common run of identical rows) and list the bands that differ.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdirSync, writeFileSync } from "node:fs";
const D = "/Users/ahl/CodeProjects/Vellum/out/1616-second-plates";
const rows = (p) => { const b = execFileSync("magick", [p, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 29 }), w = 1170 * 3, out = []; for (let y = 0; y * w < b.length; y++) out.push(createHash("sha1").update(b.subarray(y * w, (y + 1) * w)).digest("base64")); return out; };
const res = {};
for (const f of readdirSync(`${D}/stills/reshot`).sort()) {
  const a = rows(`${D}/stills/reshot/${f}`), b = rows(`/Users/ahl/CodeProjects/Vellum/out/1616-second/stills/${f}`);
  const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const bands = []; let i = 0, j = 0, cur = null;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { if (cur) { bands.push(cur); cur = null; } i++; j++; continue; }
    cur ??= { old: [i, i], new: [j, j] };
    if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) cur.old[1] = ++i; else cur.new[1] = ++j;
  }
  if (cur) bands.push(cur);
  const merged = []; for (const c of bands) { const l = merged.at(-1); if (l && c.new[0] - l.new[1] < 40) { l.new[1] = c.new[1]; l.old[1] = c.old[1]; } else merged.push(c); }
  res[f] = { old: n, new: m, bands: merged };
  console.log(f, n, m, merged.map((c) => `new ${c.new[0]}-${c.new[1]} (old ${c.old[0]}-${c.old[1]})`).join("; ") || "identical");
  merged.forEach((c, k) => { const h = (r) => Math.max(8, r[1] - r[0] + 16), y = (r) => Math.max(0, r[0] - 8); execFileSync("magick", ["(", `${D}/stills/reshot/${f}`, "-crop", `1170x${h(c.old)}+0+${y(c.old)}`, "+repage", ")", "(", `/Users/ahl/CodeProjects/Vellum/out/1616-second/stills/${f}`, "-crop", `1170x${h(c.new)}+0+${y(c.new)}`, "+repage", ")", "-background", "#ff00ff", "-splice", "16x0", "+append", `${D}/reread/stills/diff/${f.slice(0, -4)}-${k}.png`]); });
}
writeFileSync(`${D}/reread/data/bands.json`, JSON.stringify(res, null, 1));
