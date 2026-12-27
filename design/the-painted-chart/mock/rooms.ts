// Issue #1611 round, CONCEPT ONLY (D6 tier 3, D7). node out/1611/mock/rooms.ts : copies this tree's own dist, adds the concept's files beside it, and lists the shots. Then: node scripts/design/shoot.ts out/1611/room-shots.json --site out/1611/room-site
// The rooms are the shipped pages, booted for real; concept.js lays the concept over them once they stand.
import { cpSync, copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { el, renderSvg } from "../../../src/render/svg.ts";
import { HAND } from "./hand-example.ts";
import { STAMPS } from "./hand.ts";
import { OUT_ROOT } from "./out-root.ts";

const here = dirname(fileURLToPath(import.meta.url));
const tree = join(here, "../../..");
const site = join(here, "../room-site");
rmSync(site, { recursive: true, force: true });
cpSync(join(tree, "dist"), site, { recursive: true });
mkdirSync(join(site, "concept"));
copyFileSync(join(OUT_ROOT, "charts/42-hand.svg"), join(site, "concept/hand.svg"));

const art = (id: string): string => renderSvg(el("svg", { viewBox: "-27 -58 54 66", width: 44, height: 54, "aria-hidden": "true" }, STAMPS[id]!.art()));
const kase = (picked: string): string => `<div class="cc-case" role="group" aria-label="the stamps">${Object.entries(STAMPS).map(([id, s]) => `<button type="button" class="cc-stamp${id === picked ? " on" : ""}" title="${s.name}">${art(id)}</button>`).join("")}</div>`;
const seal = (name: string, group: string, on = false): string => `<label class="check seal cc-seal">${name} <input type="radio" name="${group}"${on ? " checked" : ""}></label>`;
const listed = HAND.map((m) => (m.kind === "road" ? ["a road", "Rauhelunui to Grindle’s Hole"] : m.kind === "name" ? ["a name", m.text] : [STAMPS[m.stamp]!.name, m.name ?? ""])).map(([what, name]) => `<li><span>${what}</span><i>${name}</i><button type="button" aria-label="lift it off">&times;</button></li>`).join("");

const CSS = `
.cc-case{display:grid;grid-template-columns:repeat(5,1fr);gap:.35rem;margin:.3rem 0 .1rem}
.cc-stamp{display:grid;place-items:center;padding:.1rem 0;background:var(--control-cream);border:1.5px solid var(--line-tan);border-radius:4px;min-height:0}
.cc-stamp svg{display:block}
.cc-stamp.on{background:var(--parchment-bright);border-color:var(--ink-dark);box-shadow:inset 0 0 0 1px var(--ink-dark)}
.cc-group{margin:0 0 .8rem}
.cc-group .archivist-head{margin:0;display:inline-block}
.cc-gloss{font:italic .85rem var(--font-flourish);color:var(--ink-brown);margin:0 0 .25rem .5rem;display:inline-block}
.cc-row{display:flex;gap:.4rem;align-items:center;flex-wrap:wrap;margin:.22rem 0}
.cc-row>span{font-size:.85rem;letter-spacing:.05em;color:var(--ink-brown);width:3.2rem}
label.cc-seal{display:inline-flex;align-items:center;gap:.3rem;font-size:.85rem;letter-spacing:.05em;border:1.5px solid var(--ink-brown);border-radius:4px;padding:.12rem .5rem;background:var(--control-cream);color:var(--ink-brown)}
.cc-seal input{position:absolute;opacity:0;width:1px;height:1px}
.cc-seal:has(input:checked){background:var(--ink-dark);border-color:var(--ink-dark);color:var(--chart-paper)}
.cc-list{list-style:none;margin:.2rem 0 0;padding:0;font-size:.92rem;line-height:1.2}
.cc-list li{display:grid;grid-template-columns:7.6rem 1fr auto;gap:.4rem;align-items:baseline;border-bottom:1px solid var(--line-faint);padding:.14rem 0;color:var(--ink-dark)}
.cc-list i{color:var(--ink-brown)}
.cc-list button{border:0;background:none;padding:0 .2rem;font-size:1rem;line-height:1;color:var(--ink-brown);min-height:0}
.cc-keep{display:flex;justify-content:space-between;align-items:center;gap:.8rem;margin-top:.55rem}
.cc-keep i{font:italic .9rem/1.25 var(--font-flourish);color:var(--ink-brown)}
.cc-stamp-line{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:99;font:400 15px var(--font-display);letter-spacing:.08em;color:#2b1a10;background:#e9c35a;padding:3px 14px;border-radius:2px}
#broadside .cc-case{grid-template-columns:repeat(10,1fr);gap:.2rem}
#broadside .cc-stamp svg{width:28px;height:36px}
`;
const HELD = `<g><circle cx="572" cy="882" r="37" fill="none" stroke="#fff3cf" stroke-width="2.4" stroke-dasharray="5 6"/><g font-family="'IM Fell English',serif" font-style="italic" font-size="19"><rect x="640" y="868" width="258" height="34" rx="3" fill="#f4ecd8" stroke="#4a3826" stroke-width="1.4"/><text x="654" y="891" fill="#4a3826">rename · turn · larger · lift it off</text></g></g>`;
const FLAG = `const flag=document.createElement("p");flag.className="cc-stamp-line";flag.textContent="CONCEPT, not a ruled design";document.body.append(flag);`;
const BASE = `const style=document.createElement("style");style.textContent=${JSON.stringify(CSS)};document.head.append(style);${FLAG}const chart=await (await fetch("/concept/hand.svg")).text();const lay=(host)=>{host.innerHTML=chart;const s=host.querySelector("svg");s.setAttribute("width","100%");s.setAttribute("height","100%");return s;};`;
const ROOM = `(async()=>{${BASE}
document.title="The Limner's Room";
const s=lay(document.querySelector("#wr-chart"));s.insertAdjacentHTML("beforeend",${JSON.stringify(HELD)});
const here=document.querySelector('nav.rooms [aria-current="page"]');here.textContent="Limner’s Room";
const wr=document.createElement("a");wr.href="/writing-room/";wr.textContent="Writing Room";const sep=here.nextElementSibling.cloneNode(true);here.before(wr,sep);
document.querySelector(".trail .here").textContent="The Limner’s Room";
document.querySelector(".room-name").textContent="The Limner’s Room";
document.querySelector(".room-tagline").textContent="every chart will take a second hand, lend it yours";
document.querySelector(".folio-room .gloss").textContent="the world beneath is never altered";
const slip=document.querySelector("#founding");slip.querySelector(".card-verb").textContent="Dress one";slip.querySelector(".card-title").textContent="The Paintbox";slip.querySelector(".card-where").textContent="the colours, the case, and what you set down";
document.querySelector(".slip-tab").textContent="The Paintbox";
slip.querySelector(".slip-body").innerHTML=${JSON.stringify(`<div class="cc-group"><p class="archivist-head">The Colours</p><p class="cc-gloss">these dress the same world</p><div class="cc-row"><span>sea</span>${seal("bright", "sea", true)}${seal("deep", "sea")}${seal("limned", "sea")}</div><div class="cc-row"><span>season</span>${seal("summer", "ssn", true)}${seal("autumn", "ssn")}${seal("winter", "ssn")}</div></div><div class="cc-group"><p class="archivist-head">The Case</p><p class="cc-gloss">take one up, then press the chart</p>${kase("lair")}<div class="cc-row"><span>or pen</span>${seal("a name", "pen")}${seal("a road", "pen")}${seal("a note", "pen")}</div></div><div class="cc-group" style="margin-bottom:0"><p class="archivist-head">Set down so far</p><ul class="cc-list">${listed}</ul><div class="cc-keep"><i>The marks ride in this sheet’s link.</i><button class="primary" type="button">Copy it</button></div></div>`)};
slip.querySelector(".slip-foot").innerHTML='<p class="note">Lift every mark and the sheet is Chart № 42 again, as its number alone draws it.</p>';
document.querySelector("#folio-title").textContent="The Isle of Rahai";document.querySelector("#folio-sub").textContent="with eight marks by a later hand";document.querySelector("#folio-coords").textContent="Chart № 42 · an island, temperate";
document.querySelector("#wr-plate-verb").textContent="Lift, and see";document.querySelector("#wr-plate .room").textContent="The Bare World";
document.querySelector("#wr-explorer .verb").textContent="Take to";document.querySelector("#wr-explorer .room").textContent="The Print Room";
window.dispatchEvent(new Event("resize"));})()`;
const PANEL = `<p class="panel-head archivist-head">The Second Hand</p><p class="panel-gloss">these you set down yourself</p><div class="ledger" style="display:block">${kase("lair")}<div class="cc-row">${seal("a name", "pen")}${seal("a road", "pen")}${seal("a note", "pen")}<i style="margin-left:auto;font-size:.85rem;color:var(--ink-brown)">eight marks set down</i></div></div>`;
const row = (label: string, value: string): string => `<span class="l-label"><label>${label}</label></span><span class="l-ctl"><select><option>${value}</option></select></span>`;
const EXPLORER = (scroll: boolean): string => `(async()=>{${BASE}
const s=lay(document.querySelector("#map"));s.insertAdjacentHTML("beforeend",${JSON.stringify(HELD)});
const st=document.querySelector("#style");st.add(new Option("painted","painted",true,true));
const led=document.querySelector("[aria-labelledby=grp-hand] .ledger");
document.querySelector("#theme").closest(".l-ctl").insertAdjacentHTML("afterend",${JSON.stringify(row("sea", "the bright sea") + row("season", "high summer"))});
const p=document.createElement("div");p.className="panel";p.innerHTML=${JSON.stringify(PANEL)};document.querySelector("[aria-labelledby=grp-hand]").after(p);
document.querySelector("#legend").checked=false;document.querySelector("#arms").checked=true;document.querySelector("#beasts").checked=true;
window.dispatchEvent(new Event("resize"));await new Promise(r=>setTimeout(r,500));
const b=document.querySelector("#broadside .slip-body");if(${scroll})b.scrollTop=b.scrollHeight;})()`;
const OVER = `(()=>{const L=[...document.querySelectorAll("nav.rooms a, nav.rooms span")].pop().getBoundingClientRect().right,S=document.querySelector("aside.slip").getBoundingClientRect().left;const b=document.querySelector("aside.slip .slip-body");return "content "+b.scrollHeight+" in a window of "+b.clientHeight+", strip ends "+Math.round(L)+", slip starts "+Math.round(S)+", page width "+document.documentElement.scrollWidth})()`;
const shot = (url: string, script: string | undefined, out: string, width = 1440, height = 900): object => ({ url, width, height, mobile: false, waitMs: 4500, ...(script ? { script, scriptWaitMs: 2500 } : {}), probe: OVER, out: join(OUT_ROOT, "stills", `${out}.png`) });
writeFileSync(join(here, "../room-shots.json"), JSON.stringify([
  shot("/writing-room/", ROOM, "concept-room"),
  shot("/explorer/#seed=42", undefined, "today-explorer"),
  shot("/explorer/#seed=42", EXPLORER(false), "concept-explorer"),
  shot("/writing-room/", ROOM, "concept-room-1024", 1024, 768),
  shot("/writing-room/", undefined, "today-writing-room-1024", 1024, 768),
  shot("/explorer/#seed=42", undefined, "today-explorer-1024", 1024, 768),
  shot("/explorer/#seed=42", EXPLORER(true), "concept-explorer-1024", 1024, 768),
], null, 1));
