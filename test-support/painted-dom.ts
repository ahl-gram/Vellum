import { DOMParser } from "linkedom";
import { drawInTwoParts, type RenderOptions } from "../src/render/map-renderer.ts";
import type { World } from "../src/world/types.ts";

export const FULL: RenderOptions = { style: "painted", legend: true, arms: true, beasts: true };

export const sheetOf = (world: World, opts: RenderOptions = {}): Document =>
  new DOMParser().parseFromString(
    drawInTwoParts(world, { ...FULL, ...opts }).lines,
    "image/svg+xml",
  ) as unknown as Document;

export const all = (doc: Document, selector: string): Element[] => [...doc.querySelectorAll(selector)];

/** What an element says under each of the names, in their order. */
export const attrsOf = (el: Element, names: ReadonlyArray<string>): Array<string | null> =>
  names.map((name) => el.getAttribute(name));
