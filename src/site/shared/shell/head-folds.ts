export function bindHeadFolds(doc: Document): void {
  for (const fold of doc.querySelectorAll<HTMLDetailsElement>('header.chrome details[name="head"]')) {
    const inside = (node: EventTarget | null): boolean => node instanceof Node && fold.contains(node);
    doc.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !fold.open) return;
      const held = inside(doc.activeElement);
      fold.open = false;
      if (held) fold.querySelector("summary")?.focus();
    });
    doc.addEventListener("click", (e) => {
      if (fold.open && !inside(e.target)) fold.open = false;
    });
    fold.addEventListener("focusout", (e) => {
      if (fold.open && e.relatedTarget instanceof Node && !fold.contains(e.relatedTarget)) fold.open = false;
    });
    doc.defaultView?.addEventListener("pagehide", () => {
      fold.open = false;
    });
  }
}
