import {boot,ROOMS,OUT,decodeRows} from "./lib.ts";
import {writeFileSync,mkdirSync} from "node:fs";
mkdirSync(OUT+"/stills/ink",{recursive:true});
const b=await boot();const res:any[]=[];
const lum=(c:number[])=>{const f=(v:number)=>(v/255<=0.04045?v/255/12.92:((v/255+0.055)/1.055)**2.4);return 0.2126*f(c[0]!)+0.7152*f(c[1]!)+0.0722*f(c[2]!)};
const cr=(a:number,c:number)=>(Math.max(a,c)+.05)/(Math.min(a,c)+.05);
const INKS=`(()=>{const head=document.querySelector("header.chrome");const vis=e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&e.getBoundingClientRect().width>0;
return [...head.querySelectorAll("nav.rooms > a, nav.rooms > span:not(.sep), .menu-name, .menu-room, .rooms summary:not(:has(.menu-name)), .menu-here, .menu-you, .menu-sheet a")].filter(vis).filter(e=>!e.closest("details:not([open]) > :not(summary)")).map(e=>{const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect();return {n:e.textContent.replace(/\\s+/g," ").trim().slice(0,24),c:getComputedStyle(e).color,l:r.left,t:r.top,r:r.right,b:r.bottom,open:!!e.closest("details[open] > summary"),row:!!e.closest(".menu-sheet"),hover:e.matches(":hover")||!!e.closest(":hover"),focus:e.matches(":focus-visible")||!!e.closest(":focus-visible")}})})()`;
const CLEAR=`(()=>{const s=document.createElement("style");s.id="clr";s.textContent="*{transition:none!important} header.chrome, header.chrome *{color:transparent!important;text-decoration-color:transparent!important;text-shadow:none!important} header.chrome summary::after{border-color:transparent!important}";document.head.append(s)})()`;
const settle=async()=>{await b.sleep(350,"x");await b.evaluate(`Promise.all(document.getAnimations().filter(a=>a.effect?.getComputedTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{}))).then(()=>1)`);};
let n=0;
const read=async(scene:string,state:string)=>{await settle();const inks:any=await b.evaluate(INKS);const id=n++;await b.png(`stills/ink/${id}.png`);await b.evaluate(CLEAR);await b.sleep(120,"x");const g=decodeRows(await b.png(`stills/ink/${id}-ground.png`));await b.evaluate(`document.querySelector("#clr").remove()`);
 for(const k of inks){const col=k.c.match(/[\d.]+/g)!.slice(0,3).map(Number);const L=lum(col);let worst=99;for(let y=Math.floor(k.t);y<Math.ceil(k.b);y++)for(let x=Math.floor(k.l);x<Math.ceil(k.r);x++){const p=g[y]?.[x];if(p)worst=Math.min(worst,cr(L,lum(p as any)))}res.push({id,scene,state,n:k.n,c:k.c,worst:Math.round(worst*100)/100,open:k.open,row:k.row,hover:k.hover,focus:k.focus})}};
