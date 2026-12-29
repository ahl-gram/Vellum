import { test } from "node:test";
import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import { bindHeadFolds } from "../../src/site/shared/shell/head-folds.ts";

const FOLD = (id: string): string =>
  `<details id="${id}" name="head"><summary>${id}</summary><a href="/${id}/">row</a></details>`;

function build() {
  const { document, window, Node } = parseHTML(
    `<html><body><header class="chrome"><nav>${FOLD("menu")}${FOLD("chart")}</nav><details id="unnamed"><summary>u</summary></details></header>${FOLD("outside")}<main><a href="/x/">x</a></main></body></html>`,
  );
  (globalThis as { Node?: unknown }).Node = Node;
  const at = (selector: string): HTMLElement => document.querySelector<HTMLElement>(selector)!;
  const fold = (id: string): HTMLDetailsElement => at(`#${id}`) as HTMLDetailsElement;
  const focused: Element[] = [];
  let active: Element | null = null;
  Object.defineProperty(document, "activeElement", { get: () => active });
  for (const s of document.querySelectorAll("summary")) s.focus = () => void focused.push(s);
  bindHeadFolds(document);
  const fire = (target: EventTarget, type: string, more: object = {}): void => {
    target.dispatchEvent(Object.assign(new window.Event(type, { bubbles: true }), more));
  };
  return { document, window, at, fold, focused, fire, stand: (e: Element | null) => void (active = e) };
}

for (const id of ["menu", "chart"]) {
  test(`HF1 Escape shuts the open ${id} and hands focus to its own press only when focus stood inside it (Issue #1351)`, () => {
    const t = build();
    t.fold(id).open = true;
    t.fire(t.document, "keydown", { key: "a" });
    assert.equal(t.fold(id).open, true, "another key leaves it open");
    t.fire(t.document, "keydown", { key: "Escape" });
    assert.equal(t.fold(id).open, false);
    assert.equal(t.focused.length, 0, "focus elsewhere is left where it was");
    t.fold(id).open = true;
    t.stand(t.at(`#${id} a`));
    t.fire(t.document, "keydown", { key: "Escape" });
    assert.ok(t.focused.includes(t.at(`#${id} summary`)), "focus goes to its own press");
  });

  test(`HF2 a press elsewhere shuts the open ${id}, and one inside it does not (Issue #1351)`, () => {
    const t = build();
    t.fold(id).open = true;
    t.fire(t.at(`#${id} a`), "click");
    assert.equal(t.fold(id).open, true);
    t.fire(t.at("main a"), "click");
    assert.equal(t.fold(id).open, false);
  });

  test(`HF3 focus leaving the open ${id} for another element shuts it, and focus moving inside it or leaving the page does not (Issue #1351)`, () => {
    const t = build();
    t.fold(id).open = true;
    t.fire(t.at(`#${id} summary`), "focusout", { relatedTarget: t.at(`#${id} a`) });
    t.fire(t.at(`#${id} a`), "focusout", { relatedTarget: null });
    assert.equal(t.fold(id).open, true);
    t.fire(t.at(`#${id} a`), "focusout", { relatedTarget: t.at("main a") });
    assert.equal(t.fold(id).open, false);
  });

  test(`HF4 leaving the page shuts the open ${id}, so the back button finds it shut, and a fold outside the head or outside its one set is left alone (Issue #1351)`, () => {
    const t = build();
    t.fold(id).open = true;
    t.fold("outside").open = true;
    t.fold("unnamed").open = true;
    t.fire(t.window, "pagehide");
    assert.equal(t.fold(id).open, false);
    t.fire(t.document, "keydown", { key: "Escape" });
    assert.equal(t.fold("outside").open, true, "a fold of the set's name outside the head is left alone");
    assert.equal(t.fold("unnamed").open, true, "a fold in the head outside the set is left alone");
  });
}
