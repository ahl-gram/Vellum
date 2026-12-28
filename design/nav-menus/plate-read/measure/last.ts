import {boot,ROOMS,OUT,decodeRows} from "./lib.ts";
import {OPEN} from "./probes.ts";
const b=await boot();
const lum=(c:any)=>{const f=(v:number)=>(v/255<=0.04045?v/255/12.92:((v/255+0.055)/1.055)**2.4);return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2])};
const cr=(a:number,c:number)=>(Math.max(a,c)+.05)/(Math.min(a,c)+.05);
try{
await b.size(640,768);
for(const m of ["Explorer","Rooms","Atelier","Help"])for(const r of ["print","ribbon","faq"]){await b.go("ruled",ROOMS[r]!);await b.press(m);const o:any=await b.evaluate(OPEN);console.log("640",r,m,"box",o.box,"vw",o.vw,"over",o.over,"dead",o.dead.length,"painted",o.bad)}
await b.size(1024,768);
await b.send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
for(const open of [false,true]){await b.go("ruled","/",3000);if(open)await b.press("Rooms");await b.mouse("mouseMoved",900,400);await b.sleep(500,"x");
 const k:any=await b.evaluate(`[...document.querySelectorAll("header.chrome .menu-name, header.chrome summary:not(:has(.menu-name)), header.chrome nav.rooms > a")].map(e=>{const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect();return {n:e.textContent.trim().slice(0,10),c:getComputedStyle(e).color,l:r.left,t:r.top,r:r.right,b:r.bottom}})`);
 await b.evaluate(`(()=>{const s=document.createElement("style");s.textContent="*{transition:none!important} header.chrome, header.chrome *{color:transparent!important;text-decoration-color:transparent!important} header.chrome summary::after{border-color:transparent!important}";document.head.append(s)})()`);await b.sleep(200,"x");
 const g=decodeRows(await b.png(""));
 console.log("reduced motion home, Rooms open",open,k.map((q:any)=>{let w=99;const c=q.c.match(/[\d.]+/g).slice(0,3).map(Number);for(let y=Math.floor(q.t);y<Math.ceil(q.b);y++)for(let x=Math.floor(q.l);x<Math.ceil(q.r);x++)w=Math.min(w,cr(lum(c),lum(g[y]![x]!)));return q.n+" "+w.toFixed(2)}).join(", "));}
await b.send("Emulation.setEmulatedMedia",{features:[]});
for(const arm of ["ruled","today"]){await b.go(arm,ROOMS.explorer!);await b.mouse("mouseMoved",480,640);const t=()=>b.evaluate(`document.querySelector("#map").style.transform||"home"`);const a=await t();await b.wheel(480,640,-240);await b.sleep(900,"z");console.log(arm,"wheel at 480,640 menus shut",a,"->",await t(),await b.evaluate(`(()=>{const e=document.elementFromPoint(480,640);return e.tagName+"#"+e.id+"."+e.getAttribute("class")})()`))}
b.flush();console.log(JSON.stringify(b.errs));
}finally{b.cleanup();}
