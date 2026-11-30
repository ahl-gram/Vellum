// Issue #1492 round, second pass: the Chart Table's drawer holding three gathered bird's-eyes (Laukuwelua, Mectlan, Tau), today and with the plan laid into each cutting as the build would draw it, its label band over the plate's foot as the drawer puts it; and once more with the bands made see-through and outlined, a diagnostic that shows what they cover and that no build draws. Run from the tree: node out/1492/mock/drawer.ts, shoot sheets/shots-drawer.json against <tree>/dist, then node out/1492/mock/drawer.ts crops and shoot sheets/shots-drawer-crops.json the same way.
import { readFileSync, writeFileSync } from "node:fs";
import { OUT_ROOT } from "./root.ts";
import { BLOB, DRAWN_READY, RENAME, UNTIL } from "./room.ts";

const STILLS = `${OUT_ROOT}stills/`;
const SHEETS = `${OUT_ROOT}sheets/`;
const PLACES = [
  { hash: "seed=42&i=0&view=above", name: "Laukuwelua", svg: "plan-a-capital-laukuwelua-antique.svg" },
  { hash: "seed=1&i=1&view=above", name: "Mectlan", svg: "plan-a-seat-mectlan-antique.svg" },
  { hash: "seed=7&i=4&view=above", name: "Tau", svg: "plan-a-town-tau-antique.svg" },
] as const;
const plans = Object.fromEntries(PLACES.map((p) => [p.name, readFileSync(STILLS + p.svg, "utf8")]));

type Clip = { x: number; y: number; width: number; height: number; scale: number };
type Shot = { url: string; width: number; height: number; mobile: boolean; out: string; waitMs: number; script: string; scriptWaitMs: number; probe?: string; clip?: Clip };

const lays: Shot[] = PLACES.map((p, i) => ({
  url: `/prospect/#${p.hash}`,
  width: 1280,
  height: 800,
  mobile: false,
  out: `${STILLS}table-lay-${i + 1}.png`,
  waitMs: 3000,
  script: `(async () => { ${UNTIL} ${DRAWN_READY} const lay = document.getElementById("pp-lay"); await until(() => lay.getBoundingClientRect().width > 0, "the lay press", 15000); lay.click(); await until(() => document.getElementById("pp-lay-count").textContent !== "", "the count", 15000); return true; })()`,
  scriptWaitMs: 600,
  probe: `JSON.stringify({ count: document.getElementById("pp-lay-count").textContent })`,
}));
const READY = `await until(() => { const all = [...document.querySelectorAll(".cuttings li.prospect img")]; return all.length === ${PLACES.length} && all.every((i) => i.complete && i.naturalWidth > 0); }, "the three cuttings", 60000);`;
const OPEN = `${UNTIL} ${BLOB} const tab = document.getElementById("chart-drawer-tab"); await until(() => tab.getBoundingClientRect().width > 0, "the drawer tab", 30000); tab.click(); ${READY}`;
const LAY_IN = `const plans = ${JSON.stringify(plans)}; for (const li of document.querySelectorAll(".cuttings li.prospect")) { const t = li.querySelector(".label b").textContent; const name = t.slice(t.indexOf(" of ") + 4); const i = li.querySelector("img"); await new Promise((res, rej) => { i.onload = res; i.onerror = () => rej(new Error("no plan for " + name)); i.src = blobOf(plans[name]); }); } ${RENAME} rename();`;
const SEE_THROUGH = `for (const l of document.querySelectorAll(".cuttings li.prospect .label")) { l.style.opacity = "0.3"; l.style.outline = "1px solid #c23b22"; }`;
const PROBE = `JSON.stringify({ scrollWidth: document.documentElement.scrollWidth, cuttings: [...document.querySelectorAll(".cuttings li.prospect")].map((li) => { const r = li.getBoundingClientRect(); const i = li.querySelector("img"); const q = i.getBoundingClientRect(); const l = li.querySelector(".label").getBoundingClientRect(); const top = q.top + i.clientTop; return { label: li.querySelector(".label b").textContent, li: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, img: { top: Math.round(top * 10) / 10, h: i.clientHeight, w: i.clientWidth }, band: { top: Math.round(l.top * 10) / 10, bottom: Math.round(l.bottom * 10) / 10, left: Math.round((l.left - q.left - i.clientLeft) * 10) / 10, right: Math.round((l.right - q.left - i.clientLeft) * 10) / 10 }, bandTopInPlate: Math.round(((l.top - top) / i.clientHeight) * 384 * 10) / 10 }; }) })`;
const views: Shot[] = [
  { name: "control", extra: "" },
  { name: "plan-a", extra: LAY_IN },
  { name: "plan-a-seethrough", extra: `${LAY_IN} ${SEE_THROUGH}` },
].map((v) => ({ url: "/explorer/#seed=42", width: 1280, height: 800, mobile: false, out: `${STILLS}table-drawer-${v.name}.png`, waitMs: 4000, script: `(async () => { ${OPEN} ${v.extra} return true; })()`, scriptWaitMs: 1200, probe: PROBE }));

if (process.argv[2] === "crops") {
  const result = JSON.parse(readFileSync(`${SHEETS}shots-drawer-result.json`, "utf8")) as Array<{ out: string; probe: string }>;
  const c = (JSON.parse(result.find((r) => r.out.endsWith("table-drawer-control.png"))!.probe) as { cuttings: Array<{ li: { x: number; y: number; w: number; h: number } }> }).cuttings;
  const x0 = Math.min(...c.map((k) => k.li.x)) - 14;
  const x1 = Math.max(...c.map((k) => k.li.x + k.li.w)) + 14;
  const y0 = Math.min(...c.map((k) => k.li.y)) - 14;
  const y1 = Math.max(...c.map((k) => k.li.y + k.li.h)) + 24;
  const clip: Clip = { x: x0, y: y0, width: x1 - x0, height: y1 - y0, scale: 2 };
  const crops = views.map((v) => ({ ...v, out: v.out.replace("table-drawer-", "table-crop-cutting-"), clip }));
  writeFileSync(`${SHEETS}shots-drawer-crops.json`, JSON.stringify([...lays, ...crops], null, 1));
  console.log(`${crops.length} drawer crops listed at`, JSON.stringify(clip));
} else {
  writeFileSync(`${SHEETS}shots-drawer.json`, JSON.stringify([...lays, ...views], null, 1));
  console.log(`${lays.length + views.length} drawer shots listed`);
}
