import { test } from "node:test";
import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import { bindSlideAway } from "../../src/site/shared/slide-away-bind.ts";
import { awayAt, bandAway, bindHeadAway } from "../../src/site/primer/head-away.ts";
import { El, installShim } from "../../test-support/element-shim.ts";

installShim();

function slid(reduce: boolean): El {
  const head = new El("header");
  const slide = bindSlideAway({
    head: head as unknown as HTMLElement,
    folio: null,
    folds: [],
    reduce: () => reduce,
    focusVisible: () => true,
    easeMs: () => 340,
    after: () => 1,
    cancel: () => {},
  });
  slide.arm();
  slide.follow(1, awayAt(101.8));
  return head;
}

test("HA1 a head bound at awayAt slides its whole travel at once at depth 1, under reduced motion too, and no folio moves (Issue #1392)", () => {
  assert.equal(slid(false).style.getPropertyValue("translate"), "0px -105.00px");
  assert.equal(slid(true).style.getPropertyValue("translate"), "0px -105.00px");
});

test("HA2 bandAway takes the head's travel off the band in rem (Issue #1392)", () => {
  assert.equal(bandAway(10.6, -105, 16), 4.0375);
});

const NAMES_FOOT = 101.8;
const MENU_FOOT = 237;

class Quiet {
  observe(): void {}
}

function boundUnderAnOpenMenu(): { readonly head: HTMLElement; readonly root: HTMLElement } {
  const { document } = parseHTML(
    '<html><body><header class="chrome"><nav class="rooms"><a href="/seed-of-the-day/">Today</a><details name="head" open><summary>Help</summary><ul><li><a href="/faq/">row</a></li></ul></details></nav></header></body></html>',
  );
  let picked: Element | null = null;
  Object.assign(document, {
    fonts: { ready: new Promise(() => {}) },
    createRange: () => ({
      selectNodeContents: (el: Element) => void (picked = el),
      getBoundingClientRect: () => ({ bottom: picked?.querySelector("details[open]") ? MENU_FOOT : NAMES_FOOT }),
    }),
  });
  const root = document.documentElement;
  const g = globalThis as Record<string, unknown>;
  const stand: Record<string, unknown> = {
    getComputedStyle: (el: Element) =>
      el === root
        ? { fontSize: "16px", getPropertyValue: (name: string) => (name === "--band-h" ? "10.6rem" : "") }
        : { translate: "none" },
    MutationObserver: Quiet,
    ResizeObserver: Quiet,
    window: { addEventListener: () => {}, matchMedia: () => ({ matches: false }) },
  };
  const saved = Object.keys(stand).map((n) => [n, n in g, g[n]] as const);
  Object.assign(g, stand);
  try {
    bindHeadAway(document);
  } finally {
    for (const [n, had, v] of saved) {
      if (had) g[n] = v;
      else delete g[n];
    }
  }
  return { head: document.querySelector<HTMLElement>("header.chrome")!, root };
}

test("HA3 the Primer takes the names' foot from the first name, so a menu open under the line moves neither the head's travel nor its band (Issue #1351)", () => {
  const { head, root } = boundUnderAnOpenMenu();
  assert.equal(head.style.getPropertyValue("translate"), "0px -105.00px");
  assert.equal(root.style.getPropertyValue("--band-h"), "4.0375rem");
});
