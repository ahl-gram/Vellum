// Issue #1351 round, after the sitting: does the Print Room's style box cut a style's name once its four controls stand on one row? Every style is chosen in turn, and its name's painted width held against the room the box gives a name.
// node out/1351/mock/style-box.ts > measure/style-box.txt
import { join } from "node:path";
import { shoot } from "./camera.ts";
import { MEASURE, SITES } from "./paths.ts";
import { ROOMS } from "./rooms.ts";

const READ = `JSON.stringify((() => {
  const n = (v) => Math.round(v * 100) / 100;
  const s = document.querySelector("#pr-style"); const c = getComputedStyle(s); const r = s.getBoundingClientRect();
  const pen = document.createElement("canvas").getContext("2d"); const face = [c.fontStyle, c.fontWeight, c.fontSize, c.fontFamily].join(" "); pen.font = face; pen.letterSpacing = c.letterSpacing;
  const free = s.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight);
  const top = new Set(["#pr-seed", "#pr-random", "#pr-style", "#pr-draw"].map((q) => Math.round(document.querySelector(q).getBoundingClientRect().top)));
  return { rows: top.size, width: n(r.width), natural: (() => { const w = s.style.width, m = s.style.minWidth, f = s.style.flex; s.style.width = "max-content"; s.style.minWidth = "max-content"; s.style.flex = "none"; const v = n(s.getBoundingClientRect().width); s.style.width = w; s.style.minWidth = m; s.style.flex = f; return v; })(), free: n(free), appearance: c.appearance, font: pen.font, names: [...s.options].map((o) => [o.textContent.trim(), n(pen.measureText(o.textContent.trim()).width)]) };
})())`;
type Read = { rows: number; width: number; natural: number; free: number; appearance: string; font: string; names: [string, number][] };
const LONGEST = `(() => { const s = document.querySelector("#pr-style"); const pen = document.createElement("canvas").getContext("2d"); const c = getComputedStyle(s); pen.font = [c.fontStyle, c.fontWeight, c.fontSize, c.fontFamily].join(" "); const o = [...s.options].sort((a, b) => pen.measureText(b.textContent).width - pen.measureText(a.textContent).width)[0]; s.value = o.value; s.dispatchEvent(new Event("change", { bubbles: true })); return o.textContent; })()`;
const done = await shoot(["today", "ruled"].map((id) => ({ name: `style-box-${id}`, site: join(SITES, id), shots: [1024, 1280].map((w) => ({ url: ROOMS.print, width: w, height: w === 1024 ? 768 : 800, mobile: false as const, out: join(MEASURE, "style-box", `${id}-${w}.png`), waitMs: 2600, script: LONGEST, scriptWaitMs: 2600, probe: READ, clip: { x: w - 460, y: 60, width: 460, height: 120, scale: 2 } })) })));
for (const id of ["today", "ruled"])
  for (const [i, r] of done.get(`style-box-${id}`)!.entries()) {
    const v = JSON.parse(r.probe!) as Read;
    const cut = v.names.filter(([, w]) => w > v.free);
    console.log(`${id} ${[1024, 1280][i]}: the controls on ${v.rows} row(s); the box ${v.width} wide of the ${v.natural} it would take; ${v.free} inside its padding (${v.appearance}, ${v.font.slice(0, 40)}); names ${v.names.map(([n, w]) => `${n} ${w}`).join(", ")}; cut: ${cut.map(([n]) => n).join(", ") || "none"}`);
  }
