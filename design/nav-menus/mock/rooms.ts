// Issue #1351 round: the pages a still is taken of, at the addresses Issue #1251's probe read, so today's figures can be set beside it. The Seed of the Day is shot on the harness's own fixed day.
export const ROOMS = {
  home: "/",
  explorer: "/explorer/#seed=42",
  writing: "/writing-room/",
  today: "/seed-of-the-day/",
  print: "/print-room/#seed=42",
  ribbon: "/ribbon/#seed=42&a=0",
  portfolio: "/explorer/portfolio/",
  prospect: "/prospect/#seed=42&i=0",
  reading: "/reading-room/#seed=42",
  gallery: "/gallery/",
  primer: "/primer/",
  faq: "/faq/",
  glossary: "/glossary/",
  specimen: "/specimen/",
} as const;
export type RoomId = keyof typeof ROOMS;
export const ROOM_IDS = Object.keys(ROOMS) as RoomId[];
export const WIDTHS = [
  [1024, 768],
  [1280, 800],
] as const;
