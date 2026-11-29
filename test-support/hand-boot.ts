import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import type { HandStep } from "../src/site/shared/primer/hand-steps.ts";
import { bootHand, type HandEnv } from "../src/site/shared/primer-hand.ts";
import { FakeStore } from "./fake-store.ts";
import { recordFocus } from "./focus-record.ts";
import { STEPS } from "./hand-steps.ts";

export function booted(
  address: string,
  steps: readonly HandStep[] = STEPS,
  chrome = true,
  more: {
    readonly body?: string;
    readonly scroll?: HandEnv["scroll"];
    readonly pageWidth?: HandEnv["pageWidth"];
    readonly frame?: HandEnv["frame"];
    readonly cancelFrame?: HandEnv["cancelFrame"];
  } = {},
) {
  const { document, Element, Event } = parseHTML(
    `<!doctype html><html><body>${chrome ? `<header class="chrome"></header>` : ""}${more.body ?? ""}</body></html>`,
  );
  const focused = recordFocus(document, Element);
  const addressOf = (url: string): { pathname: string; search: string; hash: string } => {
    const [beforeHash = "", hash = ""] = url.split(/(?=#)/);
    const q = beforeHash.indexOf("?");
    return {
      pathname: q === -1 ? beforeHash : beforeHash.slice(0, q),
      search: q === -1 ? "" : beforeHash.slice(q),
      hash,
    };
  };
  const location = addressOf(address);
  const store = new FakeStore();
  const replaced: string[] = [];
  let fetched = 0;
  const env: HandEnv = {
    doc: document,
    location,
    replace: (url) => {
      replaced.push(url);
      Object.assign(location, addressOf(url));
    },
    store: () => store,
    device: { touch: false, motion: false },
    fetchSteps: () => {
      fetched++;
      return Promise.resolve(steps);
    },
    frame: more.frame ?? (() => 1),
    cancelFrame: more.cancelFrame ?? (() => {}),
    scroll: more.scroll ?? (() => ({ x: 0, y: 0 })),
    pageWidth: more.pageWidth ?? (() => 1024),
  };
  return {
    document,
    Event,
    store,
    replaced,
    location,
    focused,
    fetched: () => fetched,
    run: () => bootHand(env),
  };
}

export const rect = (left: number, top: number, width: number, height: number): DOMRect =>
  ({ left, top, width, height, x: left, y: top, right: left + width, bottom: top + height }) as DOMRect;

export function placeAt(document: Document, css: string, r: DOMRect): void {
  const el = document.querySelector(css);
  assert.ok(el !== null, css);
  el.getBoundingClientRect = () => r;
}

export function press(
  b: Pick<ReturnType<typeof booted>, "document" | "Event">,
  css: string,
  init: Record<string, unknown> = {},
): Event {
  const e = new b.Event("click", { bubbles: true, cancelable: true });
  for (const [k, v] of Object.entries(init)) Object.defineProperty(e, k, { value: v });
  b.document.querySelector(css)?.dispatchEvent(e);
  return e;
}
