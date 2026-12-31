// Every page of the round: at the width it was designed for, and the decision pages on a 390 by 844 phone at 3 dots per CSS pixel. node out/1616-plates/probe/pages.ts
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { findBrowser } from "../../../src/cli/raster.ts";
import { cleanup, start } from "../../../e2e/harness.ts";
import { freePorts } from "../../../scripts/shared/free-port.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", DIR = `${ROOT}/out/1616-plates`;
const [PORT, DPORT] = await freePorts();
const consoleErrors: string[] = [], http4xx: string[] = [];
const ctx = await start({ browser: findBrowser()!, SITE: ROOT, OUT: `${ROOT}/out`, PORT: PORT!, DPORT: DPORT!, PAGE: "about:blank", results: [], consoleErrors, http4xx, skippedGroups: [], skippedChecks: [] });
const pages = readdirSync(`${ROOT}/out/1616/sheets`).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5)).sort();
const PROBE = `(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
const figs=[...document.querySelectorAll("figure,.grid>img,.grid>.crop,main>img,main>.crop,div>img,.crop")].filter((e,i,a)=>a.indexOf(e)===i).filter(e=>e.tagName==="FIGURE"||!e.closest("figure")&&!(e.tagName==="IMG"&&e.closest(".crop"))).map(e=>{const img=e.tagName==="IMG"?e:e.querySelector("img");const crop=e.classList.contains("crop")?e:e.querySelector(".crop");const r=(crop||img||e).getBoundingClientRect();let clip=null;if(crop){const i=crop.querySelector("img");const k=parseFloat(i.style.width)/1500;clip=[-parseFloat(i.style.left)/k,-parseFloat(i.style.top)/k,crop.clientWidth/k,crop.clientHeight/k]}
const c=e.querySelector("figcaption");return{src:img?img.getAttribute("src").split("/").pop():null,shown:Math.round(r.width),perUnit:r.width/(clip?clip[2]:1500),clip,head:c?.querySelector("b")?.textContent??"",badge:c?.querySelector(".badge")?.textContent??"",text:c?c.textContent:""}});
const fs=s=>[...new Set([...document.querySelectorAll(s)].map(e=>{const c=getComputedStyle(e);return c.fontFamily+" "+c.fontSize}))];
return JSON.stringify({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,h:document.documentElement.scrollHeight,scale:visualViewport.scale,iw:innerWidth,broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),over:[...document.querySelectorAll("main *")].filter(e=>!e.closest("svg")&&!e.closest(".crop,.drawn,[style*='overflow:hidden']")&&e.getBoundingClientRect().right>document.querySelector("main").getBoundingClientRect().right+1).length,fonts:{caption:fs("figcaption"),b:fs("figcaption b"),note:fs("p.note,p.lede"),h:fs("h1,h2")},loaded:[...document.fonts].filter(f=>f.status==="loaded").map(f=>f.family+" "+f.style),figs,
clipped:[...document.querySelectorAll("div")].filter(d=>d.style.overflow==="hidden"&&!d.classList.contains("crop")).map(d=>({w:d.clientWidth,h:d.clientHeight,cw:d.firstElementChild.getBoundingClientRect(),dw:d.getBoundingClientRect()}))})})()`;
const faces = async (): Promise<Record<string, string>> => {
  const { root } = await ctx.send<{ root: { nodeId: number } }>("DOM.getDocument", { depth: -1 });
  await ctx.send("CSS.enable");
  const out: Record<string, Set<string>> = {};
  for (const sel of ["h1", "h2", "p.lede", "p.note", "figcaption", "figcaption b", "figcaption .badge", "td", "th", ".drawn svg text"]) {
    const { nodeIds } = await ctx.send<{ nodeIds: number[] }>("DOM.querySelectorAll", { nodeId: root.nodeId, selector: sel });
    for (const nodeId of nodeIds.slice(0, 40)) { const { fonts } = await ctx.send<{ fonts: Array<{ familyName: string; isCustomFont: boolean }> }>("CSS.getPlatformFontsForNode", { nodeId }); for (const f of fonts) (out[sel] ??= new Set()).add(`${f.familyName}${f.isCustomFont ? "" : " (system)"}`); }
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, [...v].join(", ")]));
};
const out: Record<string, any> = {};
async function visit(page: string, width: number, height: number, dpr: number, mobile: boolean) {
  const e0 = consoleErrors.length, h0 = http4xx.length;
  await ctx.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: dpr, mobile });
  await ctx.send("Page.navigate", { url: "about:blank" });
  await ctx.send("Page.navigate", { url: `http://127.0.0.1:${PORT}/out/1616/sheets/${page}.html` });
  for (let i = 0; i < 200; i++) { await ctx.sleep(100, "pace: polling load"); if (await ctx.evaluate<boolean>(`location.pathname.endsWith("/${page}.html")&&document.readyState==="complete"`)) break; }
  await ctx.sleep(1200, "pace: settle images");
  const d = JSON.parse(await ctx.evaluate<string>(PROBE, true));
  return { ...d, http4xx: http4xx.slice(h0).filter((u) => !/favicon/.test(u)), errors: consoleErrors.slice(e0) };
}
const shot = async (path: string, params: Record<string, unknown> = {}) => { const png = await ctx.send<{ data: string }>("Page.captureScreenshot", { format: "png", ...params }); writeFileSync(path, Buffer.from(png.data, "base64")); };
for (const p of pages) {
  const html = readFileSync(`${ROOT}/out/1616/sheets/${p}.html`, "utf8");
  const w = Number(/<main style="width:(\d+)px"/.exec(html)![1]);
  const desk = await visit(p, w, 1200, 1, false);
  desk.faces = await faces();
  out[p] = { designed: w, desk };
  if (p.startsWith("ask-")) {
    const phone = await visit(p, 390, 844, 3, true);
    out[p].phone = phone;
    await shot(`${DIR}/stills/phone/${p}-first-screen.png`);
    await shot(`${DIR}/stills/phone/${p}-whole.png`, { captureBeyondViewport: true, clip: { x: 0, y: 0, width: phone.cw, height: phone.h, scale: 1 } });
  }
  console.log(p);
}
writeFileSync(`${DIR}/data/pages.json`, JSON.stringify(out, null, 1));
cleanup();
process.exit(0);
