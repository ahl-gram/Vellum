// Issue #1351 round: every built page of this tree's dist/ dressed in every direction, one whole site to a direction under the delivery folder's .sites/, and beside each a scripts-off twin (every script removed, every noscript unwrapped), which `off-check.ts` holds against the real page with scripts disabled. The assets are one copy that every site links to.
// node out/1351/mock/build-sites.ts
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTE_NAMES } from "../../../src/layouts/nav.ts";
import { DIRECTIONS } from "./directions.ts";
import { dressHead } from "./nav-html.ts";
import { DIST, SITES } from "./paths.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const BASE = join(SITES, "base");
const MENU_CSS = readFileSync(join(HERE, "menu.css"), "utf8");
const MENU_JS = stripTypeScriptTypes(readFileSync(join(HERE, "menu.ts"), "utf8"), { mode: "strip" });
const SHELL_LINK = '<link rel="stylesheet" href="/shared/shell.css">';
const COUNTER = /<script data-goatcounter=[\s\S]*?<\/script>\n?/g;

const routeOf = (rel: string): string => `/${rel.replace(/index\.html$/, "")}`;

// The visit counter comes out of every page, the control's too: a page Alex tries from this folder is not a visit.
const uncounted = (html: string): string => html.replace(COUNTER, "");
const scriptsOff = (html: string): string => html.replace(/<script\b[\s\S]*?<\/script>/g, "").replace(/<\/?noscript>/g, "");

const plainText = (s: string): string => s.replace(/&amp;/g, "&").replace(/&#39;|&#x27;/g, "'").trim();
// Each room's own line, read off its built corner, so a row says only what the room itself says.
const mottoes = new Map(
  Object.keys(ROUTE_NAMES).flatMap((route) => {
    const file = join(DIST, route, "index.html");
    const m = existsSync(file) ? readFileSync(file, "utf8").match(/<p class="room-tagline"[^>]*>([^<]*)<\/p>/) : null;
    return m === null ? [] : [[route, plainText(m[1]!)] as const];
  }),
);

function dress(html: string, rel: string, id: (typeof DIRECTIONS)[number]): string {
  if (id.id === "today" || !html.includes('<header class="chrome">')) return html;
  const page = dressHead(html, id, routeOf(rel), mottoes);
  if (page.split(SHELL_LINK).length !== 2) throw new Error(`${rel}: no single shell link`);
  return page
    .replace(SHELL_LINK, `${SHELL_LINK}\n<link rel="stylesheet" href="/shared/menu.css">`)
    .replace("</body>", `<script>${MENU_JS}</script>\n</body>`);
}

const holdsPage = (dir: string): boolean => readdirSync(dir, { withFileTypes: true }).some((e) => (e.isDirectory() ? holdsPage(join(dir, e.name)) : e.name === "index.html"));

function lay(from: string, to: string, page: (html: string, rel: string) => string, extra: Readonly<Record<string, string>>): void {
  mkdirSync(to, { recursive: true });
  for (const e of readdirSync(from, { withFileTypes: true })) {
    const src = join(from, e.name);
    const dst = join(to, e.name);
    const rel = relative(BASE, src);
    if (e.isDirectory() && (holdsPage(src) || Object.keys(extra).some((k) => k.startsWith(`${rel}/`)))) lay(src, dst, page, extra);
    else if (e.name === "index.html") writeFileSync(dst, page(readFileSync(src, "utf8"), rel));
    else symlinkSync(relative(to, src), dst);
  }
  for (const [name, text] of Object.entries(extra)) if (dirname(name) === relative(BASE, from)) writeFileSync(join(to, name.slice(name.lastIndexOf("/") + 1)), text);
}

if (!existsSync(join(DIST, "index.html"))) throw new Error("build the tree first: npm run build");
rmSync(SITES, { recursive: true, force: true });
mkdirSync(SITES, { recursive: true });
cpSync(DIST, BASE, { recursive: true });
for (const d of DIRECTIONS) {
  const extra = d.id === "today" ? {} : { "shared/menu.css": MENU_CSS };
  lay(BASE, join(SITES, d.id), (html, rel) => dress(uncounted(html), rel, d), extra);
  lay(BASE, join(SITES, `${d.id}-off`), (html, rel) => scriptsOff(dress(uncounted(html), rel, d)), extra);
}
console.log(readdirSync(SITES).join(" "));
console.log(JSON.stringify([...mottoes]));
