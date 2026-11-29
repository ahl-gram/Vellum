import { stepAddress, type HandStep } from "./hand-steps.ts";

const ORIGIN = "http://road.invalid";

export function rooted(href: string, from: string): string {
  const u = new URL(href, `${ORIGIN}${from}`);
  return `${u.pathname}${u.search}${u.hash}`;
}

export function keyRoad(link: Element, id: string, from: string): (() => void) | null {
  const was = link.getAttribute("href");
  if (was === null) return null;
  const keyed = stepAddress(id, rooted(was, from));
  link.setAttribute("href", keyed);
  return () => {
    if (link.getAttribute("href") === keyed) link.setAttribute("href", was);
  };
}

type Held = { readonly step: HandStep; readonly from: () => string };
let held: Held | null = null;

export function holdRoad(step: HandStep, from: () => string): () => void {
  const mine: Held = { step, from };
  held = mine;
  return () => {
    if (held === mine) held = null;
  };
}

export function roadOut(press: Element, url: string): string {
  if (held === null || held.step.leaves === null || !press.matches(held.step.leaves)) return url;
  return stepAddress(held.step.id, rooted(url, held.from()));
}
