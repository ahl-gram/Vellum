import {boot,ROOMS} from "./lib.ts";
const b=await boot();
try{await b.size(1024,768);
for(const [x,y] of [[150,190],[300,400]])for(const open of [false,true]){await b.go("ruled",ROOMS.explorer!);if(open)await b.press("Explorer");await b.mouse("mouseMoved",x!,y!);const t=()=>b.evaluate(`document.querySelector("#map").style.transform||"home"`);const a=await t();await b.wheel(x!,y!,-240);await b.sleep(900,"z");console.log(x,y,"menu",open,a,"->",await t(),await b.evaluate(`(()=>{const e=document.elementFromPoint(${x},${y});return e.tagName+"."+e.getAttribute("class")+" inMap="+!!e.closest("#map-viewport")+" open="+document.querySelectorAll("header.chrome details[open]").length})()`))}
}finally{b.cleanup();}
