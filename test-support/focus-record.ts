export type Focused = { readonly el: Element; readonly opts: unknown };
export function recordFocus(document: Document, element: { readonly prototype: Element }): Focused[] {
  const focused: Focused[] = [];
  const proto = element.prototype as unknown as { focus: (opts?: unknown) => void };
  proto.focus = function (this: Element, opts?: unknown) {
    focused.push({ el: this, opts });
  };
  Object.defineProperty(document, "activeElement", {
    configurable: true,
    get: () => focused[focused.length - 1]?.el ?? null,
  });
  return focused;
}
