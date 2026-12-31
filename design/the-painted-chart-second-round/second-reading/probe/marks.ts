// Plate read 2: marks, reeds and key marks told from their ground (shown against hidden), cuts against a fresh render, arm B of question 6 without its reprint.
import { writeFileSync } from "node:fs";
import { readFileSync } from "node:fs";
import { shootAll } from "../../scripts/design/shoot.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", PX = "/private/tmp/claude-501/s/966721801775/scratchpad/px", DIR = `${ROOT}/out/1616-second-plates`;
const H0 = 1157.9310344827586;
const url = (id: string, w: number) => `/out/1616-second-plates/probe/inline.html#/out/1616-second/charts/${id}.svg,${w}`;
const shot = (id: string, w: number, v: string, script?: string, probe?: string) => ({ url: url(id, w), width: w, height: Math.ceil((w * H0) / 1500), mobile: false, waitMs: 1000, ...(script ? { script, scriptWaitMs: 250 } : {}), ...(probe ? { probe } : {}), out: `${PX}/${id}.${w}.${v}.png` });
const hide = (sel: string) => `document.querySelectorAll(${JSON.stringify(sel)}).forEach(e=>e.style.display="none")`;
const MARKSEL = "g.settlement > *", KEYSEL = "#layer-legend image, #layer-legend use";
const GEO = `(()=>{const s=document.querySelector("svg"),k=s.getBoundingClientRect().width/1500;const R=e=>{const r=e.getBoundingClientRect();return[r.left/k,r.top/k,r.width/k,r.height/k]};const lg=document.querySelector("#layer-legend");return JSON.stringify({key:[...document.querySelectorAll(${JSON.stringify(KEYSEL)})].map(e=>({b:R(e),tag:e.tagName})),keyText:lg?[...lg.querySelectorAll("text")].map(t=>({t:t.textContent,b:R(t)})):[],keyRect:lg?[...lg.querySelectorAll("rect")].slice(0,3).map(e=>({fill:getComputedStyle(e).fill,op:getComputedStyle(e).opacity,b:R(e)})):[],legendHTML:lg?lg.innerHTML.slice(0,600).replace(/data:[^"]+/g,"data"):""})})()`;
const list: any[] = [];
for (const s of ["42-deep", "42-deep-pen", "42-deep-first", "42-deepest", "42-deepest-pen", "42-deepest-first", "34-deep", "47-deep", "61-deep"]) for (const w of [806, 1612]) {
  list.push(shot(s, w, "all", undefined, GEO), shot(s, w, "nomarks", hide(MARKSEL)), shot(s, w, "nokey", hide(KEYSEL)));
  if (/pen|first/.test(s)) list.push(shot(s, w, "noreeds", hide("#layer-reeds")));
}
for (const id of ["34-close-through", "34-through", "61-through", "34-close-home", "34-close-move"]) list.push(shot(id, 1500, "all", undefined, GEO), shot(id, 1500, "noreprint", hide("#layer-over-panels")));
const cuts = JSON.parse(readFileSync(`${ROOT}/out/1616-second/data/cuts.json`, "utf8")) as Record<string, any>;
for (const c of Object.values(cuts)) list.push({ ...shot(c.chart, c.across, "x"), clip: { x: Math.round((c.at[0] * c.across) / 1500), y: Math.round((c.at[1] * c.across) / 1500), width: c.dots[0], height: c.dots[1] }, out: `${PX}/cut-${c.id}.png` });
const res: any[] = [];
for (let i = 0; i < list.length; i += 6) { res.push(...(await shootAll(list.slice(i, i + 6), { site: ROOT }))); }
const bad = res.filter((r) => r.http4xx.length || r.consoleErrors.length);
console.log("shots", res.length, "bad", bad.length, JSON.stringify(bad.slice(0, 3).map((r) => [r.out, r.http4xx, r.consoleErrors])));
const geo: any = {};
res.forEach((r, i) => { if (r.probe) geo[list[i].out.split("/").pop()!.replace(".all.png", "")] = JSON.parse(r.probe); });
writeFileSync(`${DIR}/data/geo.json`, JSON.stringify(geo));
