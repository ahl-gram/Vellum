// Issue #1616: every decision page as a phone 390 wide lays it out. node out/1616-second/probe/phone.ts : the smallest words set on the page and in a drawing laid into it, whether it runs wider than the phone, how tall it stands, and the smallest name in any close view (data/ask-crops.txt). Writes data/phone.txt.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { OUT, PX, SITE } from "../mock/out-root.ts";

const pages = readdirSync(`${OUT}/sheets`).filter((f) => /^(ask|see)-.*html$/.test(f)).map((f) => f.slice(0, -5)).sort();
const PROBE = `(() => {
  const seen = [];
  const walk = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode, el = n.parentElement;
    if (!n.data.trim() || el.closest("style,defs,title")) continue;
    const svg = el.closest("svg"), k = svg ? svg.getBoundingClientRect().width / svg.viewBox.baseVal.width : 1;
    seen.push([parseFloat(getComputedStyle(el).fontSize) * k, n.data.trim().slice(0, 40), svg ? "drawing" : "page"]);
  }
  seen.sort((a, b) => a[0] - b[0]);
  const over = [...document.querySelectorAll("main *")].filter((e) => !e.closest(".crop") && !e.closest("svg") && e.getBoundingClientRect().right > 378.5).length;
  return JSON.stringify({ smallest: seen[0], of: seen.length, wide: document.documentElement.scrollWidth, inner: innerWidth, tall: Math.round(document.querySelector("main").getBoundingClientRect().height), over, faces: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family).filter((f, i, a) => a.indexOf(f) === i) });
})()`;
const res = await shootAll(pages.map((p) => ({ url: `/out/1616-second/sheets/${p}.html`, width: 390, height: 844, mobile: true, waitMs: 1200, probe: PROBE, out: `${PX}/phone-${p}.png` })), { site: SITE });
const crops = readFileSync(`${OUT}/data/ask-crops.txt`, "utf8").split("\n");
/** A still may stand 8,000 dots tall at three to one. */
const MOST = Math.floor(8000 / 3);
const lines = res.map((r, i) => {
  if (r.http4xx.length || r.consoleErrors.length) throw new Error(`${pages[i]}: ${JSON.stringify([r.http4xx, r.consoleErrors])}`);
  const p = JSON.parse(r.probe!) as { smallest: [number, string, string]; of: number; wide: number; inner: number; tall: number; over: number; faces: string[] };
  if (p.tall > MOST) { console.error(`TOO TALL: ${pages[i]} stands ${p.tall}, more than ${MOST}`); process.exitCode = 1; }
  const names = crops.filter((l) => l.startsWith(`${pages[i]} `)).flatMap((l) => { const m = /smallest name ([\d.]+) dots/.exec(l); return m ? [Number(m[1])] : []; });
  const scale = crops.filter((l) => l.startsWith(`${pages[i]} `)).map((l) => Number(/at ([\d.]+) to 1/.exec(l)![1]));
  return `${pages[i]}: smallest words ${p.smallest[0].toFixed(1)} dots ("${p.smallest[1]}", on the ${p.smallest[2]}) of ${p.of} pieces; close views at ${scale.length ? Math.min(...scale).toFixed(2) : "no"} to 1 or larger${names.length ? `, their smallest name ${Math.min(...names).toFixed(1)} dots` : ""}; the page is ${p.wide} wide in a window of ${p.inner}, ${p.tall} tall, ${p.over} things past its margin; faces ${p.faces.join(", ")}`;
});
writeFileSync(`${OUT}/data/phone.txt`, `Each decision page at a phone's 390 dots wide.\n${lines.join("\n")}\n`);
console.log(lines.join("\n"));
