import { stepAddress, type HandStep, type SealWhen } from "./hand-steps.ts";
import { ASIDE, BACK, BACK_A_STEP, FROM, headOf, MARKS, NEXT_STEP, onward } from "./hand-words.ts";
import { segmentsOf } from "./segments.ts";

export const make = <K extends keyof HTMLElementTagNameMap>(
  doc: Document,
  tag: K,
  className: string,
  words?: string,
): HTMLElementTagNameMap[K] => {
  const el = doc.createElement(tag);
  if (className !== "") el.className = className;
  if (words !== undefined) el.textContent = words;
  return el;
};

export const dotsOf = (
  siblings: readonly string[],
  id: string,
  sealed: ReadonlySet<string>,
  done: boolean,
): readonly string[] => siblings.map((s) => (s === id ? (done ? "on" : "now") : sealed.has(s) ? "on" : ""));

export function buildNote(doc: Document, step: HandStep, sealed: ReadonlySet<string>, when: SealWhen): HTMLElement {
  const note = make(doc, "aside", "primer-slip");
  const head = make(doc, "p", "primer-slip-head");
  const dots = make(doc, "span", "primer-slip-dots dots");
  for (const on of dotsOf(step.siblings, step.id, sealed, false)) {
    const dot = make(doc, "i", on);
    dot.setAttribute("aria-hidden", "true");
    dots.append(dot);
  }
  head.append(
    make(doc, "span", "primer-slip-verb", FROM),
    make(doc, "span", "primer-slip-title", headOf(step.lesson, step.n, step.of)),
    dots,
  );
  const act = make(doc, "p", "primer-slip-act");
  for (const seg of segmentsOf(step)) {
    if (!("chip" in seg)) act.append(doc.createTextNode(seg.text));
    else if (seg.chip === "road") {
      const chip = make(doc, "span", "ch road");
      chip.append(make(doc, "i", "", seg.verb), doc.createTextNode(" "), make(doc, "b", "", seg.place));
      act.append(chip);
    } else act.append(make(doc, "span", `ch ${seg.chip}`, seg.text));
  }
  const row = make(doc, "p", "primer-slip-row");
  const back = make(doc, "a", "primer-slip-back", BACK);
  back.setAttribute("href", `/primer/#${step.id}`);
  row.append(back);
  if (step.back !== null) {
    const prev = make(doc, "a", "primer-slip-prev", BACK_A_STEP);
    prev.setAttribute("href", stepAddress(step.back.id, step.back.at));
    row.append(prev);
  }
  if (when === "never" && step.only !== null) row.append(make(doc, "span", "mark", MARKS[step.only]));
  if (step.next !== null) {
    const next = make(doc, "a", "primer-slip-next dim", NEXT_STEP);
    next.setAttribute("href", stepAddress(step.next.id, step.next.at));
    row.append(next);
  }
  const aside = make(doc, "button", "primer-slip-aside", "×");
  aside.setAttribute("type", "button");
  aside.setAttribute("aria-label", ASIDE);
  note.append(head, act, row, aside);
  return note;
}

export function markDone(note: HTMLElement, step: HandStep, sealed: ReadonlySet<string>): void {
  const doc = note.ownerDocument;
  const act = note.querySelector(".primer-slip-act");
  const row = note.querySelector(".primer-slip-row");
  if (act === null || row === null) return;
  [...note.querySelectorAll(".primer-slip-dots i")].forEach((dot, i) => {
    dot.setAttribute("class", dotsOf(step.siblings, step.id, sealed, true)[i] ?? "");
  });
  const said = make(doc, "p", "primer-slip-said");
  said.append(make(doc, "b", "primer-seal", String(step.n)), make(doc, "span", "", step.see));
  act.replaceWith(said);
  const next = row.querySelector("a.primer-slip-next");
  if (next !== null && step.next !== null) {
    next.textContent = onward(step.next.word);
    next.className = "primer-slip-next go";
  }
}
