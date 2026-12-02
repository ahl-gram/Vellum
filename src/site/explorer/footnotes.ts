// Issue #270 the Broadside's footnote apparatus: a period mark (<a class="fn">) opens a marginalia note through the native popover API and follows through to the term's /glossary/ anchor; fine pointers get hover/focus + click-through, touch gets the ratified tap-toggle instead of navigation.
import { TOUCH_PRIMARY } from "../shared/chart-touch.ts";
import { seatNote } from "./popover-seat.ts";

interface NotePair {
  mark: HTMLAnchorElement;
  note: HTMLElement;
}

function pairs(): NotePair[] {
  const out: NotePair[] = [];
  for (const mark of document.querySelectorAll<HTMLAnchorElement>("a.fn[data-note]")) {
    const note = document.getElementById(mark.dataset["note"] || "");
    if (note) out.push({ mark, note });
  }
  return out;
}

// A top-layer note cannot be placed against an in-flow anchor by static CSS, so it is seated at show time against the mark's whole row: the ledger row it labels (the control beside it may be taller), or the band it stands in, the Press with its head for the Press's mark.
function rowOf(mark: HTMLElement): Element[] {
  const cell = mark.closest(".l-label");
  if (!cell) {
    const band = mark.closest(".legend") ?? mark.parentElement;
    return band ? [band] : [];
  }
  const siblings: Element[] = [];
  for (let el = cell.nextElementSibling; el && !el.classList.contains("l-label"); el = el.nextElementSibling) {
    siblings.push(el);
  }
  return siblings;
}

function place(mark: HTMLElement, noteEl: HTMLElement): void {
  const r = mark.getBoundingClientRect();
  const boxes = rowOf(mark).map((el) => el.getBoundingClientRect());
  const seat = seatNote({
    mark: { left: r.left, width: r.width },
    row: {
      top: Math.min(r.top, ...boxes.map((b) => b.top)),
      bottom: Math.max(r.bottom, ...boxes.map((b) => b.bottom)),
    },
    note: { width: noteEl.offsetWidth, height: noteEl.offsetHeight },
    view: { width: window.innerWidth, height: window.innerHeight },
  });
  noteEl.style.left = `${seat.left}px`;
  noteEl.style.top = `${seat.top}px`;
}

export function wireFootnotes(): void {
  // An engine without the Popover API keeps working marks: they stay plain glossary links.
  if (!("showPopover" in HTMLElement.prototype)) return;
  // Touch-primary means hover:none AND pointer:coarse: a bare (hover: none) over-matches environments with NO pointer at all (linux headless CI reports hover:none with pointer:none), muting the focus path where a keyboard user needs it (e2e BR4/BR5); queried at event time so a device-mode flip (or the e2e's emulation) is honored without a reload.
  const touchPrimary = (): boolean => window.matchMedia(TOUCH_PRIMARY).matches;
  for (const { mark, note } of pairs()) {
    const show = (): void => {
      if (note.matches(":popover-open")) return;
      note.showPopover();
      place(mark, note);
    };
    const hide = (): void => {
      if (note.matches(":popover-open")) note.hidePopover();
    };
    // A tap fires the compat mouseenter and focus BEFORE its click, so on a touch-primary device these must stand down or the click's toggle inverts (e2e BR6's real taps).
    mark.addEventListener("mouseenter", () => {
      if (!touchPrimary()) show();
    });
    mark.addEventListener("mouseleave", () => {
      if (!touchPrimary()) hide();
    });
    mark.addEventListener("focus", () => {
      if (!touchPrimary()) show();
    });
    mark.addEventListener("blur", () => {
      if (!touchPrimary()) hide();
    });
    // The closing half of a tap never reaches the click handler as "open": the tap's own pointer-down light-dismisses an auto popover first. Record that close SYNCHRONOUSLY (beforetoggle; the toggle event is queued async and lands after the click), so a click on its heels reads as the close it was, instead of re-showing.
    let closedAt = 0;
    note.addEventListener("beforetoggle", (ev) => {
      if (ev.newState === "closed") closedAt = performance.now();
    });
    mark.addEventListener("click", (e) => {
      if (!touchPrimary()) return;
      e.preventDefault();
      if (note.matches(":popover-open")) hide();
      else if (performance.now() - closedAt > 400) show();
    });
  }
}
