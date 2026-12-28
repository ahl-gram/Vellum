// Issue #1351 round: the working page. The real site, every room, wearing whichever answers the bar above it holds: which of the six sites is served is a cookie, how a menu opens and what a row carries are flags on the page. The bar is this round's and no part of the design.
// node out/1351/mock/serve.ts [--lan] [--port N]   (--lan answers a tablet on the same network; without it only this machine)
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { networkInterfaces } from "node:os";
import { dirname, extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SITES = join(HERE, "..", ".sites");
const NAMES = ["today", "five", "four", "opens", "fiveopens", "fiveoff", "fouroff"];
const TYPES: Readonly<Record<string, string>> = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml" };
const args = process.argv.slice(2);
const lan = args.includes("--lan");
const port = args.includes("--port") ? Number(args[args.indexOf("--port") + 1]) : 8351;
if (!existsSync(join(SITES, "today", "index.html"))) throw new Error(`no sites at ${SITES}: run build-sites.ts from the design tree first`);

const FLAGS = `<script>(function(){try{var d=document.documentElement.dataset;var o=localStorage.getItem("r1351-open");if(o==="rest")d.open="rest";if(localStorage.getItem("r1351-rows")==="mottoes")d.rows="mottoes";}catch(e){}})()</script>`;
const bar = (): string => readFileSync(join(HERE, "bar.html"), "utf8");

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url ?? "/", "http://round").pathname);
  const send = (status: number, type: string, body: string): void => void res.writeHead(status, { "content-type": type, "cache-control": "no-store" }).end(body);
  if (path === "/_round/") return send(200, TYPES[".html"]!, bar());
  if (path === "/_round/fonts.css") return send(200, TYPES[".css"]!, readFileSync(join(SITES, "base", "shared", "fonts.css"), "utf8"));
  const asked = /(?:^|;\s*)r1351=([a-z]+)/.exec(req.headers.cookie ?? "")?.[1] ?? "five";
  const root = join(SITES, NAMES.includes(asked) ? asked : "five");
  let file = normalize(join(root, path));
  if (file !== root && !file.startsWith(root + sep)) return send(403, "text/plain", "outside the site");
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) return send(404, "text/plain", "no such page");
  const type = TYPES[extname(file)] ?? "application/octet-stream";
  if (file.endsWith("index.html")) return send(200, type, readFileSync(file, "utf8").replace("<head>", `<head>${FLAGS}`));
  res.writeHead(200, { "content-type": type, "cache-control": "no-store" });
  createReadStream(file).pipe(res);
}).listen(port, lan ? "0.0.0.0" : "127.0.0.1", () => {
  console.log(`the working page: http://localhost:${port}/_round/   (stop it with ctrl-c)`);
  if (lan) for (const n of Object.values(networkInterfaces()).flat()) if (n?.family === "IPv4" && !n.internal) console.log(`on a tablet:      http://${n.address}:${port}/_round/`);
});
