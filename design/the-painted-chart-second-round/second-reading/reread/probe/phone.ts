// Plate read 2 of Issue #1616: every page on a 390x844 phone at 3x, and re-shot as its still was. node phone.ts
import { writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { findBrowser } from "../../../src/cli/raster.ts";
import { cleanup, start } from "../../../e2e/harness.ts";
import { freePorts } from "../../../scripts/shared/free-port.ts";
import { shootAll } from "../../../scripts/design/shoot.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", SRC = `${ROOT}/out/1616-second`, DIR = `${ROOT}/out/1616-second-plates/reread`;
mkdirSync(`${DIR}/stills/reshot`, { recursive: true });
const pages = readdirSync(`${SRC}/sheets`).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5)).sort();
const [PORT, DPORT] = await freePorts();
const consoleErrors: string[] = [], http4xx: string[] = [];
const ctx = await start({ browser: findBrowser()!, SITE: ROOT, OUT: `${DIR}/stills`, PORT: PORT!, DPORT: DPORT!, PAGE: "about:blank", results: [], consoleErrors, http4xx, skippedGroups: [], skippedChecks: [] });
const PROBE = `(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
const main=document.querySelector("main"),R=e=>{const r=e.getBoundingClientRect();return[r.left+scrollX,r.top+scrollY,r.width,r.height]};
const own=[];for(const e of main.querySelectorAll("*")){if(e.closest("svg"))continue;for(const n of e.childNodes){if(n.nodeType===3&&n.textContent.trim()){own.push({px:parseFloat(getComputedStyle(e).fontSize),t:n.textContent.trim().slice(0,40),face:getComputedStyle(e).fontFamily.split(",")[0]})}}}
const drawn=[];for(const t of main.querySelectorAll(".drawn svg text")){const s=t.closest("svg"),k=s.getBoundingClientRect().width/s.viewBox.baseVal.width;drawn.push({px:parseFloat(getComputedStyle(t).fontSize)*k,t:t.textContent.slice(0,30)})}
const cache={};async function words(src){if(cache[src])return cache[src];const d=document.createElement("div");d.style.cssText="position:absolute;left:-20000px;top:0;width:1500px";d.innerHTML=(await (await fetch(src)).text()).replace(/ id="/g,' data-was="');document.body.append(d);const s=d.querySelector("svg"),b=s.getBoundingClientRect(),vw=s.viewBox.baseVal.width,k=b.width/vw;const out=[...s.querySelectorAll("text")].filter(t=>!t.closest("defs")&&t.textContent.trim()).map(t=>{const r=t.getBoundingClientRect(),m=t.getScreenCTM();return{t:t.textContent.trim().slice(0,30),px:parseFloat(getComputedStyle(t).fontSize)*Math.hypot(m.a,m.b)/k,x:(r.left-b.left)/k,y:(r.top-b.top)/k,w:r.width/k,h:r.height/k}});d.remove();return cache[src]=out}
const pics=[];for(const img of main.querySelectorAll("img")){const src=img.getAttribute("src"),crop=img.closest(".crop"),box=R(crop||img),ir=R(img);const rec={src:src.split("/").pop(),box,img:ir,nat:[img.naturalWidth,img.naturalHeight],dots:!!img.closest(".dots"),tags:[...img.closest(".plate").querySelectorAll(".tag")].map(x=>x.textContent)};
if(src.endsWith(".svg")){const k=ir[2]/1500,cl=[(box[0]-ir[0])/k,(box[1]-ir[1])/k,box[2]/k,box[3]/k];rec.k=k;rec.clip=cl;const seen=(await words(src)).filter(w=>w.x+w.w/2>cl[0]&&w.x+w.w/2<cl[0]+cl[2]&&w.y+w.h/2>cl[1]&&w.y+w.h/2<cl[1]+cl[3]);const m=seen.sort((a,b)=>a.px-b.px)[0];rec.min=m?{px:m.px*k,t:m.t}:null}pics.push(rec)}
const over=[...main.querySelectorAll("*")].filter(e=>!e.closest("svg")&&!e.closest(".crop,.drawn")&&R(e)[0]+R(e)[2]>R(main)[0]+R(main)[2]+1).length;
return JSON.stringify({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,h:document.documentElement.scrollHeight,over,own,drawn,pics,faces:[...document.fonts].filter(f=>f.status==="loaded").map(f=>f.family)})})()`;
const out: Record<string, any> = {};
for (const p of pages) {
  const e0 = consoleErrors.length, h0 = http4xx.length;
  await ctx.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
  await ctx.send("Page.navigate", { url: "about:blank" });
  await ctx.send("Page.navigate", { url: `http://127.0.0.1:${PORT}/out/1616-second/sheets/${p}.html` });
  for (let i = 0; i < 300; i++) { await ctx.sleep(100, "pace: polling load"); if (await ctx.evaluate<boolean>(`location.pathname.endsWith("/${p}.html")&&document.readyState==="complete"`)) break; }
  await ctx.sleep(800, "pace: settle images");
  const d = JSON.parse(await ctx.evaluate<string>(PROBE, true));
  const { root } = await ctx.send<{ root: { nodeId: number } }>("DOM.getDocument", { depth: -1 });
  await ctx.send("CSS.enable");
  const used = new Set<string>();
  for (const sel of ["h1", "h2", "p", ".tag", ".badge", ".drawn svg text"]) {
    const { nodeIds } = await ctx.send<{ nodeIds: number[] }>("DOM.querySelectorAll", { nodeId: root.nodeId, selector: sel });
    for (const nodeId of nodeIds.slice(0, 30)) { const { fonts } = await ctx.send<{ fonts: Array<{ familyName: string; isCustomFont: boolean }> }>("CSS.getPlatformFontsForNode", { nodeId }); for (const f of fonts) used.add(`${f.familyName}${f.isCustomFont ? "" : " (system)"}`); }
  }
  out[p] = { ...d, used: [...used], http4xx: http4xx.slice(h0), errors: consoleErrors.slice(e0) };
  console.log(p);
}
writeFileSync(`${DIR}/data/phone.json`, JSON.stringify(out, null, 1));
cleanup();
const shots = pages.map((p) => ({ url: `/out/1616-second/sheets/${p}.html`, width: 1170, height: 1200, mobile: false, waitMs: 2000, full: true, probe: "document.documentElement.scrollWidth", out: `${DIR}/stills/reshot/${p}.png` }));
const res = await shootAll(shots, { site: ROOT });
writeFileSync(`${DIR}/data/reshot.json`, JSON.stringify(res, null, 1));
process.exit(0);
