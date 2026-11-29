import { TOUCH_PRIMARY } from "./chart-touch.ts";
import { handSpot, noteWidth, ringBox, ringsOf, ringTargets } from "./primer/hand-geometry.ts";
import { buildNote, markDone } from "./primer/hand-note.ts";
import { holdRoad, keyRoad } from "./primer/hand-road.ts";
import {
  HAND_STEPS_PATH,
  handStepFor,
  movesInPlace,
  roadStep,
  sealWhen,
  stepAddress,
  stepIdOf,
  withoutStep,
  type Device,
  type HandStep,
} from "./primer/hand-steps.ts";
import { greyed, watchOutcome, watchRoad, watchUse } from "./primer/hand-watch.ts";
import type { Box } from "./primer/judge.ts";
import { readSeals, writeSeal } from "./primer/seals.ts";
import { pageBox, pageX, pageY } from "./page-box.ts";
import { prefersReduce } from "./reduced-motion.ts";

export interface HandEnv {
  readonly doc: Document;
  readonly location: { readonly pathname: string; readonly search: string; readonly hash: string };
  readonly replace: (url: string) => void;
  readonly store: () => Storage;
  readonly device: Device;
  readonly fetchSteps: () => Promise<readonly HandStep[]>;
  readonly frame: (fn: () => void) => number;
  readonly cancelFrame: (id: number) => void;
  readonly scroll: () => { readonly x: number; readonly y: number };
  readonly pageWidth: () => number;
}

const MANICULE = "☞";
const PRESS = "button, a[href], select, input, textarea";
const LEDGER_ROW = ".l-row";

type Scroll = ReturnType<HandEnv["scroll"]>;

const boxOf = (r: DOMRect, s: Scroll): Box => ({
  x: pageX(r.left, s.x),
  y: pageY(r.top, s.y),
  w: r.width,
  h: r.height,
});

function boxesOf(el: Element, s: Scroll): Box[] {
  const labels = (el as Partial<HTMLInputElement>).labels ?? [];
  const control = (el as Partial<HTMLLabelElement>).control;
  const parts = [el, ...labels, ...(control ? [control] : [])];
  return parts.map((e) => boxOf(e.getBoundingClientRect(), s));
}

function controlBoxes(doc: Document, targets: readonly string[], lift: boolean, s: Scroll): Box[][] {
  const controls = new Map<Element, Box[]>();
  for (const css of targets) {
    const named = doc.querySelector(css);
    if (named === null) continue;
    const el = lift ? (named.closest(PRESS) ?? named) : named;
    const key = el.closest(LEDGER_ROW) ?? el;
    controls.set(key, [...(controls.get(key) ?? []), ...boxesOf(el, s)]);
  }
  return [...controls.values()];
}

export async function bootHand(env: HandEnv): Promise<void> {
  const id = stepIdOf(env.location.search);
  if (id === null) return;
  const steps = await env.fetchSteps();
  const own = handStepFor(steps, id, env.location.pathname);
  const step = own ?? roadStep(steps, id);
  if (step === null) return;
  const chrome = env.doc.querySelector("header.chrome");
  if (chrome === null) return;
  mountStep(env, steps, chrome, step, own === null);
}

