import type { makeSettle } from "../../support/settle.ts";
import type { Payload, Point, SuiteContext } from "../../types.ts";
import { NARROW_SEED } from "./reads.ts";
import { mouseDown, mouseMove, mouseUp, sendClick, sendKey, sendTouch } from "../../support/input.ts";
import { bounce } from "../../support/nav.ts";
import { explorerUp } from "../../support/explorer.ts";
import { withFonts } from "../../support/fonts.ts";

type Settle = ReturnType<typeof makeSettle>;
type HoldKit = SuiteContext & { settle: Settle };
type Mark = Point & { idx: number; name: string };
type Card = {
  shown: boolean;
  name: string | null;
  pinned: boolean;
  rest: boolean;
  left: number;
  top: number;
  right: number;
  bottom: number;
  link: Point | null;
};

// Issue #750 measured at Alex's floor of 1024 (ruling of 2026-10-04): it is where the defects are worst, 5 of 26 centre presses on this seed opening a neighbour against 3 at 1280.
const DESK = { width: 1024, height: 768 };
export const MARKS: Payload<Mark[]> =
  `[...document.querySelectorAll(".place-overlay .place-hit")].map((h) => { const b = h.getBoundingClientRect(); return { idx: Number(h.dataset.idx), name: (h.getAttribute("aria-label") || "").split(", ")[0], x: b.x + b.width / 2, y: b.y + b.height / 2 }; })`;
const CARD: Payload<Card> = `(() => { const c = document.getElementById("place-card"); if (!c || c.hidden) return { shown: false, name: null, pinned: false, rest: false, left: 0, top: 0, right: 0, bottom: 0, link: null }; const r = c.getBoundingClientRect(); const i = c.querySelector(".pc-inner"); const a = i.getAnimations(); const l = c.querySelector(".pc-prospect"); const lr = l ? l.getBoundingClientRect() : null;
  return { shown: true, name: (c.querySelector(".pc-name") || {}).textContent, pinned: c.classList.contains("pinned"), rest: a.length > 0 && a.every((x) => x.playState === "finished"), left: r.left, top: r.top, right: r.right, bottom: r.bottom, link: lr ? { x: lr.x + lr.width / 2, y: lr.y + lr.height / 2 } : null }; })()`;
const CATCH: Payload<boolean> = `(() => { window.__p750 = null; window.__p750catch = (e) => { const a = e.target && e.target.closest && e.target.closest("a.pc-prospect"); if (a) { e.preventDefault(); window.__p750 = new URLSearchParams(new URL(a.getAttribute("href"), location.href).hash.slice(1)).get("i"); } }; document.addEventListener("click", window.__p750catch, true); return true; })()`;
const CAUGHT: Payload<string | null> =
  `(() => { document.removeEventListener("click", window.__p750catch, true); return window.__p750; })()`;
// Wiring, not the gesture under test: a real CDP Escape key wedged headless Brave on 2026-10-04 (Issue #750's measurements), so the reset dispatches the keydown the overlay listens for.
const RESET: Payload<boolean> = `(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); return document.getElementById("place-card").hidden; })()`;

async function pressPair({ send }: Pick<SuiteContext, "send">, p: Point, clickCount: number): Promise<void> {
  await sendClick(send, p.x, p.y, { clickCount });
}

export function holdKit(ctx: HoldKit) {
  const { evaluate, send, sleep, settle, waitReady, setTouch, PORT } = ctx;
  const move = (p: Point) => mouseMove(send, p.x, p.y);
  const press = async (p: Point, clickCount = 1) => {
    await pressPair({ send }, p, clickCount);
  };
  const tap = async (p: Point) => {
    await sendTouch(send, "touchStart", [{ x: p.x, y: p.y, id: 1 }]);
    await sendTouch(send, "touchEnd", []);
  };
  const card = () => evaluate(CARD);
  const atRest = (label: string) =>
    settle(CARD, (d, last) => d.shown && d.rest && !!last && last.top === d.top && last.left === d.left, label);
  const reset = async () => {
    await move({ x: 2, y: 2 });
    if (!(await evaluate(RESET))) throw new Error("the card did not close on reset");
  };
  const boot = async (touch: boolean) => {
    await send("Emulation.setDeviceMetricsOverride", { ...DESK, deviceScaleFactor: 1, mobile: touch });
    await setTouch(touch);
    await bounce(send, `http://127.0.0.1:${PORT}/explorer/#seed=${NARROW_SEED}&style=antique&legend=1&arms=0&beasts=0`);
    await explorerUp({ waitReady }, "the hold kit at 1024");
    const { read } = await settle(withFonts(MARKS), (d) => d.fonts === "loaded", "the hold kit's marks at 1024");
    return read;
  };
  const travel = async (from: Point, to: Point, pxPerMs: number) => {
    const len = Math.hypot(to.x - from.x, to.y - from.y),
      t0 = Date.now();
    for (;;) {
      const f = Math.min(1, ((Date.now() - t0) * pxPerMs) / len);
      await move({ x: from.x + (to.x - from.x) * f, y: from.y + (to.y - from.y) * f });
      if (f >= 1) return;
      await sleep(4);
    }
  };
  return { ...ctx, move, press, tap, card, atRest, reset, boot, travel };
}

