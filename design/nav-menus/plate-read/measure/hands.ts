import {boot,ROOMS,OUT} from "./lib.ts";
import {writeFileSync} from "node:fs";
const b=await boot();const log:string[]=[];const say=(s:string)=>{log.push(s);console.log(s)};
const S=()=>b.evaluate(`(()=>{const o=[...document.querySelectorAll("header.chrome details[open] > summary")].map(s=>(s.querySelector(".menu-name")||s).textContent.trim()).join("+")||"shut";const a=document.activeElement;const f=!a||a===document.body?"body":((a.closest("details[open] > :not(summary)")?"row:":a.closest("header.chrome")?"head:":"page:")+(a.querySelector?.(".menu-name")?.textContent||a.textContent||a.id||a.tagName).replace(/\\s+/g," ").trim().slice(0,24)||a.tagName+"#"+a.id);return "open="+o+" focus="+f+(a&&a!==document.body&&a.matches(":focus-visible")?"(ring)":"")})()`) as Promise<string>;
const at=(sel:string)=>b.evaluate(`(()=>{const r=(${sel}).getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`) as Promise<any>;
const NAME=(l:string)=>`[...document.querySelectorAll("header.chrome nav.rooms > a, header.chrome nav.rooms > details > summary, header.chrome nav.rooms > span:not(.sep)")].find(e=>((e.querySelector(".menu-name")||e).textContent.trim())===${JSON.stringify(l)})`;
const M=["Explorer","Rooms","Atelier","Help"];
const Tab=(shift=false)=>b.key("Tab","Tab",9,undefined,shift?8:0),Esc=()=>b.key("Escape","Escape",27),Enter=()=>b.key("Enter","Enter",13,"\r"),Space=()=>b.key(" ","Space",32," ");
try{
await b.size(1024,768);await b.go("ruled",ROOMS.print!);
say("## mouse");
for(const l of M){const p=await at(NAME(l));await b.mouse("mouseMoved",p.x,p.y);await b.sleep(900,"rest");say(`rest 900ms on ${l}: ${await S()}`)}
{const p=await at(NAME("Rooms"));await b.mouse("mouseMoved",p.x,p.y);await b.mouse("mousePressed",p.x,p.y,{button:"left",clickCount:1,buttons:1});await b.sleep(300,"h");say(`button down on Rooms, not released: ${await S()}`);await b.mouse("mouseReleased",p.x,p.y,{button:"left",clickCount:1});await b.sleep(300,"h");say(`released: ${await S()}`);await b.press("Rooms");say(`press Rooms again: ${await S()}`);}
for(const a of M)for(const c of M){if(a===c)continue;await b.press(a);await b.press(c);const s=await S();if(!s.startsWith(`open=${c} `))say(`NOT one-at-a-time ${a} then ${c}: ${s}`);await b.press(c);}
say("one-at-a-time over all 12 ordered pairs checked");
for(const l of M){await b.press(l);const a=await S();await Esc();say(`press ${l} (${a}) Escape: ${await S()}`)}
for(const l of M){await b.press(l);await b.click(560,740);say(`press ${l}, then press bare ground at 560,740: ${await S()}`)}
for(const l of M){await b.press(l);await b.click(520,30);say(`press ${l}, then press bare ground at 520,30: ${await S()}`)}
{await b.press("Help");const p=await at(`document.querySelector("#pr-seed")`);await b.click(p.x,p.y);say(`Help open, press the seed box: ${await S()} active=${await b.evaluate(`document.activeElement.id`)}`);
 await b.press("Rooms");await b.click(200,235);say(`Rooms open, press its own "you are here"/first row area: ${await S()}`);}
say("## keyboard");
await b.go("ruled",ROOMS.print!);
const order:string[]=[];for(let i=0;i<9;i++){await Tab();order.push((await S()).split("focus=")[1]!)}say("tab order from the top: "+order.join(" > "));
for(const l of M){await b.go("ruled",ROOMS.print!);for(let i=0;i<20;i++){await Tab();if(await b.evaluate(`document.activeElement===${NAME(l)}`))break}
 await Enter();say(`${l}: Enter -> ${await S()}`);await Enter();say(`${l}: Enter again -> ${await S()}`);await Space();say(`${l}: Space -> ${await S()}`);
 await b.key("ArrowDown","ArrowDown",40);say(`${l}: ArrowDown -> ${await S()} scrollY ${await b.evaluate("scrollY")}`);
 const seq:string[]=[];for(let i=0;i<20;i++){await Tab();const s=await S();seq.push(s.replace("open=",""));if(!s.includes(`open=${l}`))break}say(`${l}: Tab through -> ${seq.length} steps, last: ${seq.slice(-3).join(" | ")}`);
 await Tab(true);say(`${l}: Shift+Tab back -> ${await S()}`);
 for(let i=0;i<20;i++){if(await b.evaluate(`document.activeElement===${NAME(l)}`))break;await Tab(true)}
 await Enter();await Tab();await Esc();say(`${l}: Enter, Tab, Escape -> ${await S()}`);
 await Enter();await Tab(true);say(`${l}: Enter, Shift+Tab off the name -> ${await S()}`);}
say("## the Explorer, chart 42");
await b.go("ruled",ROOMS.explorer!);
const d=()=>b.evaluate(`(()=>{const t=document.querySelector("#chart-drawer-tab"),c=document.querySelector("#place-card");return "drawer expanded="+t?.getAttribute("aria-expanded")+" card="+(c&&c.checkVisibility({opacityProperty:true,visibilityProperty:true})&&c.getBoundingClientRect().height>0)})()`);
{const p=await at(`document.querySelector("#chart-drawer-tab")`);await b.click(p.x,p.y,800);say("drawer pressed: "+await d());await b.press("Explorer");say("then Explorer pressed: "+await S()+" "+await d());await Esc();await b.sleep(500,"d");say("then Escape: "+await S()+" "+await d());await Esc();await b.sleep(500,"d");say("second Escape: "+await S()+" "+await d());}
for(const l of M){await b.press(l);await b.click(560,330,600);say(`${l} open, press the chart at 560,330: ${await S()} ${await d()}`);await Esc();}
for(const l of ["Explorer","Atelier"]){await b.go("ruled",ROOMS.explorer!);await b.press(l);const before:any=await b.evaluate(`document.querySelector("#map").style.transform`);await b.mouse("mouseMoved",480,640);await b.wheel(480,640,-240);await b.sleep(700,"z");say(`${l} open, wheel on chart at 480,640: ${await S()} chart transform "${before}" -> "${await b.evaluate(`document.querySelector("#map").style.transform`)}"`);}
say("## leaving and coming back");
await b.go("ruled",ROOMS.print!);await b.press("Help");{const p=await at(`document.querySelector("header.chrome details[open] a")`);await b.click(p.x,p.y,2500);say(`Help, press first row -> ${await b.evaluate("location.pathname")} ${await S()}`);await b.evaluate("history.back()");await b.sleep(2500,"back");say(`Back -> ${await b.evaluate("location.pathname")} ${await S()}`);}
say("## the room you are in");
await b.go("ruled",ROOMS.print!);await b.press("Rooms");{const p=await at(`document.querySelector("header.chrome details[open] .menu-here")`);await b.click(p.x,p.y);say(`press "you are here" row: ${await S()} at ${await b.evaluate("location.pathname")}`)}
say("## today's small map, for the same keys");
await b.go("today",ROOMS.print!);for(let i=0;i<20;i++){await Tab();if(await b.evaluate(`document.activeElement.matches(".atelier-press")`))break}
await Enter();await Tab();await Esc();say(`today map: Enter, Tab, Escape -> ${await S()}`);
b.flush();say(JSON.stringify(b.errs));
}finally{writeFileSync(OUT+"/measure/hands.txt",log.join("\n")+"\n");b.cleanup();}
