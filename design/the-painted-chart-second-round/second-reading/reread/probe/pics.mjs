// Picture by picture: cut each <img> box out of the old and new stills and compare.
import fs from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
const D = "/Users/ahl/CodeProjects/Vellum/out/1616-second-plates";
const o = JSON.parse(fs.readFileSync(`${D}/data/phone.json`)), n = JSON.parse(fs.readFileSync(`${D}/reread/data/phone.json`));
const res = [];
const key = (p) => `${p.src}|${p.clip ? p.clip.map(Math.round).join(",") : ""}|${Math.round(p.box[2])}x${Math.round(p.box[3])}`;
for (const page of Object.keys(n).sort()) {
  const a = o[page]?.pics ?? [], b = n[page].pics;
  const cut = (still, p, out) => execFileSync("magick", [still, "-crop", `${Math.round(p.box[2] * 3) - 4}x${Math.round(p.box[3] * 3) - 4}+${Math.round(p.box[0] * 3) + 2}+${Math.round(p.box[1] * 3) + 2}`, "+repage", out]);
  const used = new Set(), diffs = [], added = [];
  b.forEach((p, i) => {
    let j = a.findIndex((q, k) => !used.has(k) && key(q) === key(p));
    if (j < 0) { added.push(`#${i} ${p.src} ${p.clip ? p.clip.map(Math.round).join(",") : ""}`); return; }
    used.add(j);
    cut(`${D}/stills/reshot/${page}.png`, a[j], "/private/tmp/claude-501/s/966721801775/scratchpad/rr/a.png"); cut(`${D}/reread/stills/reshot/${page}.png`, p, "/private/tmp/claude-501/s/966721801775/scratchpad/rr/b.png");
    const r = spawnSync("magick", ["compare", "-metric", "AE", "-fuzz", "3%", "/private/tmp/claude-501/s/966721801775/scratchpad/rr/a.png", "/private/tmp/claude-501/s/966721801775/scratchpad/rr/b.png", "null:"], { encoding: "utf8" });
    const ae = parseFloat(r.stderr); const frac = ae / (Math.round(p.box[2] * 3) * Math.round(p.box[3] * 3));
    if (ae > 0) diffs.push(`#${i} ${p.src} ${(100 * frac).toFixed(2)}%`);
  });
  const gone = a.map((q, k) => (used.has(k) ? null : `${q.src} ${q.clip ? q.clip.map(Math.round).join(",") : ""}`)).filter(Boolean);
  res.push({ page, pics: b.length, changed: diffs, added, gone });
  console.log(page, b.length, "changed:", diffs.join("; ") || "none", added.length ? "| new: " + added.join("; ") : "", gone.length ? "| gone: " + gone.join("; ") : "");
}
fs.writeFileSync(`${D}/reread/data/pics.json`, JSON.stringify(res, null, 1));