type Kit = ReturnType<typeof holdKit>;

const crossesBox = (a: Point, b: Point, c: Point): boolean => {
  for (let i = 1; i < 100; i++) {
    const x = a.x + ((b.x - a.x) * i) / 100,
      y = a.y + ((b.y - a.y) * i) / 100;
    if (Math.abs(x - c.x) < 13 && Math.abs(y - c.y) < 13) return true;
  }
  return false;
};

async function reach(
  k: Kit,
  m: Mark,
  pinned: boolean,
  pace: number,
): Promise<{ took: string | null; arrived: string | null; gapPx: number }> {
  await k.reset();
  await k.move(m);
  if (pinned) await k.press(m);
  const c0 = await k.atRest(`P28 the card for ${m.name}`);
  if (!c0.link) throw new Error(`P28 ${m.name}'s card has no prospect link`);
  const gap = gapOf(m, c0.link, c0);
  // The harness sends a move about every 17 ms, 1.7 to 2.3 px at 0.1 px/ms (measured 2026-12-04 on the Mac harness browser), so the hand also stops in the middle of the gap, or a gap narrower than one step is crossed with no move in it.
  if (gap.mid) await k.travel(m, gap.mid, pace);
  await k.travel(gap.mid ?? m, c0.link, pace);
  const arrived = (await k.card()).name;
  await k.evaluate(CATCH);
  await k.press(c0.link);
  return { took: await k.evaluate(CAUGHT), arrived, gapPx: gap.px };
}

type Box = Pick<Card, "left" | "top" | "right" | "bottom">;
type Seen = Box & { idx: number; name: string | null; link: Point | null };
// Every town's card as focus shows it with its unfurl finished, in one read: the box and the link a hover at rest gives, to 0.002 px on all 26 towns of the seed (measured 2026-11-08 on the Mac harness browser), in milliseconds where 26 hovers took 12 s.
const SEEN: Payload<Seen[]> = `(() => { const out = [], card = document.getElementById("place-card");
  for (const h of document.querySelectorAll(".place-overlay .place-hit")) { h.focus(); if (card.hidden) continue; for (const a of card.getAnimations({ subtree: true })) a.finish();
    const c = card.getBoundingClientRect(), l = card.querySelector(".pc-prospect"), lr = l ? l.getBoundingClientRect() : null;
    out.push({ idx: Number(h.dataset.idx), name: (card.querySelector(".pc-name") || {}).textContent, left: c.left, top: c.top, right: c.right, bottom: c.bottom, link: lr ? { x: lr.x + lr.width / 2, y: lr.y + lr.height / 2 } : null }); h.blur(); }
  return out; })()`;

const gapOf = (m: Point, link: Point, c: Box): { px: number; mid: Point | null } => {
  let px = 0,
    first: Point | null = null,
    last: Point | null = null;
  const len = Math.hypot(link.x - m.x, link.y - m.y);
  for (let i = 0; i < 200; i++) {
    const x = m.x + ((link.x - m.x) * (i + 0.5)) / 200,
      y = m.y + ((link.y - m.y) * (i + 0.5)) / 200;
    const inBox = Math.abs(x - m.x) < 13 && Math.abs(y - m.y) < 13,
      inCard = x >= c.left && x <= c.right && y >= c.top && y <= c.bottom;
    if (inBox || inCard) continue;
    px += len / 200;
    first ??= { x, y };
    last = { x, y };
  }
  return { px, mid: first && last ? { x: (first.x + last.x) / 2, y: (first.y + last.y) / 2 } : null };
};

