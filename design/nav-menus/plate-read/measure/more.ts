import {boot,ROOMS,OUT,decodeRows} from "./lib.ts";
import {writeFileSync,readFileSync} from "node:fs";
const b=await boot();
const style=async(css:string)=>{await b.evaluate(`(()=>{document.querySelector("#x")?.remove();const s=document.createElement("style");s.id="x";s.textContent=${JSON.stringify("*{transition:none!important;animation:none!important}"+css)};document.head.append(s)})()`);await b.sleep(150,"x")};
const lum=(c:any)=>{const f=(v:number)=>(v/255<=0.04045?v/255/12.92:((v/255+0.055)/1.055)**2.4);return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2])};
const cr=(a:number,c:number)=>(Math.max(a,c)+.05)/(Math.min(a,c)+.05);
const grab=async()=>decodeRows(await b.png(""));
const diff=(X:any,Y:any)=>{const px:any[]=[];for(let y=40;y<150;y++)for(let x=0;x<380;x++){const a=X[y][x],c=Y[y][x];if(Math.abs(a[0]-c[0])+Math.abs(a[1]-c[1])+Math.abs(a[2]-c[2])>12)px.push([x,y])}return px};
const rng=(p:any[])=>({n:p.length,y:[Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[1]))],x:[Math.min(...p.map(q=>q[0])),Math.max(...p.map(q=>q[0]))]});
try{
await b.size(1024,768);await b.go("ruled",ROOMS.print!);await b.mouse("mouseMoved",1000,700);
await style("");const A=await grab();
await style("header.chrome nav.rooms *{text-decoration-color:transparent!important}");const U=await grab();
await style("header.chrome nav.trail, header.chrome nav.trail *{color:transparent!important;text-decoration-color:transparent!important}");const T=await grab();
await style("header.chrome nav.rooms *{color:transparent!important;text-decoration-color:transparent!important} header.chrome summary::after{border-color:transparent!important}");const N=await grab();
console.log("underline",rng(diff(A,U)),"trail ink",rng(diff(A,T)),"name ink",rng(diff(A,N)));
await style("");
// open press under keyboard: ink on its own ground, box taken inward
for(const l of ["Rooms","Help"]){await b.go("ruled",ROOMS.print!);for(let i=0;i<60;i++){await b.key("Tab","Tab",9);if(await b.evaluate(`document.activeElement.matches("summary")&&document.activeElement.textContent.trim().startsWith(${JSON.stringify(l)})`))break}
 await b.key("Enter","Enter",13,"\r");await b.sleep(400,"x");
 const m:any=await b.evaluate(`(()=>{const s=document.activeElement;const r=(s.querySelector(".menu-name")||s).getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom}})()`);
 await style("header.chrome summary, header.chrome summary *{color:transparent!important;text-decoration-color:transparent!important} header.chrome summary::after{border-color:transparent!important}");const G=await grab();await style("");
 let w=99;for(let y=Math.ceil(m.t);y<Math.floor(m.b);y++)for(let x=Math.ceil(m.l);x<Math.floor(m.r);x++)w=Math.min(w,cr(lum([74,56,38]),lum(G[y]![x]!)));
 const P=await grab();const dark=(x:number,y:number)=>cr(lum(P[y]![x]!),lum([255,247,228]))>2.5;
 let top=999,bot=0;for(let y=Math.round(m.t)-1;y<Math.round(m.b)+1;y++)for(let x=Math.round(m.l);x<Math.round(m.r)-14;x++)if(dark(x,y)){top=Math.min(top,y);bot=Math.max(bot,y)}
 console.log(l,"open+focus ink on ground, inset box",w.toFixed(2),"element",m.t.toFixed(1),m.b.toFixed(1),"glyph ink rows",top,bot);
 writeFileSync(OUT+`/stills/focus/print-open-name-${l}-1to1.png`,await b.png("",{x:0,y:60,width:380,height:80}));}
// home at 1024 after the veil has lifted: the shut stills and the Explorer menu
for(const arm of ["today","ruled"])for(const [w,h] of [[1024,768],[640,768]]){await b.size(w,h);await b.go(arm,"/",7000);await b.png(`stills/shut-home-${w}-${arm}.png`)}
await b.size(1024,768);await b.go("ruled","/",7000);await b.press("Explorer");await b.sleep(400,"x");await b.png("stills/open-home-1024-Explorer.png");
const {OPEN}=await import("./probes.ts");console.log("home explorer",JSON.stringify(await b.evaluate(OPEN)));
// today's small map, for the comparison
for(const [rm,p] of Object.entries(ROOMS))for(const [w,h] of [[1024,768],[1280,800]]){await b.size(w,h);await b.go("today",p,p==="/"&&w===1024?7000:2400);
 await b.evaluate(`document.querySelector(".atelier-press").scrollIntoView({block:"nearest"})`);
 const pt:any=await b.evaluate(`(()=>{const r=document.querySelector(".atelier-press").getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);await b.click(pt.x,pt.y,500);
 const m:any=await b.evaluate(OPEN);console.log("todaymap",rm,w,m.none?"none":`box ${m.box} chart ${m.chartPct}% panels ${JSON.stringify(m.panels)} dead ${m.dead.length}`);await b.png(`stills/open-${rm}-${w}-today-map.png`);}
// upscaled 1:1 crops of the names, pixel for pixel
const crops=["marks/head-print-1024","marks/head-home-1024","marks/head-faq-1024","marks/head-today-1024"];
const html=`<body style="margin:0;background:#222">${crops.map(c=>`<img style="display:block;width:2280px;image-rendering:pixelated;margin-bottom:6px" src="data:image/png;base64,${readFileSync(OUT+"/stills/"+c+".png").toString("base64")}">`).join("")}</body>`;
await b.size(2280,3624);await b.go("ruled","/faq/",800);await b.evaluate(`document.documentElement.innerHTML=${JSON.stringify(html)}`);await b.sleep(700,"x");await b.png("stills/marks/names-enlarged-6x.png",{x:0,y:0,width:2280,height:3624});
b.flush();console.log(JSON.stringify(b.errs));
}finally{b.cleanup();}
