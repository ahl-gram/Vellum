export const COMMON=`
const n2=v=>Math.round(v*100)/100;
const bx=r=>[n2(r.left),n2(r.top),n2(r.right),n2(r.bottom)];
const vis=e=>{if(!e)return false;const c=getComputedStyle(e),r=e.getBoundingClientRect();return r.width>0&&r.height>0&&c.visibility!=="hidden"&&e.checkVisibility({opacityProperty:true,visibilityProperty:true})};
const ink=e=>{const g=document.createRange();g.selectNodeContents(e);return [...g.getClientRects()].filter(q=>q.width>0&&q.height>0)};
const union=rs=>rs.length?{left:Math.min(...rs.map(r=>r.left)),top:Math.min(...rs.map(r=>r.top)),right:Math.max(...rs.map(r=>r.right)),bottom:Math.max(...rs.map(r=>r.bottom))}:null;
const head=document.querySelector("header.chrome");
const nameEls=()=>[...head.querySelectorAll("nav.rooms > a, nav.rooms > span:not(.sep), nav.rooms > details > summary")];
const label=e=>{const m=[...e.querySelectorAll(":scope > .menu-name, :scope > .menu-room")].find(x=>getComputedStyle(x).display!=="none");return (m||e).textContent.replace(/\\s+/g," ").trim().slice(0,30)};
const furniture=()=>{const out=[];
 const c=document.querySelector(".corner.tr");
 if(c&&vis(c)){out.push({n:"corner box",r:c.getBoundingClientRect()});const w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){if(!t.textContent.trim()||!vis(t.parentElement)||t.parentElement.closest("option"))continue;const g=document.createRange();g.selectNodeContents(t);for(const q of g.getClientRects())if(q.width>0)out.push({n:"corner word "+t.textContent.trim().slice(0,20),r:q})}for(const k of c.querySelectorAll("input,select,button"))if(vis(k))out.push({n:"corner control "+(k.id||k.textContent.trim().slice(0,12)),r:k.getBoundingClientRect()})}
 for(const s of document.querySelectorAll(".slip, .sheet, aside.notice-stamp"))if(vis(s)&&!head.contains(s)){const st=getComputedStyle(s),o=st.outlineStyle==="none"?0:parseFloat(st.outlineOffset)+parseFloat(st.outlineWidth),r=s.getBoundingClientRect();out.push({n:(s.matches(".slip")?"slip #":s.matches(".sheet")?"page sheet ":"notice ")+(s.id||""),r:{left:r.left-o,top:r.top-o,right:r.right+o,bottom:r.bottom+o}})}
 return out};
const headPieces=()=>{const out=[];
 for(const e of nameEls())out.push({n:"name "+label(e),r:e.getBoundingClientRect()});
 for(const e of head.querySelectorAll(".where nav.trail a, .where nav.trail span:not([aria-hidden]), .atelier-press, .primer-press a, .also, .wordmark a, .tagline"))if(vis(e)){const r=union(ink(e));if(r)out.push({n:(e.matches(".atelier-press")?"press ":e.matches(".primer-press a")?"press ":e.closest("nav.trail")?"trail ":e.matches(".also")?"also ":"mast ")+e.textContent.replace(/\\s+/g," ").trim().slice(0,30),r})}
 return out};
const ov=(a,b)=>{const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);return x>0&&y>0?[n2(x),n2(y)]:null};
`;
export const SHUT=`(()=>{${COMMON}
const H=headPieces(),F=furniture();const hits=[];const near=[];
for(const h of H)for(const f of F){const o=ov(h.r,f.r);if(o)hits.push(h.n+" over "+f.n+" "+o.join("x"));const dx=Math.max(0,f.r.left-h.r.right,h.r.left-f.r.right),dy=Math.max(0,f.r.top-h.r.bottom,h.r.top-f.r.bottom);near.push({d:n2(Math.hypot(dx,dy)),s:h.n+" / "+f.n})}
near.sort((a,b)=>a.d-b.d);
const ns=nameEls(),last=ns[ns.length-1].getBoundingClientRect(),c=document.querySelector(".corner.tr");
return {hits,near:near.slice(0,2),navRight:n2(last.right),headRight:n2(head.getBoundingClientRect().right),cornerLeft:c?n2(c.getBoundingClientRect().left):null,clear:c?n2(c.getBoundingClientRect().left-head.getBoundingClientRect().right):null,namesClear:c?n2(c.getBoundingClientRect().left-last.right):null,lines:new Set(ns.map(e=>Math.round(e.getBoundingClientRect().top))).size,over:document.documentElement.scrollWidth-document.documentElement.clientWidth,pieces:H.map(h=>[h.n,...bx(h.r)]),furn:F.filter(f=>/box|slip|sheet|notice/.test(f.n)).map(f=>[f.n,...bx(f.r)]),names:ns.map(label)}})()`;
export const OPEN=`(()=>{${COMMON}
const d=head.querySelector("details[open]");if(!d)return {none:true};
const p=d.querySelector(".menu-sheet, .atelier"),P=p.getBoundingClientRect(),atl=p.matches(".atelier");
const rows=atl?[...p.querySelectorAll("a")]:[...p.querySelectorAll("li")];
const dead=[];let minH=1e9;
for(const e of rows){const t=atl?(e.querySelector("text")||e):(e.querySelector("a,.menu-here,.menu-standin")||e);const r=atl?t.getBoundingClientRect():union(ink(e));const q=e.getBoundingClientRect();minH=Math.min(minH,q.height);
 const pts=[[(r.left+r.right)/2,(r.top+r.bottom)/2],[r.left+2,r.top+2],[r.right-2,r.top+2],[r.left+2,r.bottom-2],[r.right-2,r.bottom-2]];
 const miss=pts.filter(([x,y],i)=>{const h=document.elementFromPoint(x,y);return !(h&&(e===h||e.contains(h)||(atl&&i>0&&p.contains(h))))}).length;
 const clipped=r.left<P.left-0.5||r.right>P.right+0.5||r.top<P.top-0.5||r.bottom>P.bottom+0.5;
 const off=r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight;
 if(miss||clipped||off)dead.push({row:e.textContent.replace(/\\s+/g," ").trim().slice(0,30),miss,clipped,off})}
const st=document.createElement("style");st.textContent="*, *::before, *::after { pointer-events: auto !important; }";document.head.append(st);
const painters={};let total=0,bad=0;for(let x=P.left+2;x<P.right-1&&x<innerWidth;x+=4)for(let y=P.top+2;y<P.bottom-1&&y<innerHeight;y+=4){total++;const h=document.elementFromPoint(x,y);if(!(h&&p.contains(h))){bad++;const k=h?(h.tagName+"#"+h.id+"."+h.getAttribute("class")):"null";painters[k]=(painters[k]||0)+1}}
st.remove();
const cover=[];const seen=[];
for(const e of document.querySelectorAll("a,button,input,select,textarea,summary,[role=button]")){if(d.contains(e)||!vis(e)||e.closest("details:not([open]) > :not(summary)"))continue;const r=e.getBoundingClientRect(),o=ov(P,r);if(o)cover.push({n:(e.closest("header.chrome")?"HEAD ":"")+(e.id||e.getAttribute("aria-label")||e.textContent.replace(/\\s+/g," ").trim().slice(0,24)||e.tagName),pct:Math.round(100*o[0]*o[1]/(r.width*r.height))})}
const words=[];{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){const pe=t.parentElement;if(!t.textContent.trim()||d.contains(pe)||pe.closest("option,script,style")||!vis(pe)||pe.closest("details:not([open]) > :not(summary)"))continue;const g=document.createRange();g.selectNodeContents(t);for(const q of g.getClientRects())if(ov(P,q)){words.push((pe.closest("header.chrome")?"HEAD ":"")+t.textContent.trim().replace(/\\s+/g," ").slice(0,24));break}}}
const big=[...document.querySelectorAll("svg,canvas,img")].filter(e=>!head.contains(e)&&vis(e)).map(e=>e.getBoundingClientRect()).filter(r=>r.width<innerWidth*1.2).sort((a,b)=>b.width*b.height-a.width*a.height)[0];
const pct=r=>{const o=ov(P,r);return o?Math.round(1000*o[0]*o[1]/((r.right-r.left)*(r.bottom-r.top)))/10:0};
const F=furniture().filter(f=>/box|slip|sheet|notice/.test(f.n));
const panels=Object.fromEntries(F.map(f=>[f.n,[pct(f.r),ov(P,f.r)]]).filter(([,v])=>v[1]));
const onCornerInk=furniture().filter(f=>/word|control/.test(f.n)&&ov(P,f.r)).map(f=>f.n);
return {name:label(d.querySelector("summary")),box:bx(P),vw:innerWidth,vh:innerHeight,nrows:rows.length,minRowH:n2(minH),dead,total,bad,painters,cover,words,chartPct:big?pct(big):0,panels,onCornerInk,openCount:head.querySelectorAll("details[open]").length,over:document.documentElement.scrollWidth-document.documentElement.clientWidth}})()`;