const outsideCrossing = (m: Mark, link: Point, c: Box, marks: Mark[]): boolean => {
  for (let i = 1; i < 100; i++) {
    const x = m.x + ((link.x - m.x) * i) / 100,
      y = m.y + ((link.y - m.y) * i) / 100;
    if (x >= c.left && x <= c.right && y >= c.top && y <= c.bottom) continue;
    if (marks.some((o) => o.idx !== m.idx && Math.abs(x - o.x) < 13 && Math.abs(y - o.y) < 13)) return true;
  }
  return false;
};

export async function p28Travel(k: Kit, marks: Mark[]): Promise<void> {
  const rows: string[] = [];
  let crossing = 0,
    widest = { m: marks[0]!, gap: -1 };
  const seen = await k.evaluate(SEEN);
  await k.reset();
  for (const m of marks) {
    const c = seen.find((s) => s.idx === m.idx);
    if (!c || !c.link || c.name !== m.name) continue;
    const link = c.link,
      gap = gapOf(m, link, c).px;
    if (gap > widest.gap && !outsideCrossing(m, link, c, marks)) widest = { m, gap };
    if (crossing === 1 || !marks.some((o) => o.idx !== m.idx && crossesBox(m, link, o))) continue;
    crossing++;
    for (const pinned of [false, true]) {
      const r = await reach(k, m, pinned, 1);
      if (r.took !== String(m.idx))
        rows.push(`${m.name}${pinned ? " pinned" : ""}: arrived on ${r.arrived}, press took ${r.took}`);
    }
  }
  const s = await reach(k, widest.m, false, 0.1);
  if (s.took !== String(widest.m.idx))
    rows.push(
      `${widest.m.name} at 0.1 px/ms over a ${s.gapPx.toFixed(1)}px gap: arrived on ${s.arrived}, press took ${s.took}`,
    );
  // Dynbryk's stretch, the slow witness on seed 4294967295 at 1024x768, reads 2.35 px on the Mac harness browser and 2.3 px on GitHub's runner in CI run 47350749631, each layout's margin over the witness's 0 (measured 2026-12-04).
  k.check(
    "P28 a reader's pointer travels from a town to its card's button across other towns, hovered or pinned, and the button opens that town (#750)",
    crossing === 1 && s.gapPx > 0 && rows.length === 0,
    JSON.stringify({
      crossingPathsTried: crossing,
      slowWitness: widest.m.name,
      gapPx: +s.gapPx.toFixed(1),
      failures: rows,
    }),
  );
}

export async function p29NearestTown(k: Kit, marks: Mark[]): Promise<void> {
  const wrong: string[] = [];
  for (const m of marks) {
    await k.reset();
    await k.move(m);
    await k.press(m);
    const c = await k.settle(CARD, (d) => d.shown, `P29 a press on ${m.name}`);
    if (c.name !== m.name || !c.pinned) wrong.push(`${m.name} -> ${c.name}${c.pinned ? "" : " (unpinned)"}`);
  }
  const covered = marks.filter((m) =>
    marks.some((o) => o.idx > m.idx && Math.abs(o.x - m.x) < 13 && Math.abs(o.y - m.y) < 13),
  );
  for (const m of covered) {
    await k.reset();
    await k.press(m);
    const c = await k.settle(CARD, (d) => d.shown, `P29 a press with no move on ${m.name}`);
    if (c.name !== m.name || !c.pinned)
      wrong.push(`${m.name} with no move first -> ${c.name}${c.pinned ? "" : " (unpinned)"}`);
  }
  k.check(
    "P29 a real press at every town's own centre opens and pins that town, never the neighbour whose box covers it, moved to first or not (#632)",
    marks.length > 20 && covered.length > 0 && wrong.length === 0,
    JSON.stringify({ towns: marks.length, covered: covered.map((m) => m.name), wrong }),
  );
}

async function p33DragFrom(k: Kit, b: Mark): Promise<void> {
  await k.move(b);
  await mouseDown(k.send, b.x, b.y);
  for (let i = 1; i <= 8; i++) await mouseMove(k.send, b.x + 5 * i, b.y + 3 * i, { buttons: 1 });
  await mouseUp(k.send, b.x + 40, b.y + 24);
}

