// Issue #1351 round: what a native fold lacks, the same four the chart of the atelier's fold is given (`bindAtelier` in `src/site/shared/shell/atelier.ts`): Escape, a press elsewhere, focus leaving it, leaving the page. And the mock's second arm, a menu that opens where a mouse rests, switched on by html[data-open="rest"].
{
  const REST_MS = 120;
  const LEAVE_MS = 260;
  const root = document.documentElement;
  const folds = [...document.querySelectorAll<HTMLDetailsElement>("header.chrome details.menu, header.chrome details.atelier-fold.on-line")];
  const head = document.querySelector<HTMLElement>("header.chrome");
  const byRest = (): boolean => root.dataset["open"] === "rest";
  const opened = new WeakMap<HTMLDetailsElement, "rest" | "press">();
  const shut = (f: HTMLDetailsElement): void => {
    f.open = false;
  };
  for (const fold of folds) {
    const inside = (n: EventTarget | null): boolean => n instanceof Node && fold.contains(n);
    const press = fold.querySelector("summary")!;
    let rest = 0;
    let leave = 0;
    if (fold.classList.contains("menu")) {
      document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || !fold.open) return;
        const held = inside(document.activeElement);
        shut(fold);
        if (held) press.focus();
      });
      document.addEventListener("click", (e) => {
        if (fold.open && !inside(e.target)) shut(fold);
      });
      fold.addEventListener("focusout", (e) => {
        if (fold.open && e.relatedTarget instanceof Node && !fold.contains(e.relatedTarget)) shut(fold);
      });
      window.addEventListener("pagehide", () => shut(fold));
    }
    fold.addEventListener("toggle", () => {
      if (fold.open || head === null) return;
      head.classList.add("easing");
      window.setTimeout(() => head.classList.remove("easing"), 400);
    });
    press.addEventListener("click", (e) => {
      if (fold.open && opened.get(fold) === "rest") {
        e.preventDefault();
        opened.set(fold, "press");
      } else opened.set(fold, "press");
    });
    press.addEventListener("pointerenter", (e) => {
      if (!byRest() || e.pointerType !== "mouse" || fold.open) return;
      rest = window.setTimeout(() => {
        opened.set(fold, "rest");
        fold.open = true;
      }, REST_MS);
    });
    fold.addEventListener("pointerleave", (e) => {
      window.clearTimeout(rest);
      if (!byRest() || e.pointerType !== "mouse" || !fold.open || opened.get(fold) !== "rest") return;
      leave = window.setTimeout(() => shut(fold), LEAVE_MS);
    });
    fold.addEventListener("pointerenter", () => window.clearTimeout(leave));
  }
  // Mock only: the site's script measures how far the head slides off the nav's whole content, an open menu included, so here a wheel over the chart shuts the menu first; the build measures off the names' line instead.
  window.addEventListener(
    "wheel",
    (e) => {
      for (const f of folds) if (f.open && !(e.target instanceof Node && f.contains(e.target))) shut(f);
    },
    { capture: true, passive: true },
  );
}
