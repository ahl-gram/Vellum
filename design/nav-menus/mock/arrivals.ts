// Issue #1351 round, after the sitting: every arrival the Primer makes, at 1024, in today's site and the ruled one. The note it hangs under the trail, its hand and its ring are held against every word and control in the corner opposite, since that corner is wider where its controls fit one row again.
// node out/1351/mock/arrivals.ts > measure/arrivals.txt
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { shoot, type Batch } from "./camera.ts";
import { DIST, MEASURE, SITES } from "./paths.ts";

const REWRITES = /step=(explorer-portfolio-bare|gallery-look)/; // these two rewrite their address as they open, and the camera refuses a page that is not where it was sent, so the page is opened bare and goes there itself

const READ = `JSON.stringify((() => {
  const n = (v) => Math.round(v * 10) / 10;
  const shown = (e) => { if (!e || e.hidden) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; };
  const box = (e) => { if (!shown(e)) return null; const r = e.getBoundingClientRect(); return { l: n(r.left), t: n(r.top), r: n(r.right), b: n(r.bottom) }; };
  const framed = (e) => { const b = box(e); if (!b) return null; const s = getComputedStyle(e); const o = parseFloat(s.outlineOffset || "0") + (s.outlineStyle === "none" ? 0 : parseFloat(s.outlineWidth || "0")); return { l: b.l - o, t: b.t - o, r: b.r + o, b: b.b + o }; };
  const corner = document.querySelector(".corner.tr.folio-room");
  const inks = []; const walk = (e) => { for (const c of e.children) { if (["INPUT", "SELECT", "BUTTON"].includes(c.tagName)) { if (shown(c)) inks.push([c.id || c.textContent.trim().slice(0, 20), c.getBoundingClientRect()]); } else walk(c); } for (const t of e.childNodes) if (t.nodeType === 3 && t.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(t); for (const q of g.getClientRects()) if (q.width > 0) inks.push([t.textContent.trim().slice(0, 24), q]); } };
  if (corner) walk(corner);
  const meets = (b) => (b ? inks.map(([w, q]) => [w, n(Math.min(b.r, q.right) - Math.max(b.l, q.left)), n(Math.min(b.b, q.bottom) - Math.max(b.t, q.top))]).filter(([, x, y]) => x > 0 && y > 0).map(([w, x, y]) => w + " " + x + "x" + y) : []);
  const note = document.querySelector("header.chrome .primer-slip");
  const slip = [...document.querySelectorAll("aside.slip, .slip")].find((s) => shown(s) && !s.closest("header"));
  const nb = framed(note), sb = slip ? framed(slip) : null;
  return { step: STEP, path: location.pathname, note: nb, corner: box(corner), slip: sb, noteMeets: meets(nb), noteGap: nb ? inks.filter(([, q]) => Math.min(nb.b, q.bottom) > Math.max(nb.t, q.top)).map(([w, q]) => [n(q.left - nb.r), w]).sort((x, y) => x[0] - y[0])[0] || null : null, noteOnPanel: nb && sb && Math.min(nb.r, sb.r) > Math.max(nb.l, sb.l) && Math.min(nb.b, sb.b) > Math.max(nb.t, sb.t), handMeets: meets(box(document.querySelector(".primer-hand"))), ringMeets: meets(box(document.querySelector(".primer-ring"))) };
})())`;
type Read = { step: string; path: string; note: object | null; corner: object | null; noteMeets: string[]; noteGap: [number, string] | null; noteOnPanel: boolean | null; handMeets: string[]; ringMeets: string[] };
const urls = [...new Set([...readFileSync(join(DIST, "primer", "index.html"), "utf8").matchAll(/\/[a-z/-]*\?step=[a-z-]+[^"\s<]*/g)].map((m) => m[0].replaceAll("&amp;", "&")))];
const HALF = Math.ceil(urls.length / 2);
const batches: Batch[] = ["today", "ruled"].flatMap((id) => [urls.slice(0, HALF), urls.slice(HALF)].map((part, i) => ({ name: `arrivals-${id}-${i}`, site: join(SITES, id), shots: part.map((url) => ({ ...(REWRITES.test(url) ? { url: url.split("?")[0]!, script: `setTimeout(() => location.assign(${JSON.stringify(url)}), 0); "sent"`, scriptWaitMs: 4000 } : { url }), width: 1024, height: 768, mobile: false as const, out: join(MEASURE, "arrivals", `${id}-${/step=([a-z-]+)/.exec(url)![1]}.png`), waitMs: 2600, probe: READ.replace("STEP", JSON.stringify(/step=([a-z-]+)/.exec(url)![1])) })) })));
const done = await shoot(batches);
const all = new Map(["today", "ruled"].map((id) => [id, [0, 1].flatMap((i) => done.get(`arrivals-${id}-${i}`)!.map((r) => JSON.parse(r.probe!) as Read))]));
writeFileSync(join(MEASURE, "arrivals.json"), JSON.stringify(Object.fromEntries(all), null, 1));
for (const [id, rows] of all) {
  console.log(`\n${id}: ${rows.length} arrivals, ${rows.filter((r) => r.note).length} with a note`);
  console.log(`  the note over a word or a control of the corner: ${rows.filter((r) => r.noteMeets.length).map((r) => `${r.step} (${r.noteMeets.join(", ")})`).join("; ") || "none"}`);
  console.log(`  the least room beside the note, to a word or control level with it: ${rows.filter((r) => r.noteGap).sort((a, b) => a.noteGap![0] - b.noteGap![0]).slice(0, 1).map((r) => `${r.noteGap![0]}px in ${r.path}, to "${r.noteGap![1]}"`).join("") || "nothing is level with it"}`);
  console.log(`  the note over the panel: ${rows.filter((r) => r.noteOnPanel).map((r) => r.step).join(", ") || "none"}`);
  console.log(`  the hand over a word or a control of the corner: ${rows.filter((r) => r.handMeets.length).map((r) => `${r.step} (${r.handMeets.join(", ")})`).join("; ") || "none"}`);
}
const ring = (id: string): Map<string, string> => new Map(all.get(id)!.map((r) => [r.step, r.ringMeets.map((m) => m.replace(/ [\d.x]+$/, "")).join(", ") || "nothing"]));
const [was, is] = [ring("today"), ring("ruled")];
console.log(`\nwhat the ring meets differs in: ${[...is].filter(([k, v]) => was.get(k) !== v).map(([k, v]) => `${k} (today ${was.get(k)}; ruled ${v})`).join("; ") || "no arrival"}`);