export async function p33DragKeepsPin(k: Kit, marks: Mark[]): Promise<void> {
  const rows: string[] = [];
  let tried = 0;
  for (const a of marks) {
    if (tried === 3) break;
    await k.reset();
    await k.move(a);
    await k.press(a);
    const c = await k.atRest(`P33 ${a.name}`);
    if (!c.pinned || c.name !== a.name) continue;
    const b = marks.find(
      (o) => o.idx !== a.idx && !(o.x > c.left - 20 && o.x < c.right + 20 && o.y > c.top - 20 && o.y < c.bottom + 20),
    );
    if (!b) continue;
    tried++;
    await p33DragFrom(k, b);
    const after = await k.card();
    if (!after.pinned || after.name !== a.name)
      rows.push(
        `${a.name}: a drag from ${b.name} left ${after.shown ? after.name : "nothing"}${after.pinned ? "" : " unpinned"}`,
      );
    await k.evaluate(`window.__vellumZoomTo({k:1,x:0,y:0})`);
  }
  k.check(
    "P33 a drag that starts on another town leaves the pinned card pinned (#750 ruling 2)",
    tried === 3 && rows.length === 0,
    JSON.stringify({ tried, failures: rows }),
  );
}

export async function p31Keyboard(k: Kit, marks: Mark[]): Promise<void> {
  const m = marks[3]!;
  await k.reset();
  await k.evaluate(`document.querySelector('.place-overlay .place-hit[data-idx="${m.idx}"]').focus()`);
  await sendKey(k.send, "Enter", "Enter", 13, { text: "\r", unmodifiedText: "\r", nativeVirtualKeyCode: 13 });
  await sendKey(k.send, "Tab", "Tab", 9, { down: "rawKeyDown", nativeVirtualKeyCode: 9 });
  const at = await k.evaluate<{ active: string; card: string | null; pinned: boolean }>(
    `(() => { const a = document.activeElement; const c = document.getElementById("place-card"); return { active: a ? String(a.className) : "none", card: c.hidden ? null : (c.querySelector(".pc-name") || {}).textContent, pinned: c.classList.contains("pinned") }; })()`,
  );
  k.check(
    "P31 Enter on a town pins its card, and the next Tab lands on that card's own prospect link (#750 ruling 7)",
    at.active === "pc-prospect" && at.card === m.name && at.pinned,
    JSON.stringify({ town: m.name, ...at }),
  );
}

export async function p32Dismiss(k: Kit, marks: Mark[]): Promise<void> {
  const rows: string[] = [];
  for (const m of marks.slice(0, 4)) {
    await k.reset();
    await k.move(m);
    await k.press(m);
    const c = await k.atRest(`P32 ${m.name}`);
    const prose = { x: (c.left + c.right) / 2, y: c.bottom - 6 };
    await k.move(prose);
    await k.press(prose);
    const kept = await k.card();
    if (!kept.shown || kept.name !== m.name) rows.push(`${m.name}: a press on the card's text closed it`);
    const open =
      await k.evaluate<Point | null>(`(() => { const v = document.getElementById("map-viewport").getBoundingClientRect(); const c = document.getElementById("place-card").getBoundingClientRect(); const hits = [...document.querySelectorAll(".place-overlay .place-hit")].map((h) => h.getBoundingClientRect());
      for (let gy = 0.1; gy < 0.95; gy += 0.08) for (let gx = 0.05; gx < 0.95; gx += 0.06) { const x = v.left + v.width * gx, y = v.top + v.height * gy; if (x > c.left - 20 && x < c.right + 20 && y > c.top - 20 && y < c.bottom + 20) continue; if (hits.some((r) => x > r.left - 20 && x < r.right + 20 && y > r.top - 20 && y < r.bottom + 20)) continue; const t = document.elementFromPoint(x, y); if (t && t.closest && t.closest("#map") && !t.closest(".place-hit") && !t.closest("#place-card")) return { x, y }; } return null; })()`);
    if (!open) {
      rows.push(`${m.name}: no open chart clear of the card and the towns`);
      continue;
    }
    await k.move(open);
    await k.press(open);
    if ((await k.card()).shown) rows.push(`${m.name}: a press on open chart left it up`);
  }
  k.check(
    "P32 a press on a pinned card's text keeps it, and a press on open chart clear of it closes it (#750)",
    rows.length === 0,
    JSON.stringify(rows),
  );
}
