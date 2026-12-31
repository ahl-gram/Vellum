import { shootAll } from "../../scripts/design/shoot.ts";
const PX = "/private/tmp/claude-501/s/966721801775/scratchpad/px";
const url = "/out/1616-second-plates/probe/inline.html#/out/1616-second/charts/119-deep.svg,1500";
const base = `const s=document.querySelector("svg");const g=[...s.querySelectorAll("g.settlement")].find(e=>e.getAttribute("data-name").startsWith("Naimnaa"));`;
const names = `[...s.querySelectorAll("text")].filter(t=>t.textContent.trim()==="The Qaafara Flow")`;
const sh = (v: string, script?: string) => ({ url, width: 1500, height: 1158, mobile: false, waitMs: 1200, ...(script ? { script: base + script, scriptWaitMs: 250 } : {}), out: `${PX}/119.${v}.png` });
await shootAll([sh("all"), sh("noname", `${names}.forEach(t=>t.style.display="none")`), sh("nomark", `g.style.display="none";${names}.forEach(t=>t.style.display="none")`)], { site: "/Users/ahl/CodeProjects/Vellum" });
