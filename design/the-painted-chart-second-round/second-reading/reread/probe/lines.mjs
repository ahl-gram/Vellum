import fs from "node:fs";
const R = "/Users/ahl/CodeProjects/Vellum/out/1616-second", ph = JSON.parse(fs.readFileSync("/Users/ahl/CodeProjects/Vellum/out/1616-second-plates/reread/data/phone.json"));
for (const p of Object.keys(ph).sort()) {
  const srcs = [...new Set(ph[p].pics.map((q) => q.src))];
  const out = srcs.map((s) => { if (!s.endsWith(".svg")) return s; const id = s.slice(0, -4), f = `${R}/data/charts/${id}.json`; if (!fs.existsSync(f)) return `${id} (no record)`; const j = JSON.parse(fs.readFileSync(f)); if (!j.panels) return `${id}[antique]`; const hid = (j.under || []).filter((u) => u[2] >= 0.5).map((u) => u[0]); return `${id}[title ${Math.round(j.panels[0].x)},${Math.round(j.panels[0].y)} scale ${Math.round(j.panels[1].x)},${Math.round(j.panels[1].y)}${j.panels[2] ? ` key ${Math.round(j.panels[2].x)},${Math.round(j.panels[2].y)}` : ""} z${(+j.zoom).toFixed(2)} g${j.growth}${hid.length ? ` HIDES ${hid.join("/")}` : ""}]`; });
  console.log(p, "::", out.join("  "));
}
