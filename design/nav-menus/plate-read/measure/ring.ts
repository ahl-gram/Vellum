import {boot,ROOMS,OUT,decodeRows} from "./lib.ts";
import {writeFileSync,mkdirSync} from "node:fs";
mkdirSync(OUT+"/stills/focus",{recursive:true});mkdirSync(OUT+"/stills/marks",{recursive:true});
const b=await boot();const res:any={rings:[],targets:{},marks:{}};
const lum=(c:any)=>{const f=(v:number)=>(v/255<=0.04045?v/255/12.92:((v/255+0.055)/1.055)**2.4);return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2])};
const cr=(a:number,c:number)=>(Math.max(a,c)+.05)/(Math.min(a,c)+.05);
const NAME=(l:string)=>`[...document.querySelectorAll("header.chrome nav.rooms > a, header.chrome nav.rooms > details > summary, header.chrome nav.rooms > span:not(.sep)")].find(e=>((e.querySelector(".menu-name")||e).textContent.trim())===${JSON.stringify(l)})`;
const style=async(css:string)=>{await b.evaluate(`(()=>{document.querySelector("#x")?.remove();const s=document.createElement("style");s.id="x";s.textContent=${JSON.stringify("*{transition:none!important;animation:none!important}"+css)};document.head.append(s)})()`);await b.sleep(150,"x")};
const unstyle=()=>b.evaluate(`document.querySelector("#x")?.remove()`);
const grab=async()=>decodeRows(await b.png(""));
const tabTo=async(expr:string)=>{for(let i=0;i<70;i++){await b.key("Tab","Tab",9);if(await b.evaluate(`document.activeElement===${expr}`))return true}return false};
const ringRead=async(tag:string)=>{await b.sleep(400,"x");
 const m:any=await b.evaluate(`(()=>{const e=document.activeElement,c=getComputedStyle(e),r=e.getBoundingClientRect();const g=document.createRange();g.selectNodeContents(e.querySelector(".menu-name")||e);const t=g.getBoundingClientRect();return {vis:e.matches(":focus-visible"),n:e.textContent.replace(/\\s+/g," ").trim().slice(0,22),oc:c.outlineColor,ow:parseFloat(c.outlineWidth),oo:parseFloat(c.outlineOffset),os:c.outlineStyle,sh:c.boxShadow,color:c.color,bg:c.backgroundColor,l:r.left,t:r.top,r:r.right,b:r.bottom,tl:t.left,tt:t.top,tr:t.right,tb:t.bottom}})()`);
 const crop={x:Math.max(0,m.l-14),y:Math.max(0,m.t-14),width:m.r-m.l+28,height:m.b-m.t+28};
 writeFileSync(OUT+`/stills/focus/${tag}.png`,await b.png("",crop));
 await style("");const A=await grab();
 await style(":focus-visible{outline-color:transparent!important}");const B=await grab();await unstyle();
 // ring pixels: what the outline alone changes
 const ex=m.oo+m.ow;const x0=Math.floor(m.l-ex-1),x1=Math.ceil(m.r+ex+1),y0=Math.floor(m.t-ex-1),y1=Math.ceil(m.b+ex+1);
 const side={top:0,bottom:0,left:0,right:0};const rs:number[]=[];
 for(let y=Math.max(0,y0);y<y1;y++)for(let x=Math.max(0,x0);x<x1;x++){const a=A[y]![x]!,c=B[y]![x]!;if(Math.abs(a[0]-c[0])+Math.abs(a[1]-c[1])+Math.abs(a[2]-c[2])<12)continue;rs.push(cr(lum(a),lum(c)));if(y<m.t)side.top++;else if(y>=m.b)side.bottom++;else if(x<m.l+1)side.left++;else if(x>=m.r-1)side.right++;}
 rs.sort((p,q)=>p-q);
 res.rings.push({tag,n:m.n,vis:m.vis,outline:`${m.os} ${m.ow}px offset ${m.oo} ${m.oc}`,shadow:m.sh,color:m.color,bg:m.bg,box:[m.l,m.t,m.r,m.b].map(Math.round),textBoxBeyondElement:[+(m.t-m.tt).toFixed(1),+(m.tb-m.b).toFixed(1)],ringPx:rs.length,side,ringVsUnder:rs.length?{p10:+rs[Math.floor(rs.length*.1)]!.toFixed(2),median:+rs[Math.floor(rs.length*.5)]!.toFixed(2)}:null});
 console.log(JSON.stringify(res.rings.at(-1)));};