const center=(sel:string)=>b.evaluate(`(()=>{const e=${sel};const r=e.getBoundingClientRect();return {x:(r.left+r.right)/2,y:(r.top+r.bottom)/2}})()`) as Promise<any>;
const NAME=(l:string)=>`[...document.querySelectorAll("header.chrome nav.rooms > a, header.chrome nav.rooms > details > summary, header.chrome nav.rooms > span:not(.sep)")].find(e=>((e.querySelector(".menu-name")||e).textContent.trim())===${JSON.stringify(l)})`;
const ROW=(i:number)=>`document.querySelectorAll("header.chrome details[open] .menu-sheet a")[${i}]`;
const scenes:[string,number,number,string,boolean][]=[["home",1024,768,ROOMS.home!,false],["home",1280,800,ROOMS.home!,false],["explorer",1024,768,ROOMS.explorer!,false],["explorer-zoomed",1024,768,"/explorer/#seed=42&cx=0.5000&cy=0.5000&k=1.9600",true],["explorer-zoomed",1280,800,"/explorer/#seed=42&cx=0.5000&cy=0.5000&k=1.9600",true],["print",1024,768,ROOMS.print!,false],["ribbon",1024,768,ROOMS.ribbon!,false],["faq",1024,768,ROOMS.faq!,false],["today",1024,768,ROOMS.today!,false]];
try{
for(const [sc,w,h,p,zoom] of scenes){await b.size(w,h);
 const load=async()=>{await b.go("ruled",p,p==="/"?6500:2600);if(zoom){await b.mouse("mouseMoved",60,14);await b.sleep(1200,"head")}else await b.mouse("mouseMoved",w-5,h-5);};
 const S=`${sc}-${w}`;
 await load();await read(S,"rest shut");
 for(const nm of ["Today","Explorer","Rooms","Atelier","Help"]){const c=await center(NAME(nm));await b.mouse("mouseMoved",c.x,c.y);await read(S,"hover "+nm);}
 for(const nm of ["Explorer","Rooms","Help","Atelier"]){await load();await b.press(nm);await b.mouse("mouseMoved",w-5,h-5);await read(S,"open "+nm);
  if(nm!=="Atelier"){const cnt:any=await b.evaluate(`document.querySelectorAll("header.chrome details[open] .menu-sheet a").length`);for(let i=0;i<cnt;i++){const c=await center(ROW(i));await b.mouse("mouseMoved",c.x,c.y);await read(S,`hover row ${i} ${nm}`)}}
  const c=await center(NAME(nm));await b.mouse("mouseMoved",c.x,c.y);await read(S,"hover open "+nm);}
}
// keyboard: every name, open name, every row, by real Tab and Enter
await b.size(1024,768);
for(const [sc,p] of [["print",ROOMS.print!],["home",ROOMS.home!]]){
 await b.go("ruled",p,p==="/"?6500:2600);
 const tabTo=async(l:string)=>{for(let i=0;i<60;i++){await b.key("Tab","Tab",9);if(await b.evaluate(`document.activeElement===${NAME(l)}`))return true}return false};
 for(const nm of ["Today","Explorer","Rooms","Atelier","Help"]){console.log("tab",sc,nm,await tabTo(nm));await read(sc+"-kbd","focus "+nm);
  if(nm!=="Today"){await b.key("Enter","Enter",13,"\r");await read(sc+"-kbd","open-focus "+nm);
   if(nm!=="Atelier"){const cnt:any=await b.evaluate(`document.querySelectorAll("header.chrome details[open] .menu-sheet a").length`);for(let i=0;i<cnt;i++){await b.key("Tab","Tab",9);await read(sc+"-kbd",`focus row ${i} ${nm}`)}for(let i=0;i<cnt;i++)await b.key("Tab","Tab",9,undefined,8);}
   await b.key("Escape","Escape",27);}
 }
}
b.flush();console.log(JSON.stringify(b.errs));
}finally{writeFileSync(OUT+"/measure/ink.json",JSON.stringify(res,null,1));b.cleanup();}
const worstBy=(f:(r:any)=>string)=>{const m=new Map<string,any>();for(const r of res){const k=f(r);if(!m.has(k)||r.worst<m.get(k).worst)m.set(k,r)}return [...m.entries()]};
console.log("samples",res.length);
const cat=(r:any)=>(r.state.startsWith("rest")?"rest":r.state.startsWith("hover")?(r.hover?"hovered ink":"others during hover"):r.state.startsWith("open-focus")?(r.open?"open name focused":"others"):r.state.startsWith("focus")?(r.focus?"focused ink":"others"):(r.open?"open name":r.row?"row":"others while open"));
for(const [k,r] of worstBy(cat))console.log(k.padEnd(22),r.worst,r.n,r.c,r.scene,r.state);
console.log("by scene");for(const [k,r] of worstBy(r=>r.scene))console.log(k.padEnd(22),r.worst,r.n,r.state);
console.log("below 4.5",res.filter(r=>r.worst<4.5).map(r=>`${r.scene}|${r.state}|${r.n}|${r.worst}`).join("\n")||"none");
