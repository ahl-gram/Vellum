// Issue #1616, question 1 and question 6: how much of each mark can be told from the land it stands on, at the size the Explorer shows a sheet. node out/1616-second/probe/seen.ts ; writes data/seen.txt and data/seen.json.
// Each sheet is shot twice, with its marks and with them taken out, so a mark is read against the very ground beneath it and not against land beside it. A dot counts as seen when the two shots differ there by 1.5 to 1 or more in lightness. The reeds are read the same way over the whole sheet and shared out among the tufts. Panels are moved off, so that no mark is read half covered; "under" reads the covered places of question 6's second choice beneath their thinned panel, and the same places with the panel out of the way.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { DEEPEST } from "../mock/charts-list.ts";
import { DRESSES, type DressId } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT, PX } from "../mock/out-root.ts";
import { covered, type PanelWay } from "../mock/panels.ts";
import { pictureFor, planSheet, sheetSvg, type SheetPlan } from "../mock/sheet.ts";
import { closeUp, ENVIRONS, worldOf, type Place } from "../mock/worlds.ts";
import { HEIGHT } from "./shots.ts";

const TREE = PX.replace(/\/out\/1616-second-px$/, ""), DIR = `${PX}/seen`, DRESSED = ["brush", "pen", "first"] as const satisfies ReadonlyArray<DressId>;
mkdirSync(DIR, { recursive: true });
type Sheet = { readonly id: string; readonly plan: SheetPlan; readonly w: number };
const page = (name: string, svg: string, w: number): void => writeFileSync(`${DIR}/${name}.html`, `<!doctype html><html lang="en"><meta charset="utf-8"><title>${name}</title><link rel="icon" href="data:,"><style>html,body{margin:0;background:#000;overflow:hidden}svg{display:block}</style><body>${svg.replace(/width="\d+" height="\d+"/, `width="${w}" height="${(w * HEIGHT) / 1500}"`)}</body></html>`);
const list: Array<{ name: string; w: number; script?: string }> = [];
const sheet = (id: string, at: number | Place, dress: DressId, panels: PanelWay, w: number, reeds = false): Sheet => {
  const world = typeof at === "number" ? worldOf(at) : closeUp(at).world, zoom = typeof at === "number" ? 1 : at.zoom, o = { dress: DRESSES[dress], key: "vellum", panels, zoom, ...(dress === "first" ? { rule: "seek" as const } : {}) } as const, plan = planSheet(world, LOOKS.deep, o);
  page(id, sheetSvg(plan, pictureFor(plan)), w); list.push({ name: id, w }, { name: `${id}#bare`, w, script: `document.querySelectorAll("g.settlement > *").forEach(e=>e.style.display="none")` });
  if (reeds) { const none = planSheet(world, LOOKS.deep, { ...o, reeds: false }); page(`${id}-noreeds`, sheetSvg(none, pictureFor(none)), w); list.push({ name: `${id}-noreeds`, w }); }
  return { id, plan, w };
};
const PLAIN = 806, NEAR = 1500;
/** The same villages with the panels where they stand, to tell a village that cannot be seen from one that lies under the key. */
const covering = [34, 47, 61].flatMap((s) => (["brush", "pen"] as const).map((d) => ({ seed: s, d, sheet: sheet(`${s}-${d}-home`, s, d, "home", PLAIN) })));
const whole = DRESSED.flatMap((d) => [42, 34, 47, 61].filter((s) => s === 42 || d !== "first").map((s) => ({ seed: s, d, sheet: sheet(`${s}-${d}`, s, d, "move", PLAIN, s === 42) }))), deep = DRESSED.map((d) => ({ d, sheet: sheet(`deepest-${d}`, DEEPEST, d, "move", PLAIN) }));
const UNDER: ReadonlyArray<readonly [string, number | Place, string[]]> = [["34-close", ENVIRONS["34-close"], ["Gor", "Tatgan"]], ["61", 61, ["Nairza"]], ["34", 34, ["Duugbalik", "Tengkebalik"]], ["42-deepest", DEEPEST, ["Toatarautani"]]];
const under = UNDER.map(([id, at, names]) => ({ id, names, thin: sheet(`${id}-thin`, at, "brush", "through", NEAR), clear: sheet(`${id}-clear`, at, "brush", "move", NEAR) }));
const worst = sheet("119-brush", 119, "brush", "move", NEAR), NAMES = `document.querySelectorAll("#map text").forEach(e=>e.style.display="none")`;
list.push({ name: "119-brush#nonames", w: NEAR, script: NAMES }, { name: "119-brush#neither", w: NEAR, script: `${NAMES};document.querySelectorAll("g.settlement > *").forEach(e=>e.style.display="none")` });
for (let i = 0; i < list.length; i += 6) {
  const res = await shootAll(list.slice(i, i + 6).map((l) => ({ url: `/out/1616-second-px/seen/${l.name.split("#")[0]!}.html`, width: l.w, height: Math.ceil((l.w * HEIGHT) / 1500), mobile: false, waitMs: 900, ...(l.script ? { script: l.script, scriptWaitMs: 250 } : {}), out: `${DIR}/${l.name.replace("#", "-")}.png` })), { site: TREE });
  if (res.some((r) => r.http4xx.length || r.consoleErrors.length)) throw new Error("a shot failed");
}
type Pixels = { readonly w: number; readonly h: number; readonly b: Buffer };
const pixels = (name: string, w: number): Pixels => ({ w, h: Math.ceil((w * HEIGHT) / 1500), b: execFileSync("magick", [`${DIR}/${name}.png`, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 }) });
const lin = (v: number): number => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4), light = (p: Pixels, i: number): number => 0.2126 * lin(p.b[i * 3]!) + 0.7152 * lin(p.b[i * 3 + 1]!) + 0.0722 * lin(p.b[i * 3 + 2]!);
/** Dots in a box where the two shots differ at all, by 1.5 to 1, and the greatest difference among them. */
function seen(a: Pixels, b: Pixels, box: { x: number; y: number; w: number; h: number }, pad = 2): { touched: number; at15: number; most: number } {
  const k = a.w / 1500, x0 = Math.max(0, Math.floor(box.x * k) - pad), y0 = Math.max(0, Math.floor(box.y * k) - pad), x1 = Math.min(a.w, Math.ceil((box.x + box.w) * k) + pad), y1 = Math.min(a.h, Math.ceil((box.y + box.h) * k) + pad); let touched = 0, at15 = 0, most = 1;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = y * a.w + x; if (Math.max(...[0, 1, 2].map((c) => Math.abs(a.b[i * 3 + c]! - b.b[i * 3 + c]!))) <= 6) continue; touched++; const p = light(a, i), q = light(b, i), r = (Math.max(p, q) + 0.05) / (Math.min(p, q) + 0.05); if (r >= 1.5) at15++; most = Math.max(most, r); }
  return { touched, at15, most: +most.toFixed(2) };
}
const mid = (v: number[]): number => [...v].sort((a, b) => a - b)[v.length >> 1] ?? 0, SAY = { brush: "painterly", pen: "inked", first: "first sitting's" } as const;
type Mark = { name: string; kind: string; at15: number; most: number };
const marksOf = (s: Sheet): Mark[] => { const a = pixels(s.id, s.w), b = pixels(`${s.id}-bare`, s.w); return s.plan.seats.flatMap((q) => { const r = seen(a, b, q.box); return r.touched ? [{ name: q.name, kind: q.tier === "seat" ? "seat" : q.kind, at15: r.at15, most: r.most }] : []; }); };
const lines: string[] = [], keep: Record<string, unknown> = {};
const tell = (head: string, sets: ReadonlyArray<readonly [string, Mark[]]>, kinds: string[]): void => { lines.push(head); for (const kind of kinds) lines.push(`  ${kind}: ${sets.map(([d, m]) => { const v = m.filter((q) => q.kind === kind), worst = [...v].sort((a, b) => a.at15 - b.at15)[0]; return v.length ? `${d} ${mid(v.map((q) => q.at15))} (of ${v.length}, the least ${worst!.at15}, ${worst!.name})` : `${d} none`; }).join("; ")}`); };
const byDress = (rows: ReadonlyArray<{ d: DressId; sheet: Sheet }>): Array<readonly [string, Mark[]]> => DRESSED.map((d) => [SAY[d], rows.filter((r) => r.d === d).flatMap((r) => marksOf(r.sheet))] as const);
const on42 = byDress(whole.filter((r) => r.seed === 42)), onDeep = byDress(deep);
tell(`Dots of the middling mark seen at ${PLAIN} across, chart 42 whole`, on42, ["capital", "seat", "town", "village", "ruin"]); tell("The same on its deepest close-up", onDeep, ["capital", "seat", "town", "village", "hamlet", "farmstead", "mill", "ruin"]);
keep["map"] = Object.fromEntries(on42); keep["deepest"] = Object.fromEntries(onDeep);
const others: Record<string, Record<string, Mark[]>> = {};
for (const d of ["brush", "pen"] as const) for (const r of whole.filter((q) => q.d === d && q.seed !== 42)) (others[SAY[d]] ??= {})[r.seed] = marksOf(r.sheet).filter((m) => m.kind === "village");
for (const [d, bySeed] of Object.entries(others)) lines.push(`villages, ${d}: ${Object.entries(bySeed).map(([s, v]) => `chart ${s}, ${v.length} of them, middling ${mid(v.map((m) => m.at15))} dots, ${v.filter((m) => m.at15 === 0).length} with no dot at 1.5 to 1${v.some((m) => m.at15 < 3) ? ` (under three: ${v.filter((m) => m.at15 < 3).map((m) => `${m.name} ${m.at15}, at most ${m.most}`).join(", ")})` : `, the least ${Math.min(...v.map((m) => m.at15))}`}`).join("; ")}`);
keep["villages"] = others;
const standing: Record<string, number> = {};
for (const r of covering) { const p = r.sheet.plan, shown = new Map(marksOf(r.sheet).map((m) => [m.name, m.at15] as const)), all = p.seats.filter((q) => q.kind === "village").map((q) => ({ name: q.name, at15: shown.get(q.name) ?? 0 })), none = all.filter((m) => m.at15 < 4); standing[SAY[r.d]] = Math.min(standing[SAY[r.d]] ?? 99, ...all.map((m) => m.at15)); lines.push(`panels where they stand, chart ${r.seed}, ${SAY[r.d]}: ${none.map((m) => { const s = p.seats.find((q) => q.name === m.name)!; return `${m.name} ${m.at15} dots, ${Math.round(100 * Math.max(...p.panels.map((b) => covered(s, b))))} in 100 of it under a panel`; }).join("; ") || "no village under four dots"}`); }
keep["standing"] = standing;
/** How far two kinds differ in outline on their own ground: the dots each changes strongly, slid over one another to their best agreement, and the share of all of them that only one has. The middling pair of chart 42's own. */
const outline = (a: Pixels, b: Pixels, box: { x: number; y: number; w: number; h: number }): Array<[number, number]> => { const k = a.w / 1500, out: Array<[number, number]> = []; for (let y = Math.floor(box.y * k) - 2; y < Math.ceil((box.y + box.h) * k) + 2; y++) for (let x = Math.floor(box.x * k) - 2; x < Math.ceil((box.x + box.w) * k) + 2; x++) { const i = y * a.w + x; if (Math.max(...[0, 1, 2].map((c) => Math.abs(a.b[i * 3 + c]! - b.b[i * 3 + c]!))) > 24) out.push([x, y]); } const x0 = Math.min(...out.map((p) => p[0])), y0 = Math.min(...out.map((p) => p[1])); return out.map(([x, y]) => [x - x0, y - y0]); };
const differ = (a: Array<[number, number]>, b: Array<[number, number]>): number => { const s = new Set(a.map(String)); let best = 1; for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) { const both = b.filter(([x, y]) => s.has(`${x + dx},${y + dy}`)).length; best = Math.min(best, 1 - both / (a.length + b.length - both)); } return Math.round(best * 100); };
const PAIRS = [["seat", "town", "map"], ["village", "ruin", "map"], ["hamlet", "farmstead", "deepest"], ["hamlet", "mill", "deepest"], ["farmstead", "mill", "deepest"]] as const;
const apart = Object.fromEntries(PAIRS.map(([x, y, where]) => [`${x} and ${y}`, Object.fromEntries(DRESSED.map((d) => { const r = where === "map" ? whole.find((q) => q.seed === 42 && q.d === d)!.sheet : deep.find((q) => q.d === d)!.sheet, a = pixels(r.id, PLAIN), b = pixels(`${r.id}-bare`, PLAIN), of = (t: string) => r.plan.seats.filter((q) => (t === "ruin" ? q.kind === t : q.tier === t && q.kind !== "ruin")).map((q) => outline(a, b, q.box)).filter((o) => o.length > 0); return [SAY[d], mid(of(x).flatMap((p) => of(y).map((q) => differ(p, q))))]; }))]));
for (const [pair, v] of Object.entries(apart)) lines.push(`${pair}, chart 42 on its painted ground at ${PLAIN} across, parts in 100 of their outlines that differ: ${Object.entries(v).map(([d, n]) => `${d} ${n}`).join("; ")}`);
keep["apart"] = apart; keep["seatTown"] = apart["seat and town"];
const reeds = Object.fromEntries(DRESSED.map((d) => { const a = pixels(`42-${d}`, PLAIN), b = pixels(`42-${d}-noreeds`, PLAIN), n = whole.find((r) => r.seed === 42 && r.d === "brush")!.sheet.plan.reeds.length, r = seen(a, b, { x: 0, y: 0, w: 1500, h: HEIGHT }, 0); return [SAY[d], { tufts: n, each: +(r.at15 / n).toFixed(1) }]; }));
lines.push(`reeds, dots seen per tuft, chart 42: ${Object.entries(reeds).map(([d, r]) => `${d} ${r.each} over ${r.tufts} tufts`).join("; ")}`); keep["reeds"] = reeds;
const hid = under.flatMap((u) => { const t = [pixels(u.thin.id, NEAR), pixels(`${u.thin.id}-bare`, NEAR)] as const, c = [pixels(u.clear.id, NEAR), pixels(`${u.clear.id}-bare`, NEAR)] as const; return u.names.map((name) => { const s = u.thin.plan.seats.find((q) => q.name === name)!, over = [...u.thin.plan.panels].sort((x, y) => covered(s, y) - covered(s, x))[0]!, x = Math.max(s.box.x, over.x), y = Math.max(s.box.y, over.y), box = { x, y, w: Math.min(s.box.x + s.box.w, over.x + over.w) - x, h: Math.min(s.box.y + s.box.h, over.y + over.h) - y }, a = seen(...t, box, 0), b = seen(...c, box, 0); return { sheet: u.id, name, thin: a.at15, clear: b.at15, most: a.most, share: Math.round((100 * a.at15) / b.at15), covered: Math.round(100 * covered(s, over)) }; }); });
for (const h of hid) lines.push(`under a thinned panel, ${h.sheet}, ${h.name}, ${h.covered} in 100 of it covered: in that part ${h.thin} dots seen of the ${h.clear} seen with the panel off it (${h.share} in 100), the strongest at ${h.most} to 1, at ${NEAR} across`); keep["under"] = hid;
{ /** Of the dots Naimnaa's picture changes on its land, how many the river's name changes again. */
  const a = pixels(worst.id, NEAR), neither = pixels(`${worst.id}-neither`, NEAR), noNames = pixels(`${worst.id}-nonames`, NEAR), q = worst.plan.seats.find((s) => s.name === "Naimnaa")!.box, k = NEAR / 1500, far = (p: Pixels, r: Pixels, i: number): boolean => Math.max(...[0, 1, 2].map((c) => Math.abs(p.b[i * 3 + c]! - r.b[i * 3 + c]!))) > 24; let own = 0, lost = 0;
  for (let y = Math.floor(q.y * k); y < (q.y + q.h) * k; y++) for (let x = Math.floor(q.x * k); x < (q.x + q.w) * k; x++) { const i = y * NEAR + x; if (!far(noNames, neither, i)) continue; own++; if (far(a, noNames, i)) lost++; }
  lines.push(`the picture of Naimnaa, chart 119: ${lost} of its ${own} dots lie under a name's letters or their edge (${Math.round((100 * lost) / own)} in 100), at ${NEAR} across`); keep["naimnaa"] = Math.round((100 * lost) / own); }
writeFileSync(`${OUT}/data/seen.txt`, `${lines.join("\n")}\n`); writeFileSync(`${OUT}/data/seen.json`, JSON.stringify(keep, null, 1)); console.log(lines.join("\n"));
