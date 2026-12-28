import { STYLES } from "../../src/render/style.ts";

export function unofferedStyles(doc: Document, id: string): string[] {
  const offered = [...(doc.getElementById(id)?.querySelectorAll("option") ?? [])].map((o) => o.getAttribute("value"));
  return Object.keys(STYLES)
    .filter((style) => !offered.includes(style))
    .map((style) => `${id}: ${style} is not offered`);
}
