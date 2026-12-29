const R="/Users/ahl/CodeProjects/Vellum";
export const { findBrowser } = await import(R+"/src/cli/raster.ts");
const H = await import(R+"/e2e/harness.ts");
const { freePorts } = await import(R+"/scripts/shared/free-port.ts");
export const { decodeRows } = await import(R+"/e2e/support/pixel.ts");
export const OUT=R+"/out/1351-plate-read";
import { writeFileSync } from "node:fs";
export const ROOMS:Record<string,string>={explorer:"/explorer/#seed=42",print:"/print-room/#seed=42",ribbon:"/ribbon/#seed=42&a=0",portfolio:"/explorer/portfolio/",writing:"/writing-room/",today:"/seed-of-the-day/",home:"/",faq:"/faq/"};
export async function boot(){
  const [PORT,DPORT]=await freePorts();
  const consoleErrors:string[]=[],http4xx:string[]=[];
  const ctx=await H.start({browser:findBrowser()!,SITE:R+"/out/1351/.sites/ruled",OUT:OUT+"/stills",PORT,DPORT,PAGE:`http://127.0.0.1:${PORT}/faq/`,results:[],consoleErrors,http4xx,skippedGroups:[],skippedChecks:[]});
  const {send,evaluate,sleep}=ctx;
  const base=(arm:string)=>arm==="ruled"?`http://127.0.0.1:${PORT}`:`http://127.0.0.1:8351`;
  const errs:Record<string,string[]>={};
  let cur="";
  const flush=()=>{ if(cur){(errs[cur]??=[]).push(...consoleErrors.splice(0), ...http4xx.splice(0));} };
  const size=async(w:number,h:number)=>{await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:false});};
  const go=async(arm:string,path:string,wait=2600)=>{
    flush();
    await send("Page.navigate",{url:"about:blank"});await sleep(100,"leave");flush();cur=arm;
    if(arm!=="ruled") await send("Network.setCookie",{name:"r1351",value:arm,url:"http://127.0.0.1:8351/"});
    await send("Page.navigate",{url:base(arm)+path});await sleep(wait,"draw");
  };
  const png=async(file:string,clip?:any,scale=1)=>{const r:any=await send("Page.captureScreenshot",{format:"png",...(clip?{clip:{...clip,scale},captureBeyondViewport:false}:{})});const b=Buffer.from(r.data,"base64");if(file)writeFileSync(OUT+"/"+file,b);return b;};
  const mouse=(type:string,x:number,y:number,extra:any={})=>send("Input.dispatchMouseEvent",{type,x,y,...extra});
  const click=async(x:number,y:number,wait=350)=>{await mouse("mouseMoved",x,y);await mouse("mousePressed",x,y,{button:"left",clickCount:1,buttons:1});await mouse("mouseReleased",x,y,{button:"left",clickCount:1});await sleep(wait,"press");};
  const key=async(k:string,code:string,vk:number,text?:string,mod=0)=>{await send("Input.dispatchKeyEvent",{type:text===undefined?"rawKeyDown":"keyDown",key:k,code,windowsVirtualKeyCode:vk,modifiers:mod,...(text===undefined?{}:{text})});await send("Input.dispatchKeyEvent",{type:"keyUp",key:k,code,windowsVirtualKeyCode:vk,modifiers:mod});await sleep(200,"key");};
  const press=async(label:string)=>{const p:any=await evaluate(`(()=>{const s=[...document.querySelectorAll("header.chrome summary")].find(s=>((s.querySelector(".menu-name")||s).textContent.trim())===${JSON.stringify(label)});const r=s.getBoundingClientRect();return {x:(r.left+r.right)/2,y:(r.top+r.bottom)/2}})()`);await click(p.x,p.y);return p;};
  return {...ctx,go,size,png,click,key,press,mouse,flush,errs,PORT,cleanup:H.cleanup};
}
