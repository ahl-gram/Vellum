import {boot,ROOMS,OUT} from "./lib.ts";
const b=await boot();
try{await b.size(1024,768);
for(const [x,y] of [[150,225],[166,180]])for(const open of [false,true]){await b.go("ruled",ROOMS.explorer!);if(open)await b.press("Explorer");await b.mouse("mouseMoved",x!,y!);const t=()=>b.evaluate(`document.querySelector("#map").style.transform||"home"`);const where=await b.evaluate(`(()=>{const e=document.elementFromPoint(${x},${y});return e.tagName+"."+e.getAttribute("class")+" inMap="+!!e.closest("#map-viewport")})()`);const a=await t();await b.wheel(x!,y!,-240);await b.sleep(900,"z");console.log(x,y,"menu open",open,where,a,"->",await t(),"open after",await b.evaluate(`document.querySelectorAll("header.chrome details[open]").length`))}
// first visit at 1024 on the control: what a press on a name lands on
await b.send("Network.getAllCookies");
for(const t of [1500,7000]){await b.send("Storage.clearDataForOrigin",{origin:"http://127.0.0.1:"+b.PORT,storageTypes:"all"});await b.go("ruled","/",t);console.log("fresh ruled home",t,await b.evaluate(`(()=>{const s=document.querySelector("header.chrome summary");const r=s.getBoundingClientRect();const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return h.tagName+"#"+h.id+" "+sessionStorage.length+" "+localStorage.length})()`))}
}finally{b.cleanup();}
