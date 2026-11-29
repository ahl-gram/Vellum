import type { HandStep } from "./hand-steps.ts";

export function rooted(href: string, _from: string): string {
  return href;
}

export function keyRoad(_link: Element, _id: string, _from: string): (() => void) | null {
  return null;
}

export function holdRoad(_step: HandStep, _from: () => string): () => void {
  return () => {};
}

export function roadOut(_press: Element, url: string): string {
  return url;
}
