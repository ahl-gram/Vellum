// Issue #1616: node out/1616-second/timing/page.ts : bundles in-page.ts with the bundler the repo already installs, opens it in the house's own headless browser and prints what it timed.
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { readFileSync } from "node:fs";
import { rolldown } from "rolldown";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { PX } from "../mock/out-root.ts";
mkdirSync(PX, { recursive: true });
const b = await rolldown({ input: new URL("./in-page.ts", import.meta.url).pathname, platform: "browser", logLevel: "silent" });
await b.write({ file: `${PX}/in-page.js`, format: "esm", minify: true, codeSplitting: false }); await b.close();
console.log(`bundle ${statSync(`${PX}/in-page.js`).size} bytes, ${gzipSync(readFileSync(`${PX}/in-page.js`)).length} gzipped`);
writeFileSync(`${PX}/in-page.html`, `<!doctype html><meta charset="utf-8"><title>t</title><link rel="icon" href="data:,"><body><script type="module" src="in-page.js"></script>`);
const [r] = await shootAll([{ url: "/in-page.html", width: 400, height: 300, mobile: false, waitMs: Number(process.argv[2] ?? 90000), probe: "String(globalThis.told)", out: `${PX}/in-page.png` }], { site: PX });
if (r!.consoleErrors.length || r!.http4xx.length) throw new Error(JSON.stringify(r));
console.log(r!.probe);
