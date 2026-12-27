import { readFileSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum";
const OUT = ROOT + "/out/1611-plates";
const src = JSON.parse(readFileSync(ROOT + "/out/1611/room-shots.json", "utf8"));
const concept = (url: string) => src.find((s: any) => s.url.startsWith(url) && s.script).script as string;
const PROBE = `(()=>{const d=document.documentElement;const R=e=>{const r=e.getBoundingClientRect();return[+r.left.toFixed(1),+r.top.toFixed(1),+r.right.toFixed(1),+r.bottom.toFixed(1)]};
const hit=(a,b)=>Math.min(a[2],b[2])-Math.max(a[0],b[0])>0.5&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>0.5;
const slip=document.querySelector("aside.slip"),body=slip&&slip.querySelector(".slip-body"),nav=document.querySelector("nav.rooms");
const vis=e=>{for(let n=e;n&&n.nodeType===1;n=n.parentElement){const s=getComputedStyle(n);if(s.display==="none"||s.visibility==="hidden"||+s.opacity===0)return false}return true};
const navItems=nav?[...nav.querySelectorAll("a,span")].filter(vis).filter(e=>e.textContent.trim().length>1).map(e=>({t:e.textContent.trim(),r:R(e)})):[];
const slipR=slip?R(slip):null;
const texts=[],clipped=[],covered=[],struck=[];
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;const e=n.parentElement;if(!vis(e)||e.closest("option,script,style,select,noscript"))continue;
 const rg=document.createRange();rg.selectNodeContents(n);const rects=[...rg.getClientRects()].filter(r=>r.width>1&&r.height>1);if(!rects.length)continue;
 const inSvg=!!e.closest("svg");const cs=getComputedStyle(e);let fs=parseFloat(cs.fontSize);if(inSvg){const m=e.getScreenCTM&&e.getScreenCTM();if(m)fs*=Math.hypot(m.a,m.b)}
 if(rects[0].right<0||rects[0].left>innerWidth*1.5)continue;
 texts.push({t:t.slice(0,40),fs:+fs.toFixed(2),svg:inSvg});
 if(/line-through/.test(cs.textDecorationLine))struck.push(t.slice(0,40));
 if(inSvg)continue;
 for(const r of rects){const q=[r.left,r.top,r.right,r.bottom];
  for(let a=e;a&&a!==document.body;a=a.parentElement){const s=getComputedStyle(a);const ox=s.overflowX!=="visible",oy=s.overflowY!=="visible";if(!ox&&!oy)continue;const b=a.getBoundingClientRect();
   const cx=ox&&(q[0]<b.left-1||q[2]>b.right+1),cy=oy&&(q[1]<b.top-1||q[3]>b.bottom+1);
   if(cx||cy){clipped.push({t:t.slice(0,40),by:a.className||a.tagName,axis:(cx?"x":"")+(cy?"y":""),scrolls:/(auto|scroll)/.test(cx?s.overflowX:s.overflowY),r:q.map(Math.round),box:[b.left,b.top,b.right,b.bottom].map(Math.round)});break}}
  if(r.right>d.clientWidth+1||r.bottom>d.scrollHeight+1)clipped.push({t:t.slice(0,40),by:"window",r:q.map(Math.round)});
  const mx=(r.left+r.right)/2,my=(r.top+r.bottom)/2;if(mx>=0&&my>=0&&mx<innerWidth&&my<innerHeight){const top=document.elementFromPoint(mx,my);if(top&&top!==e&&!e.contains(top)&&!top.contains(e))covered.push({t:t.slice(0,40),by:(top.tagName+"."+(top.getAttribute("class")||""))+" "+(top.textContent||"").trim().slice(0,30),r:q.map(Math.round)})}
 }}
let scroll=null;if(body){const b=body;b.scrollTop=0;const before=b.scrollTop;b.scrollTop=1e5;const max=b.scrollTop;b.scrollTop=0;scroll={scrollHeight:b.scrollHeight,clientHeight:b.clientHeight,scrollWidth:b.scrollWidth,clientWidth:b.clientWidth,overflowY:getComputedStyle(b).overflowY,maxScrollTop:max,before}}
const map=document.querySelector("#map svg, #wr-chart svg, #map img, #wr-chart img");
const foot=slip&&slip.querySelector(".slip-foot");
const below=body?[...body.querySelectorAll("button,label,.archivist-head,.panel-head,li,select,.cc-keep")].filter(vis).filter(e=>e.getBoundingClientRect().bottom>body.getBoundingClientRect().bottom+0.5).map(e=>(e.textContent||e.id).trim().replace(/\\s+/g," ").slice(0,30)):[];
return JSON.stringify({sw:d.scrollWidth,cw:d.clientWidth,sh:d.scrollHeight,ch:d.clientHeight,slip:slipR,nav:nav?R(nav):null,navItems,navRows:[...new Set(navItems.map(i=>Math.round(i.r[1]/6)))].length,
 navHits:slipR?navItems.filter(i=>hit(i.r,slipR)).map(i=>i.t):[],scroll,foot:foot?R(foot):null,below,map:map?R(map):null,mapVB:map&&map.getAttribute("viewBox"),
 concept:{flag:!!document.querySelector(".cc-stamp-line"),paint:!!document.querySelector("#map #layer-paint, #wr-chart #layer-paint"),kase:document.querySelectorAll(".cc-stamp").length},
 minHtml:texts.filter(t=>!t.svg).sort((a,b)=>a.fs-b.fs).slice(0,6),minSvg:texts.filter(t=>t.svg).sort((a,b)=>a.fs-b.fs).slice(0,4),n:texts.length,clipped,covered,struck})})()`;
const list: Array<[string, string, string | undefined]> = [
  ["concept-room", "/writing-room/", concept("/writing-room/")],
  ["concept-explorer", "/explorer/#seed=42", concept("/explorer/")],
  ["today-explorer", "/explorer/#seed=42", undefined],
  ["today-writing-room", "/writing-room/", undefined],
];
const shots = [[1440, 900], [1024, 768]].flatMap(([w, h]) => list.map(([name, url, script]) => ({ url, width: w!, height: h!, mobile: false, waitMs: 4500, ...(script ? { script, scriptWaitMs: 3000 } : {}), probe: PROBE, out: `${OUT}/stills/room-${name}-${w}.png` })));
const res = await shootAll(shots, { site: ROOT + "/.claude/worktrees/design-1611/out/1611/room-site" });
writeFileSync(OUT + "/data/rooms.json", JSON.stringify(res.map((r, i) => ({ name: shots[i]!.out.split("/").pop(), http4xx: r.http4xx, consoleErrors: r.consoleErrors, p: JSON.parse(r.probe!) })), null, 1));
for (const [i, r] of res.entries()) { const p = JSON.parse(r.probe!); console.log("\n=== " + shots[i]!.out.split("/").pop(), "4xx", r.http4xx, "err", r.consoleErrors); for (const k of Object.keys(p)) if (k !== "navItems") console.log(k, JSON.stringify(p[k]).slice(0, 900)); console.log("navEnd", Math.max(...p.navItems.map((x: any) => x.r[2]), 0)); }