function mountStep(
  env: HandEnv,
  steps: readonly HandStep[],
  chrome: Element,
  step: HandStep,
  arrived = false,
): HTMLElement {
  const { doc } = env;
  const when = sealWhen(step, env.device);
  const note = buildNote(doc, step, readSeals(env.store), when);
  chrome.append(note);
  const lift = new Set(step.words.map((w) => w.css)).size > 1;
  const ring = doc.createElement("div");
  ring.className = "primer-ring";
  const hand = doc.createElement("div");
  hand.className = "primer-hand";
  hand.setAttribute("aria-hidden", "true");
  hand.textContent = MANICULE;
  ring.hidden = true;
  hand.hidden = true;
  doc.body.append(ring, hand);
  const rings: HTMLElement[] = [ring];

  let stops: (() => void)[] = [];
  let frameId = 0;
  const px = (n: number): string => `${Math.round(n * 10) / 10}px`;
  const written = new Map<HTMLElement, string>();
  const put = (el: HTMLElement, css: string): void => {
    if (written.get(el) === css) return;
    written.set(el, css);
    el.setAttribute("style", css);
  };
  const show = (n: number): void => {
    while (rings.length < n) {
      const more = doc.createElement("div");
      more.className = "primer-ring";
      more.hidden = true;
      hand.before(more);
      rings.push(more);
    }
    for (const [i, r] of rings.entries()) if (r.hidden === i < n) r.hidden = i >= n;
    if (hand.hidden === n > 0) hand.hidden = n === 0;
  };
  const place = (): void => {
    const s = env.scroll();
    const stands = (css: string): boolean => {
      const el = doc.querySelector(css);
      return el !== null && !greyed(el) && ringBox(boxesOf(el, s)) !== null;
    };
    const around = arrived ? [] : ringsOf(controlBoxes(doc, ringTargets(step, stands), lift, s));
    show(around.length);
    for (const [i, r] of rings.entries()) {
      const a = around[i];
      if (a !== undefined) put(r, `left:${px(a.x)};top:${px(a.y)};width:${px(a.w)};height:${px(a.h)}`);
    }
    const first = around[0];
    if (first !== undefined) {
      const spot = handSpot(first, { h: hand.getBoundingClientRect().height });
      put(hand, `left:${px(spot.x)};top:${px(spot.y)}`);
    }
    const slip = doc.querySelector(".slip:not(.folded)");
    put(
      note,
      `width:${px(
        noteWidth(
          pageX(chrome.getBoundingClientRect().left, s.x),
          slip === null ? null : pageX(slip.getBoundingClientRect().left, s.x),
          env.pageWidth(),
        ),
      )}`,
    );
    frameId = env.frame(place);
  };
  const stop = (): void => {
    env.cancelFrame(frameId);
    for (const s of stops) s();
    stops = [];
  };
  const address = (): string => `${env.location.pathname}${env.location.search}${env.location.hash}`;
  const dropKey = (): void => env.replace(withoutStep(env.location.pathname, env.location.search, env.location.hash));
  let finished = false;
  const finish = (): void => {
    if (finished) return;
    finished = true;
    for (const s of stops) s();
    stops = [];
    writeSeal(env.store, step.id);
    markDone(note, step, readSeals(env.store));
    dropKey();
  };

  const teardown = (): void => {
    stop();
    for (const r of rings) r.remove();
    hand.remove();
    note.remove();
  };
  note.querySelector(".primer-slip-aside")?.addEventListener("click", () => {
    teardown();
    dropKey();
  });
  const move = (css: string, to: { readonly id: string } | null): void => {
    const link = note.querySelector<HTMLAnchorElement>(css);
    const target = to === null ? undefined : steps.find((s) => s.id === to.id);
    if (link === null || target === undefined || !movesInPlace(step, target)) return;
    link.addEventListener("click", (e) => {
      if (e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      e.stopPropagation();
      const held = doc.activeElement === link;
      teardown();
      const { pathname, search, hash } = env.location;
      env.replace(stepAddress(target.id, withoutStep(pathname, search, hash)));
      const next = mountStep(env, steps, chrome, target);
      if (held) next.querySelector<HTMLElement>(css)?.focus();
    });
  };
  if (!arrived) move("a.primer-slip-next", step.next);
  frameId = env.frame(place);
  if (arrived) {
    markDone(note, step, readSeals(env.store));
    dropKey();
  } else if (when === "arrival") finish();
  else if (when === "use") stops = [watchUse(doc, step, finish)];
  else if (when === "outcome") stops = [watchOutcome(doc, step, finish)];
  else if (when === "road")
    stops = [
      holdRoad(step, address),
      watchRoad(doc, step, (road) => {
        const restore = keyRoad(road, step.id, address());
        if (restore !== null) env.frame(restore);
        finish();
      }),
    ];
  return note;
}

let booted = false;

export function bootHandOnce(): Promise<void> {
  if (booted) return Promise.resolve();
  booted = true;
  return bootHand({
    doc: document,
    location: window.location,
    replace: (url) => history.replaceState(history.state, "", url),
    store: () => localStorage,
    device: { touch: matchMedia(TOUCH_PRIMARY).matches, motion: !prefersReduce() },
    fetchSteps: () =>
      fetch(HAND_STEPS_PATH)
        .then((res) => (res.ok ? res.json() : []))
        .then((body: unknown) => (Array.isArray(body) ? (body as HandStep[]) : []))
        .catch(() => []),
    frame: (fn) => requestAnimationFrame(fn),
    cancelFrame: (id) => cancelAnimationFrame(id),
    scroll: () => ({ x: window.scrollX, y: window.scrollY }),
    pageWidth: () => pageBox().w,
  });
}
