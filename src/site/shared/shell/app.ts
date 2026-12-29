/** The shell's own bundle: the one script every shelled page carries. It lays out the top row (Issue #762), shows the desk notice (Issue #761) on a phone that shrank the page, and shuts an open menu or the chart of the atelier on Escape, a click elsewhere, focus leaving it or leaving the page (Issue #671, Issue #1351), and lays the chart a reader has open on the head cluster's roads (Issue #1351 ruling 5). */
import { bindChartCarry } from "./chart-carry.ts";
import { bindNotice } from "./desk-notice.ts";
import { bindHeadFolds } from "./head-folds.ts";
import { bindTopRow } from "./top-row.ts";

bindTopRow();
bindHeadFolds(document);
bindChartCarry({
  doc: document,
  address: () => location.href,
  onLeave: (run) => addEventListener("pagehide", run),
  getStorage: () => sessionStorage,
});

const notice = document.querySelector<HTMLElement>(".desk-notice");
if (notice !== null && window.visualViewport !== null) {
  bindNotice(
    { classList: notice.classList, style: notice.style, button: notice.querySelector("button") },
    window.visualViewport,
    window.innerHeight,
    () => localStorage,
  );
}
