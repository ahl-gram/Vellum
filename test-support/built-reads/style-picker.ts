import { STYLES, type StyleName } from "../../src/render/style.ts";

// Sub 5 of Epic Issue #1611 puts it in both pickers and takes this list out.
const NOT_OFFERED_YET: ReadonlyArray<StyleName> = ["painted"];

export function unofferedStyles(doc: Document, id: string): string[] {
  const offered = [...(doc.getElementById(id)?.querySelectorAll("option") ?? [])].map((o) => o.getAttribute("value"));
  return (Object.keys(STYLES) as StyleName[]).flatMap((style) => {
    const early = NOT_OFFERED_YET.includes(style);
    if (offered.includes(style) !== early) return [];
    return [`${id}: ${style} is ${early ? "offered before its time" : "not offered"}`];
  });
}
