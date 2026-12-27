// node out/1611/mock/measure-frames.ts : pans and zooms each arm on a real page through CDP, in a browser with its GPU and in one without. A browser of its own, killed by its own pid.
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { freePorts } from "../../../scripts/shared/free-port.ts";
import { findBrowser } from "../../../src/cli/raster.ts";
import { bundleTo } from "./bundle.ts";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../bench/arms");
const size = await bundleTo(join(here, "page/paint-page.ts"), join(root, "paint-page.js"));
console.log("painter with engine, bundled", size);

const PAGE = `<!doctype html><meta charset="utf-8"><title>frames</title><link rel="icon" href="data:,"><style>html,body{margin:0;height:100%;overflow:hidden;background:#1a120b}#port{position:absolute;inset:0;overflow:hidden}#stage{position:absolute;left:0;top:0;width:1500px;height:1158px;transform-origin:0 0}#stage>svg{position:absolute;inset:0;width:100%;height:100%;display:block}</style><div id="port"><div id="stage"></div></div><script type="module" src="/paint-page.js"></script>`;
writeFileSync(join(root, "frames.html"), PAGE);
const TYPES: Record<string, string> = { html: "text/html", js: "text/javascript", svg: "image/svg+xml" };
const [port, dport] = (await freePorts(2)) as [number, number];
const server = createServer((q, r) => {
  try { const p = q.url!.split("?")[0]!; r.writeHead(200, { "content-type": TYPES[p.split(".").pop()!] ?? "application/octet-stream" }).end(readFileSync(join(root, p))); }
  catch { r.writeHead(404).end(); }
}).listen(port);

