import assert from "node:assert/strict";
import { handSteps, type HandStep } from "../src/site/shared/primer/hand-steps.ts";
import { LADDERS } from "../src/site/shared/primer/ladders.ts";

export const STEPS: readonly HandStep[] = handSteps(LADDERS);

export function stepOf(id: string): HandStep {
  const s = STEPS.find((x) => x.id === id);
  assert.ok(s !== undefined, `no step ${id}`);
  return s;
}

export const SLIDER_STEPS: readonly string[] = [
  "explorer-islands",
  "explorer-sea-level",
  "explorer-coast",
  "explorer-ragged",
  "explorer-looseness",
  "reading-room-ages",
];

export const HAND_ROOMS: readonly string[] = [
  "/explorer/",
  "/writing-room/",
  "/reading-room/",
  "/print-room/",
  "/prospect/",
  "/ribbon/",
  "/seed-of-the-day/",
  "/gallery/",
  "/explorer/portfolio/",
];
