// Issue #1351 round: the working page as one file that opens with a double click or on a tablet: the live line, menus and small map, every answer switchable, over a picture of each room. The names are the real pages' own, dressed by the same code; only the room under them is a picture.
// node out/1351/mock/pocket.ts
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { shoot } from "./camera.ts";
import { DIRECTIONS } from "./directions.ts";
import { MEASURE, OUT, SITES } from "./paths.ts";
import { ROOM_IDS as ALL_ROOMS, ROOMS } from "./rooms.ts";

// No name or menu leads to the Specimen, so the file leaves it out.
const ROOM_IDS = ALL_ROOMS.filter((r) => r !== "specimen");

const HERE = dirname(fileURLToPath(import.meta.url));
const read = (f: string): string => readFileSync(f, "utf8");
const HIDE = `void (() => { const s = document.createElement("style"); s.textContent = "header.chrome { visibility: hidden !important; } header.chrome::before { visibility: hidden !important; }"; document.head.append(s); })()`;
const pictures = (["today", "five"] as const).map((id) => ({ name: `pocket-${id}`, site: join(SITES, id), shots: ROOM_IDS.map((r) => ({ url: ROOMS[r], width: 1280, height: 800, mobile: false as const, out: join(MEASURE, "pocket", `${id}-${r}.png`), waitMs: 2600, script: HIDE, scriptWaitMs: 200, probe: "1" })) }));
await shoot(pictures);
const jpeg = (id: string, r: string): string => {
  const png = join(MEASURE, "pocket", `${id}-${r}.png`);
  const jpg = png.replace(/png$/, "jpg");
  execFileSync("magick", [png, "-quality", "80", jpg]);
  return readFileSync(jpg).toString("base64");
};
const routeOf = (r: (typeof ALL_ROOMS)[number]): string => ROOMS[r].replace(/[?#].*$/, "");
const base = join(SITES, "base");
const fonts = read(join(base, "shared", "fonts.css")).replace(/url\((["']?)([^"')]+)\1\)/g, (_, _q, u: string) => {
  const f = u.startsWith("/") ? join(base, u) : join(base, "shared", u);
  if (!existsSync(f)) throw new Error(`no face at ${f}`);
  return `url(data:font/woff2;base64,${readFileSync(f).toString("base64")})`;
});
const css = [fonts, ...["motion.css", "house.css", "atelier.css", "chart-of-the-atelier.css", "shell.css"].map((f) => read(join(base, "shared", f))), read(join(HERE, "menu.css"))].join("\n");
const heads = Object.fromEntries(DIRECTIONS.map((d) => [d.id, Object.fromEntries(ROOM_IDS.map((r) => [routeOf(r), read(join(SITES, d.id, routeOf(r), "index.html")).match(/<header class="chrome">([\s\S]*?)<\/header>/)![1]!]))]));
const bodies = Object.fromEntries(ROOM_IDS.map((r) => [routeOf(r), /<body class="([^"]*)"/.exec(read(join(base, routeOf(r), "index.html")))?.[1] ?? ""]));
const pics = Object.fromEntries((["today", "five"] as const).map((id) => [id, Object.fromEntries(ROOM_IDS.map((r) => [routeOf(r), jpeg(id, r)]))]));
const homeCss = read(join(base, "index.css"));
const safe = (v: unknown): string => JSON.stringify(v).replace(/</g, "\\u003c");
const menu = stripTypeScriptTypes(read(join(HERE, "menu.ts")), { mode: "strip" });

const inner = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${css}</style><style id="page"></style><style>html,body{margin:0;overflow:auto}body{min-width:1280px;height:800px;padding:0!important}#pic{position:absolute;left:0;top:0;width:1280px;height:800px}#said{position:fixed;left:50%;bottom:22px;translate:-50% 0;z-index:99;padding:6px 14px;background:#fff7e4;color:#2b2118;border:1px solid #2b2118;font:16px/1.4 "EB Garamond",Georgia,serif}#said:empty{display:none}</style></head><body><img id="pic" alt=""><header class="chrome"></header><p id="said" role="status"></p></body></html>`;
const bar = read(join(HERE, "bar.html"));
const page = bar
  .replace('<link rel="stylesheet" href="/_round/fonts.css">', `<style>${fonts}</style>`)
  .replace('src="about:blank"', "")
  .replace("width=1024", "width=1280")
  .replace(/<script>[\s\S]*<\/script>/, () => `<script>
const HEADS = ${safe(heads)};
const BODIES = ${safe(bodies)};
const PICS = ${safe(pics)};
const HOME_CSS = ${safe(homeCss)};
const MENU = ${safe(menu)};
const PAIR = { AA: "five", AB: "fiveopens", AC: "fiveoff", BA: "four", BB: "opens", BC: "fouroff" };
const WHOLE = { five: ["A", "A"], four: ["B", "A"], opens: ["B", "B"] };
const form = document.querySelector("form");
const site = document.getElementById("site");
const asked = new URLSearchParams(location.search);
const whole = WHOLE[asked.get("d")];
if (whole) [form.chart.value, form.three.value] = whole;
if (asked.get("d") === "today") form.now.value = "today";
if (asked.get("open") === "rest") form.open.value = "rest";
let at = asked.get("at") || "/explorer/";
function wear() {
  const d = site.contentDocument;
  const today = form.now.value === "today";
  for (const id of ["q1", "q2", "q3", "q4"]) document.getElementById(id).disabled = today;
  d.documentElement.dataset.open = form.open.value;
  d.documentElement.dataset.rows = form.rows.checked ? "mottoes" : "plain";
  d.body.className = BODIES[at];
  d.getElementById("page").textContent = at === "/" ? HOME_CSS : "header.chrome::before{display:none!important}";
  d.getElementById("pic").src = "data:image/jpeg;base64," + PICS[today ? "today" : "five"][at];
  d.querySelector("header.chrome").innerHTML = HEADS[today ? "today" : PAIR[form.chart.value + form.three.value]][at];
  const s = d.createElement("script");
  s.textContent = MENU;
  d.body.append(s);
  s.remove();
}
site.addEventListener("load", () => {
  const d = site.contentDocument;
  d.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    e.preventDefault();
    const to = new URL(a.getAttribute("href"), "http://round" + at).pathname;
    const said = d.getElementById("said");
    if (BODIES[to] === undefined) { said.textContent = "This would go to " + to + ", which is not in this file."; return; }
    said.textContent = "";
    at = to;
    wear();
  });
  wear();
});
site.srcdoc = ${safe(inner)};
form.addEventListener("change", wear);
</script>`);
writeFileSync(join(OUT, "working-page.html"), page);
console.log(`working-page.html ${(page.length / 1e6).toFixed(1)} MB`);
