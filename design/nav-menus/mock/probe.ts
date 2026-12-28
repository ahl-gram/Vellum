// Issue #1351 round: what every still is measured by, read in the page the still was taken of, so a figure always belongs to its picture. The nav's right edge, the corner's gap and the ink overlaps are read the way Issue #1251's probe read them, so the numbers compare.
export const PROBE = `JSON.stringify((() => {
  const n2 = (v) => Math.round(v * 100) / 100;
  const box = (b) => ({ l: n2(b.left), t: n2(b.top), r: n2(b.right), b: n2(b.bottom), w: n2(b.right - b.left), h: n2(b.bottom - b.top) });
  const R = (e) => (e ? box(e.getBoundingClientRect()) : null);
  const seen = (e) => { const c = getComputedStyle(e); const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && c.visibility !== "hidden" && c.display !== "none" && +c.opacity > 0.05; };
  const inkOf = (e) => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()].filter((q) => q.width > 0 && q.height > 0); };
  const hit = (a, b) => { const x = Math.min(a.right, b.right) - Math.max(a.left, b.left); const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); return x > 0 && y > 0 ? { x: n2(x), y: n2(y) } : null; };
  const words = (e) => (e.textContent || e.getAttribute("aria-label") || e.id || e.tagName).replace(/\\s+/g, " ").trim().slice(0, 32);
  const head = document.querySelector("header.chrome");
  const nav = head.querySelector("nav.rooms");
  const names = [...nav.querySelectorAll(":scope > a, :scope > span[aria-current], :scope > details > summary")];
  const nameInk = names.map((e) => { const spans = [...e.querySelectorAll("span")].filter(seen); const q = (spans.length ? spans : [e]).flatMap(inkOf); return { n: words(spans.length ? spans[0] : e), left: Math.min(...q.map((k) => k.left)), right: Math.max(...q.map((k) => k.right)), top: Math.min(...q.map((k) => k.top)), bottom: Math.max(...q.map((k) => k.bottom)) }; });
  const last = names[names.length - 1].getBoundingClientRect();
  const lines = { wordmark: head.querySelector(".wordmark a"), motto: head.querySelector(".tagline"), names: null, trail: head.querySelector(".where nav.trail"), chartPress: head.querySelector(".atelier-press"), also: head.querySelector(".also"), primerPress: head.querySelector(".primer-press a") };
  const right = {}; for (const [k, e] of Object.entries(lines)) if (e && seen(e)) right[k] = n2(Math.max(...inkOf(e).map((q) => q.right))); right.names = n2(last.right);
  const corner = document.querySelector(".corner.tr.folio-room");
  const seedForm = document.querySelector("#seed-form");
  const cornerInk = []; const walk = (e) => { for (const c of e.children) { if (["INPUT", "SELECT", "BUTTON"].includes(c.tagName)) { if (seen(c)) cornerInk.push({ n: c.id || words(c), b: c.getBoundingClientRect() }); } else walk(c); } for (const t of e.childNodes) if (t.nodeType === 3 && t.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(t); for (const q of g.getClientRects()) if (q.width > 0) cornerInk.push({ n: t.textContent.trim().slice(0, 24), b: q }); } };
  const opposite = corner || seedForm; if (opposite) walk(opposite);
  const underCorner = []; for (const l of nameInk) for (const k of cornerInk) { const o = hit(l, k.b); if (o) underCorner.push({ name: l.n, over: k.n, ...o }); }
  const slip = [...document.querySelectorAll("aside.slip, .slip")].find((s) => seen(s));
  let frame = null;
  if (slip) { const s = getComputedStyle(slip); const o = parseFloat(s.outlineOffset || "0") + parseFloat(s.outlineWidth || "0"); const b = slip.getBoundingClientRect(); frame = { left: b.left - o, top: b.top - o, right: b.right + o, bottom: b.bottom + o }; }
  const pastFrame = frame ? nameInk.filter((l) => l.right > frame.left).map((l) => ({ name: l.n, past: n2(l.right - frame.left), onto: n2(l.bottom - frame.top) })) : [];
  const open = head.querySelector("details[open]");
  const panelEl = open ? open.querySelector(".menu-sheet, .atelier") : null;
  let panel = null;
  if (panelEl) {
    const p = panelEl.getBoundingClientRect();
    const rows = [...panelEl.querySelectorAll("a")];
    const at = (e) => { const t = e.querySelector ? e.querySelector("text") : null; const r = (t || e).getBoundingClientRect(); return document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); };
    const dead = rows.filter((e) => { const x = at(e); return !(x && (e === x || e.contains(x))); }).map(words);
    const pieces = { trail: head.querySelector(".where"), primerPress: head.querySelector(".primer-press"), note: head.querySelector(".primer-slip"), corner: opposite, slip: slip, legend: document.querySelector(".legend, .lf-legend"), glass: document.querySelector(".corner.br"), folio: document.querySelector(".corner.bl"), chart: document.querySelector("#map > svg, #pr-preview svg, #wr-chart svg, .rf-chart svg, #sheet svg, #pp-plate, #rb-plate, #pf-sheet svg, #lf-sheet") };
    const over = {}; for (const [k, e] of Object.entries(pieces)) if (e && seen(e)) { const o = hit(p, k === "slip" && frame ? frame : e.getBoundingClientRect()); if (o) over[k] = { ...o, share: n2((100 * o.x * o.y) / (e.getBoundingClientRect().width * e.getBoundingClientRect().height)) }; }
    const onCornerInk = cornerInk.map((k) => ({ n: k.n, o: hit(p, k.b) })).filter((k) => k.o).map((k) => ({ ink: k.n, x: k.o.x, y: k.o.y }));
    const covered = [...document.querySelectorAll("a, button, input, select, summary")].filter((e) => !panelEl.contains(e) && seen(e) && !e.closest("details:not([open])")).filter((e) => { const r = e.getBoundingClientRect(); const x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2; return x > p.left && x < p.right && y > p.top && y < p.bottom; }).map(words);
    const heights = rows.filter((e) => !e.closest("svg")).map((e) => n2(e.getBoundingClientRect().height));
    panel = { name: words(open.querySelector("summary")), box: box(p), cutRight: n2(Math.max(0, p.right - document.documentElement.clientWidth)), cutFoot: n2(Math.max(0, p.bottom - innerHeight)), rows: rows.length, rowHeight: heights.length ? [Math.min(...heights), Math.max(...heights)] : null, deadRows: dead, over, onCornerInk, covers: covered };
  }
  const active = document.activeElement;
  const svg = document.querySelector("#map svg, #pr-preview svg, #wr-chart svg, .rf-chart svg, #sheet svg, #lf-sheet svg, #rb-plate, #pp-plate");
  const no = [...document.querySelectorAll("svg text")].map((t) => t.textContent).find((t) => /CHART\\s*№/.test(t || ""));
  const marks = [...document.querySelectorAll('[aria-current="page"]')].map((e) => (e.closest("nav.trail") ? "trail: " : "names: ") + words(e));
  return { w: innerWidth, h: innerHeight, scrollW: document.documentElement.scrollWidth, status: (document.querySelector("#status") || {}).textContent || "", title: (document.querySelector("#folio-title") || {}).textContent || "", chartNo: no || "", names: nameInk.map((l) => l.n), navRight: n2(last.right), navFoot: n2(Math.max(...nameInk.map((l) => l.bottom))), navLines: new Set(names.map((e) => Math.round(e.getBoundingClientRect().top))).size, right, headBox: R(head), corner: R(opposite), cornerRows: corner ? new Set([...corner.querySelectorAll(".folio-controls > *")].filter(seen).map((e) => Math.round(e.getBoundingClientRect().top))).size : 0, gap: opposite ? n2(opposite.getBoundingClientRect().left - head.getBoundingClientRect().right) : null, namesGap: opposite ? n2(opposite.getBoundingClientRect().left - last.right) : null, underCorner, frame: frame ? box(frame) : null, pastFrame, chart: svg ? R(svg) : null, panel, marks, focus: active && active !== document.body ? { on: words(active), visible: active.matches(":focus-visible") } : null };
})())`;
