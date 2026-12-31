// Issue #1616, ruling 6 and question 6: can each name today's map shows clear still be read on the new one? One counter for whole maps and close-ups alike, read off the letters as the browser draws them.
//   node out/1616-second/probe/clear.ts plan world|close|antique <from> <to>   lays the sheets and puts their lettering by, for as many of these at once as there are cores
//   node out/1616-second/probe/clear.ts read                           measures them all in one browser
//   node out/1616-second/probe/clear.ts sum                            writes data/clear.txt and data/clear.json
// Whole maps are charts 1 to 120, and close-ups the 1,121 of sweeps/panels.ts. Today's map is the shipped renderer's with its key on, as the Explorer opens. "antique" is question 2's: today's own maps in the new pictures, with no key on either. Each letter is a box as tall and as wide as its own ink, tried at 25 points. A letter is covered when half of those points or more lie under a panel, or under another name drawn after it, whose letters are taken with the edge round them. Nothing here judges the letters that lie over others, which can still be read.
import { appendFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { cleanup, start } from "../../../e2e/harness.ts";
import { findBrowser } from "../../../src/cli/raster.ts";
import { renderMap } from "../../../src/render/map-renderer.ts";
import type { Box } from "../../../src/render/geometry.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor, quantizeCenter } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import type { World } from "../../../src/world/types.ts";
import { freePorts } from "../../../scripts/shared/free-port.ts";
import { boxesOverlap } from "../../../src/render/geometry.ts";
import { antiqueSheet } from "../mock/antique.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT, PX } from "../mock/out-root.ts";
import { covered } from "../mock/panels.ts";
import { planSheet, sheetSvg } from "../mock/sheet.ts";
import { todayLaid } from "./words.ts";

const DIR = `${PX}/clear`, WAYS = ["home", "move", "none"] as const;
type Way = (typeof WAYS)[number];
type Place = { readonly name: string; readonly kind: string; /** How much of its picture lies under the one panel that covers most of it. */ readonly under: number };
type Sheet = { readonly svg: string; readonly panels: ReadonlyArray<Box>; readonly places: ReadonlyArray<Place> };
type Job = { readonly kind: "world" | "close" | "antique"; readonly seed: number; readonly band: number; readonly at: string; readonly sheets: Record<string, Sheet>; /** The same pictures against today's own panels. */ readonly todays: ReadonlyArray<Place>; /** The panels that lie on the compass of a close-up, as where they stand and moved. */ readonly rose: Record<string, string[]> };
/** Lettering and what it hangs on. The drawing itself is left out, which changes no letter's place. */
const slim = (svg: string): string => svg.replace(/href="data:[^"]*"/g, 'href=""').replace(/<(path|use|image|rect|circle|line|polyline|polygon|ellipse)\b(?![^>]*\bid=)[^>]*\/>/g, "");
function job(w: World, meta: Pick<Job, "kind" | "seed" | "band" | "at">): Job {
  const before = todayLaid(w), sheets: Record<string, Sheet> = { today: { svg: slim(renderMap(w, { style: "antique", legend: true })), panels: before.panels, places: [] } };
  let todays: Place[] = [];
  const rose: Record<string, string[]> = {};
  for (const way of meta.kind === "world" ? WAYS : WAYS.slice(0, 2)) {
    const p = planSheet(w, LOOKS.deep, { dress: DRESSES.brush, key: way === "none" ? null : "vellum", panels: way === "move" ? "move" : "home" }), on = (panels: ReadonlyArray<Box>): Place[] => p.seats.map((s) => ({ name: s.name.toUpperCase(), kind: s.tier, under: +Math.max(0, ...panels.map((b) => covered(s, b))).toFixed(3) }));
    sheets[way] = { svg: slim(sheetSvg(p, "")), panels: p.panels, places: on(p.panels) };
    if (way === "home") todays = on(before.panels);
    if (meta.kind === "close") rose[way] = p.compass ? ["title", "scale bar", "key"].filter((_, i) => p.panels[i] && boxesOverlap(p.panels[i], p.compass!, 0)) : [];
  }
  return { ...meta, sheets, todays, rose };
}

const ANTIQUE = ["stay", "fall"] as const;
function antiqueJob(w: World, seed: number): Job {
  const bare = (svg: string): Sheet => ({ svg: slim(svg), panels: [], places: [] }), on = { style: "antique", arms: true, beasts: true } as const;
  return { kind: "antique", seed, band: 0, at: "", todays: [], rose: {}, sheets: { today: bare(renderMap(w, on)), ...Object.fromEntries(ANTIQUE.map((rule) => [rule, bare(antiqueSheet(w, { marks: "pictures", rule }).svg)])) } };
}

const MEASURE = `(svgText, panels) => {
  document.body.style.margin = 0; document.body.innerHTML = svgText; const svg = document.querySelector("svg"); svg.style.cssText = "position:absolute;left:0;top:0;width:1500px;height:auto";
  const pen = document.createElement("canvas").getContext("2d"), names = [];
  for (const t of svg.querySelectorAll("#map text")) {
    if (t.closest('[aria-hidden="true"]')) continue;
    const c = t.cloneNode(true); c.querySelectorAll("title").forEach((x) => x.remove());
    const say = c.textContent.replace(/\\s+/g, " ").trim().toUpperCase(); if (!say || /^[\\d\\s.,]+$/.test(say) || say === "N") continue;
    const s = getComputedStyle(t), raw = [...t.childNodes].filter((n) => n.nodeName !== "title").map((n) => n.textContent).join(""), M = t.getScreenCTM(), quads = [], wide = [], e = s.stroke === "none" ? 0 : parseFloat(s.strokeWidth) / 2; pen.font = s.fontStyle + " " + s.fontWeight + " " + s.fontSize + " " + s.fontFamily;
    for (let i = 0; i < t.getNumberOfChars(); i++) {
      const ch = raw[i]; if (!ch || !ch.trim()) continue;
      const a = t.getStartPositionOfChar(i), r = (t.getRotationOfChar(i) * Math.PI) / 180, m = pen.measureText(ch), cos = Math.cos(r), sin = Math.sin(r);
      const box = (g) => [[-m.actualBoundingBoxLeft - g, -m.actualBoundingBoxAscent - g], [m.actualBoundingBoxRight + g, -m.actualBoundingBoxAscent - g], [m.actualBoundingBoxRight + g, m.actualBoundingBoxDescent + g], [-m.actualBoundingBoxLeft - g, m.actualBoundingBoxDescent + g]].map(([dx, dy]) => { const x = a.x + dx * cos - dy * sin, y = a.y + dx * sin + dy * cos; return [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f]; });
      quads.push(box(0)); wide.push(box(e));
    }
    if (!quads.length) continue;
    const letters = quads.map((q) => [0.1, 0.3, 0.5, 0.7, 0.9].flatMap((u) => [0.04, 0.27, 0.5, 0.73, 0.96].map((v) => [0, 1].map((k) => (q[0][k] * (1 - u) + q[1][k] * u) * (1 - v) + (q[3][k] * (1 - u) + q[2][k] * u) * v))));
    const xs = wide.flat().map((p) => p[0]), ys = wide.flat().map((p) => p[1]);
    names.push({ t: say, layer: (t.closest('g[id^="layer-"]') || { id: "" }).id.slice(6), wide, letters, b: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] });
  }
  const inBox = (p, b) => p[0] >= b.x && p[0] <= b.x + b.w && p[1] >= b.y && p[1] <= b.y + b.h, inQuad = (p, q) => { let c = false; for (let i = 0, j = 3; i < 4; j = i++) { const [xi, yi] = q[i], [xj, yj] = q[j]; if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c; } return c; };
  const shut = (n, f) => n.letters.filter((l) => l.filter(f).length * 2 >= l.length).length;
  return JSON.stringify(names.map((n, i) => {
    const over = names.filter((m, j) => j > i && m.b[0] <= n.b[2] && m.b[2] >= n.b[0] && m.b[1] <= n.b[3] && m.b[3] >= n.b[1]);
    return { t: n.t, layer: n.layer, at: [(n.b[0] + n.b[2]) / 2, (n.b[1] + n.b[3]) / 2].map((v) => +v.toFixed(1)), of: n.letters.length, panel: shut(n, (p) => panels.some((b) => inBox(p, b))), over: over.length ? shut(n, (p) => over.some((m) => m.wide.some((q) => inQuad(p, q)))) : 0, by: over.filter((m) => shut(n, (p) => m.wide.some((q) => inQuad(p, q))) > 0).map((m) => m.t) };
  }));
}`;

/** Its letters, and how many of them a panel covers, and how many the names drawn after it. */
type Name = { readonly t: string; readonly layer: string; readonly at: [number, number]; readonly of: number; readonly panel: number; readonly over: number; readonly by: ReadonlyArray<string> };
type Row = Omit<Job, "sheets"> & { readonly names: Record<string, Name[]>; readonly places: Record<string, ReadonlyArray<Place>> };
const [mode, kind, a, b] = process.argv.slice(2);
if (mode === "plan") {
  mkdirSync(DIR, { recursive: true });
  const file = `${DIR}/${kind}-${a!.padStart(3, "0")}.jobs`;
  writeFileSync(file, "");
  for (let seed = +a!; seed <= +b!; seed++) {
    const whole = generateWorld(defaultRecipe(seed));
    if (kind === "world") { appendFileSync(file, `${JSON.stringify(job(whole, { kind: "world", seed, band: 0, at: "" }))}\n`); continue; }
    if (kind === "antique") { appendFileSync(file, `${JSON.stringify(antiqueJob(whole, seed))}\n`); continue; }
    const great = new Set(whole.realms.seats);
    for (let band = 1; band < LOD_BANDS.length; band++) {
      const met = new Set<string>(), size = LOD_BANDS[band]!.sizeUV;
      whole.settlements.forEach((s, i) => {
        if (s.kind !== "capital" && s.kind !== "town" && !great.has(i)) return;
        const q = quantizeCenter(s.x / (whole.elev.w - 1), s.y / (whole.elev.h - 1), size), win = lodWindowFor(q.cx, q.cy, size), id = JSON.stringify(win);
        if (met.has(id)) return;
        met.add(id);
        appendFileSync(file, `${JSON.stringify(job(generateRegionWorld(whole, { window: win, gridW: LOD_BANDS[band]!.gridW, gridH: LOD_BANDS[band]!.gridH, title: regionTitle(whole, win), detail: true }), { kind: "close", seed, band, at: `${q.cx} ${q.cy}` }))}\n`);
      });
    }
  }
} else if (mode === "read") {
  const [PORT, DPORT] = await freePorts(), consoleErrors: string[] = [], http4xx: string[] = [];
  const page = await start({ browser: findBrowser()!, SITE: DIR, OUT: DIR, PORT: PORT!, DPORT: DPORT!, PAGE: "about:blank", results: [], consoleErrors, http4xx, skippedGroups: [], skippedChecks: [] });
  await page.send("Emulation.setDeviceMetricsOverride", { width: 1500, height: 1158, deviceScaleFactor: 1, mobile: false });
  rmSync(`${DIR}/read.jsonl`, { force: true });
  for (const f of readdirSync(DIR).filter((q) => q.endsWith(".jobs")).sort()) for (const line of readFileSync(`${DIR}/${f}`, "utf8").trim().split("\n")) {
    const { sheets, ...meta } = JSON.parse(line) as Job, names: Record<string, Name[]> = {}, places: Record<string, ReadonlyArray<Place>> = {};
    for (const [k, s] of Object.entries(sheets)) { names[k] = JSON.parse(await page.evaluate<string>(`(${MEASURE})(${JSON.stringify(s.svg)}, ${JSON.stringify(s.panels)})`)) as Name[]; if (k !== "today") places[k] = s.places; }
    appendFileSync(`${DIR}/read.jsonl`, `${JSON.stringify({ ...meta, names, places } satisfies Row)}\n`);
  }
  if (consoleErrors.length) console.log("errors", consoleErrors.slice(0, 5));
  cleanup(); process.exit(0);
} else {
  const rows = readFileSync(`${DIR}/read.jsonl`, "utf8").trim().split("\n").map((l) => JSON.parse(l) as Row).sort((p, q) => p.seed - q.seed || p.band - q.band), out: string[] = [], json: Record<string, unknown> = {};
  const far = (p: Name, q: Name): number => Math.hypot(p.at[0] - q.at[0], p.at[1] - q.at[1]), read = (n: Name): boolean => n.panel === 0 && n.over === 0;
  /** Each of today's names with the same name on the new sheet, the nearest first where a name is printed twice. */
  const pairs = (r: Row, way: string): Array<{ was: Name; now: Name | null }> => { const left = [...r.names[way]!]; return r.names["today"]!.map((was) => { const now = left.filter((m) => m.t === was.t).sort((p, q) => far(p, was) - far(q, was))[0] ?? null; if (now) left.splice(left.indexOf(now), 1); return { was, now }; }); };
  const where = (r: Row): string => `chart ${r.seed}${r.band ? ` depth ${r.band} at ${r.at}` : ""}`, list = (l: string[]): string => `${l.length}${l.length ? `: ${l.join("; ")}` : ""}`;
  for (const [k, head] of [["world", "whole maps"], ["close", "close-ups"], ["antique", "today's own maps in the new pictures"]] as const) for (const way of k === "world" ? WAYS : k === "close" ? WAYS.slice(0, 2) : ANTIQUE) {
    const of = rows.filter((r) => r.kind === k), all = of.flatMap((r) => pairs(r, way).map((p) => ({ r, ...p }))), say = (l: typeof all, f: (n: Name) => string): string[] => l.map(({ r, was, now }) => `${where(r)} ${was.t}${now ? f(now) : ""}`), half = (n: Name): boolean => n.panel * 2 >= n.of;
    const gone = all.filter((p) => !p.now), whole = all.filter((p) => p.now && p.now.panel === p.now.of && p.was.panel < p.was.of), most = all.filter((p) => p.now && half(p.now) && p.now.panel < p.now.of && !half(p.was)), some = all.filter((p) => p.now && p.now.panel > 0 && !half(p.now) && p.was.panel === 0);
    const over = all.filter((p) => p.now && p.now.panel === 0 && p.now.over > 0 && read(p.was)).sort((p, q) => q.now!.over / q.now!.of - p.now!.over / p.now!.of), blot = over.filter((p) => p.now!.over * 2 >= p.now!.of), worse = all.filter((p) => p.now && p.now.panel === 0 && p.now.over > p.was.over && p.was.over > 0), clean = all.filter((p) => read(p.was));
    /** A place whose picture or name the new panels, where they stand, half cover, and whose name today's map prints clear of its own. */
    const moves = way !== "home" ? [] : of.flatMap((r) => { const p = new Map(pairs(r, way).map((q) => [q.was.t, q] as const)); return r.places[way]!.flatMap((s) => { const q = p.get(s.name); return q && q.was.panel === 0 && (s.under >= 0.5 || !q.now || half(q.now)) ? [{ r, s, today: r.todays.find((t) => t.name === s.name)!.under }] : []; }); });
    const nMoves = new Set(moves.map((m) => where(m.r))).size, both = moves.filter((m) => m.today >= 0.5);
    json[`${k} ${way}`] = { sheets: of.length, clear: clean.length, gone: gone.map((p) => `${p.r.seed} ${p.was.t}`), whole: whole.map((p) => `${p.r.seed} ${p.was.t}`), most: most.map((p) => `${p.r.seed} ${p.was.t}`), some: some.map((p) => `${p.r.seed} ${p.was.t}`), over: over.map((p) => `${p.r.seed} ${p.was.t}`), blot: blot.map((p) => `${p.r.seed} ${p.was.t}`), moves: moves.map((m) => `${m.r.seed} ${m.s.name}`), moveSheets: nMoves };
    out.push(`${head}, ${of.length}, ${{ home: "panels where they stand", move: "panels moved off", none: "no key", stay: "names that move", fall: "names where they fall" }[way]}`, `  not printed, and today's prints them: ${list(say(gone, () => ""))}`, `  printed wholly under a panel, every letter: ${list(say(whole, () => ""))}`, `  half their letters or more under a panel, and not on today's: ${list(say(most, (n) => ` ${n.panel} of ${n.of}`))}`, `  fewer than half, one or more, where today's has none: ${list(say(some, (n) => ` ${n.panel} of ${n.of}`))}`,
      `  of the ${clean.length} names today's map prints with every letter clear, printed over by another name, one letter or more: ${list(say(over, (n) => ` ${n.over} of ${n.of} by ${n.by.join(", ")}`))}`, `    of those, half their letters or more: ${list(say(blot, () => ""))}`, `  printed over on today's map too, and worse here: ${list(say(worse, (n) => ` ${n.over} of ${n.of} by ${n.by.join(", ")}`))}`);
    if (k === "close") { const met = of.filter((r) => r.rose[way]!.length > 0); out.push(`  a panel lies on the compass: ${list(met.map((r) => `${where(r)}, the ${r.rose[way]!.join(" and the ")}`))}`); }
    if (way === "home") out.push(`  a panel would move, if it may not cover a place whose name today's map prints clear, half or more of its picture or of its name: on ${nMoves} sheets, for ${moves.length} places${k === "world" ? `: ${moves.map((m) => `${where(m.r)} ${m.s.name} (${m.s.kind}, ${Math.round(100 * m.s.under)} in 100 of its picture, ${Math.round(100 * m.today)} under today's)`).join("; ")}` : ""}; ${both.length} of those places lie half or more under today's panel already, their names clear of it`);
  }
  const own = (k: string): string => { const of = rows.filter((r) => r.kind === k).flatMap((r) => r.names["today"]!); return `${of.filter((n) => n.over > 0).length} printed over by another by a letter or more, ${of.filter((n) => n.over * 2 >= n.of).length} by half; ${of.filter((n) => n.panel > 0).length} with a letter or more under a panel`; };
  out.push(`today's own whole maps: ${own("world")}`, `today's own close-ups: ${own("close")}`);
  writeFileSync(`${OUT}/data/clear.txt`, `${out.join("\n")}\n`); writeFileSync(`${OUT}/data/clear.json`, JSON.stringify(json, null, 1));
  console.log(out.join("\n"));
}