try{
await b.size(1024,768);
for(const [sc,p] of [["print",ROOMS.print!],["home",ROOMS.home!],["explorer","/explorer/#seed=42"]]){
 await b.go("ruled",p!,p==="/"?6500:2600);
 for(const nm of ["Today","Explorer","Rooms","Atelier","Help"]){if(!await tabTo(NAME(nm)!))console.log("no tab",nm);await ringRead(`${sc}-name-${nm}`);
  if(nm!=="Today"){await b.key("Enter","Enter",13,"\r");await ringRead(`${sc}-open-name-${nm}`);await b.key("Tab","Tab",9);await ringRead(`${sc}-first-row-${nm}`);await b.key("Tab","Tab",9,undefined,8);await b.key("Escape","Escape",27);}}
}
// today's site, the same ring on a name and the map press
await b.go("today",ROOMS.print!);
for(const [t,e] of [["today-name",`[...document.querySelectorAll("header.chrome nav.rooms > a")].find(a=>a.textContent.trim()==="Explorer")`],["today-map-press",`document.querySelector(".atelier-press")`]]){await tabTo(e!);await ringRead(t!);}
// the lit name and the arrow
for(const [rm,p] of Object.entries(ROOMS))for(const w of [1024,1280]){await b.size(w,w===1024?768:800);await b.go("ruled",p,p==="/"?(w===1024?6500:2600):2400);
 const m:any=await b.evaluate(`(()=>{const nav=document.querySelector("header.chrome nav.rooms");const lit=nav.querySelector(".menu.holds > summary .menu-name")||nav.querySelector("span[aria-current]");const trail=document.querySelector("header.chrome .where");const s=nav.querySelector("summary");const a=getComputedStyle(s,"::after");return {lit:lit&&lit.textContent.trim(),litColor:lit&&getComputedStyle(lit).color,deco:lit&&getComputedStyle(lit).textDecorationLine+" "+getComputedStyle(lit).textDecorationThickness+" "+getComputedStyle(lit).textUnderlineOffset,arrow:[a.width,a.height,a.borderRightWidth],font:getComputedStyle(s).fontSize,current:[...document.querySelectorAll('[aria-current="page"]')].map(e=>(e.closest("nav.trail")?"trail ":"names ")+e.textContent.trim().slice(0,24)),navBottom:nav.getBoundingClientRect().bottom,trailTop:trail?trail.getBoundingClientRect().top:null}})()`);
 res.marks[`${rm}-${w}`]=m;
 await b.png(`stills/marks/head-${rm}-${w}.png`,{x:0,y:0,width:380,height:150});
}
// underline clearance, arrow pixels, targets
await b.size(1024,768);await b.go("ruled",ROOMS.print!);await b.mouse("mouseMoved",1000,700);
await style("");const A=await grab();await style("header.chrome .menu-press::after{border-color:transparent!important}");const B=await grab();
await style("header.chrome *{text-decoration-color:transparent!important}");const C=await grab();await unstyle();
const diff=(X:any,Y:any,x0:number,x1:number,y0:number,y1:number)=>{const px:any[]=[];for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const a=X[y][x],c=Y[y][x];if(Math.abs(a[0]-c[0])+Math.abs(a[1]-c[1])+Math.abs(a[2]-c[2])>12)px.push([x,y,cr(lum(a),lum(c))])}return px};
const boxes:any=await b.evaluate(`[...document.querySelectorAll("header.chrome summary")].map(s=>{const r=s.getBoundingClientRect();return {n:(s.querySelector(".menu-name")||s).textContent.trim()||s.textContent.trim(),l:r.left,t:r.top,r:r.right,b:r.bottom}})`);
res.arrow=boxes.map((k:any)=>{const px=diff(A,B,Math.floor(k.r)-12,Math.ceil(k.r)+2,Math.floor(k.t)-2,Math.ceil(k.b)+3);const xs=px.map(p=>p[0]),ys=px.map(p=>p[1]);return {n:k.n,px:px.length,w:px.length?Math.max(...xs)-Math.min(...xs)+1:0,h:px.length?Math.max(...ys)-Math.min(...ys)+1:0,best:+Math.max(...px.map(p=>p[2])).toFixed(2),over3:px.filter(p=>p[2]>=3).length,over45:px.filter(p=>p[2]>=4.5).length}});
const ul=diff(A.length?await (async()=>B)():A,C,0,380,40,130);
const ys=ul.map(p=>p[1]);res.underline={px:ul.length,y:[Math.min(...ys),Math.max(...ys)],x:[Math.min(...ul.map(p=>p[0])),Math.max(...ul.map(p=>p[0]))],best:Math.max(...ul.map(p=>p[2]))};
res.litVsUnlit=+cr(lum([255,247,228]),lum([239,230,207])).toFixed(3);
// glyph ink of the trail line under the names
await style("header.chrome .where, header.chrome .where *{color:transparent!important;text-decoration-color:transparent!important}");const D=await grab();await unstyle();
const tr=diff(B,D,0,380,60,140);res.trailInkTop=Math.min(...tr.map(p=>p[1]));
console.log("arrow",JSON.stringify(res.arrow),"underline",JSON.stringify(res.underline),"trailInkTop",res.trailInkTop,"litVsUnlit",res.litVsUnlit);
// targets: what a pointer hits going down and across
for(const [arm,p] of [["ruled",ROOMS.print!],["today",ROOMS.print!],["ruled",ROOMS.faq!]]){await b.go(arm!,p!);
 res.targets[arm+p]=await b.evaluate(`(()=>{const els=[...document.querySelectorAll("header.chrome nav.rooms > a, header.chrome nav.rooms > span:not(.sep), header.chrome summary, header.chrome .where a")].filter(e=>e.checkVisibility()&&e.getBoundingClientRect().width>0&&!e.closest("details:not([open]) > :not(summary)"));return els.map(e=>{const r=e.getBoundingClientRect(),cx=(r.left+r.right)/2,cy=(r.top+r.bottom)/2;const hit=(x,y)=>{const h=document.elementFromPoint(x,y);return h&&(h===e||e.contains(h))};const run=(dx,dy)=>{let i=0;while(i<60&&hit(cx+dx*(i+1),cy+dy*(i+1)))i++;return i};const u=run(0,-1),d=run(0,1),lf=run(-1,0),rt=run(1,0);return {n:e.textContent.replace(/\\s+/g," ").trim().slice(0,18),boxH:Math.round(r.height*10)/10,boxT:Math.round(r.top*10)/10,hitH:u+d+1,hitW:lf+rt+1,top:Math.round(cy-u),bottom:Math.round(cy+d)}})})()`);
 console.log(arm,p,JSON.stringify(res.targets[arm+p!]));}
const ms=Object.entries(res.marks).map(([k,v]:any)=>`${k} lit=${v.lit} ${v.litColor} ${v.deco} arrow=${v.arrow} font=${v.font} current=${v.current.join(";")} navBottom ${v.navBottom} trailTop ${v.trailTop}`);console.log(ms.join("\n"));
b.flush();console.log(JSON.stringify(b.errs));
}finally{writeFileSync(OUT+"/measure/ring-marks-targets.json",JSON.stringify(res,null,1));b.cleanup();}
