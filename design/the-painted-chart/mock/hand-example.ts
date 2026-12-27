// Issue #1611 spike, CONCEPT ONLY. What one reader might set down on Chart № 42. The words are a stand-in for whatever a reader would type.
import type { HandMark } from "./hand.ts";

export const HAND: ReadonlyArray<HandMark> = [
  { kind: "road", points: [[472, 785], [486, 822], [470, 858], [492, 894], [524, 908], [548, 904]] },
  { kind: "stamp", stamp: "lair", x: 572, y: 906, size: 1.30, name: "Grindle's Hole", dy: 20 },
  { kind: "stamp", stamp: "stones", x: 1016, y: 372, size: 1.23, name: "The Nine Sisters", dy: 20 },
  { kind: "stamp", stamp: "light", x: 1206, y: 640, size: 1.23 },
  { kind: "stamp", stamp: "wreck", x: 1190, y: 850, size: 1.37, name: "the Marigold, lost with all hands", dy: 20 },
  { kind: "stamp", stamp: "tower", x: 236, y: 404, size: 1.17, name: "Last Watch", dx: -52, dy: 14 },
  { kind: "stamp", stamp: "oak", x: 925, y: 606, size: 1.37 },
  { kind: "name", text: "where the war began", x: 806, y: 688, size: 15.5, turn: -4 },
];