const MOUNT = `async (arm) => {
  const stage = document.getElementById("stage");
  const t0 = performance.now();
  if (arm === "laid") painted.lay(stage, 42, "bright", 1.5);
  else stage.innerHTML = await (await fetch("/" + arm + ".svg")).text();
  await new Promise((d) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(d, 0))));
  return { mountMs: Math.round(performance.now() - t0), nodes: stage.querySelectorAll("*").length };
}`;
const MOVES: Record<string, string> = {
  pan: `(t) => "translate(" + (-600 * t) + "px," + (-400 * t) + "px) scale(1.6)"`,
  zoom: `(t) => "translate(" + (-600 - 900 * t) + "px," + (-400 - 700 * t) + "px) scale(" + (1.6 + 1.4 * t) + ")"`,
};
const FRAMES = 120;
const move = (at: string): string => `new Promise((done) => {
  const stage = document.getElementById("stage"), at = ${at}, gaps = []; let last = 0, i = 0;
  const tick = (now) => { if (last) gaps.push(now - last); last = now; if (i > ${FRAMES}) { gaps.sort((a, b) => a - b); return done({ p95: +gaps[Math.floor(gaps.length * 0.95)].toFixed(1), worst: +gaps[gaps.length - 1].toFixed(1) }); } stage.style.transform = at(i++ / ${FRAMES}); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
})`;

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
async function session(gpu: boolean): Promise<void> {
  const dir = mkdtempSync(join(tmpdir(), "vellum-1611-"));
  const child = spawn(findBrowser()!, ["--headless=new", `--remote-debugging-port=${dport}`, `--user-data-dir=${dir}`, "--no-first-run", "--hide-scrollbars", ...(gpu ? ["--enable-gpu-rasterization"] : ["--disable-gpu"]), "--window-size=1440,900", "about:blank"], { stdio: "ignore" });
  try {
    let ws = "";
    for (let i = 0; i < 100 && !ws; i++) { await sleep(100); try { ws = ((await (await fetch(`http://127.0.0.1:${dport}/json`)).json()) as Array<{ type: string; webSocketDebuggerUrl: string }>).find((t) => t.type === "page")!.webSocketDebuggerUrl; } catch { /* not up yet */ } }
    const sock = new WebSocket(ws);
    await new Promise((r) => sock.addEventListener("open", r));
    let id = 0;
    const waits = new Map<number, (v: { result?: { value?: unknown }; exceptionDetails?: unknown }) => void>();
    let events: Array<{ name: string; ph: string; dur?: number }> = [];
    let traced: () => void = () => {};
    sock.addEventListener("message", (e) => { const m = JSON.parse(String(e.data)); if (m.method === "Tracing.dataCollected") { events.push(...m.params.value); return; } if (m.method === "Tracing.tracingComplete") { traced(); return; } if (m.id) { waits.get(m.id)?.(m.result ?? m.error); waits.delete(m.id); } });
    const send = (method: string, params: object = {}): Promise<{ result?: { value?: unknown }; exceptionDetails?: unknown }> => new Promise((r) => { waits.set(++id, r); sock.send(JSON.stringify({ id, method, params })); });
    await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
    const rows: unknown[] = [];
    for (const arm of ["today-antique", "today-topographic", "vector-plain", "vector-filtered", "baked-jpeg-1.5x", "baked-webp-1.5x", "laid"]) {
      await send("Page.navigate", { url: `http://127.0.0.1:${port}/frames.html` });
      await sleep(900);
      const evaluate = async (expression: string): Promise<unknown> => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 300)); return r.result!.value; };
      const line: Record<string, unknown> = { arm, ...((await evaluate(`(${MOUNT})("${arm}")`)) as object) };
      for (const [name, at] of Object.entries(MOVES)) {
        await evaluate(`document.getElementById("stage").style.transform = (${at})(0)`);
        await sleep(1500);
        events = [];
        await send("Tracing.start", { transferMode: "ReportEvents", categories: "devtools.timeline,disabled-by-default-devtools.timeline,cc,viz" });
        const gaps = (await evaluate(move(at))) as { p95: number; worst: number };
        await sleep(900);
        const done = new Promise<void>((r) => { traced = r; });
        await send("Tracing.end");
        await done;
        const sum = (...names: string[]): number => events.filter((e) => e.ph === "X" && names.includes(e.name)).reduce((n, e) => n + (e.dur ?? 0) / 1000, 0);
        const per = (ms: number): number => Math.round((ms / FRAMES) * 10) / 10;
        line[`${name} raster ms/frame`] = per(sum("RasterTask"));
        line[`${name} gpu ms/frame`] = per(sum("GPUTask"));
        line[`${name} paint ms/frame`] = per(sum("Paint", "PrePaint", "Layerize", "Commit", "UpdateLayerTree"));
        line[`${name} frames drawn`] = events.filter((e) => e.name === "DrawFrame").length;
        line[`${name} worst gap`] = gaps.worst;
      }
      rows.push(line);
    }
    console.log(gpu ? "with the GPU" : "without a GPU", `1440x900 at 2x density, ${FRAMES} frames each`);
    console.table(rows);
    if (gpu) {
      const out: unknown[] = [];
      for (const [s, l, k] of [[42, "bright", 1], [42, "deep", 1], [61, "bright", 1.5], [47, "bright", 1], [34, "deep", 1]]) out.push((await send("Runtime.evaluate", { expression: `painted.hash(${s},"${l}",${k})`, awaitPromise: true, returnByValue: true }).then((r) => (r.exceptionDetails ? { error: JSON.stringify(r.exceptionDetails).slice(0, 400) } : r.result!.value))));
      writeFileSync(join(root, "chromium-hashes.json"), JSON.stringify(out, null, 1));
      console.table(out);
      console.log("close-up in the page", JSON.stringify((await send("Runtime.evaluate", { expression: `painted.region(61,0.3125,0.34375,2.6,1.5)`, awaitPromise: true, returnByValue: true })).result!.value));
      console.log("agent", JSON.stringify((await send("Runtime.evaluate", { expression: "navigator.userAgent", returnByValue: true })).result!.value));
    }
    sock.close();
  } finally {
    child.kill();
    await new Promise((r) => (child.exitCode !== null ? r(null) : child.once("exit", r)));
    rmSync(dir, { recursive: true, force: true });
  }
}
await session(true);
await session(false);
server.close();
