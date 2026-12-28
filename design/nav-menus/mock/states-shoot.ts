// Issue #1351 round: every state that decides something, in every direction: each menu open in every room, the room you are in inside an open and a shut menu, the press and a row under keyboard focus, the zoomed chart, the Primer's slid head, an arrival carrying the Primer's note, and the scripts-off page with a menu open.
// node out/1351/mock/states-shoot.ts [direction]   (with a direction named, that one alone, and neither today's states nor the variants)
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { shoot, type Batch, type Shot } from "./camera.ts";
import { direction, type DirectionId } from "./directions.ts";
import { MEASURE, SITES, STILLS } from "./paths.ts";
import { PROBE } from "./probe.ts";
import { ROOM_IDS, ROOMS, WIDTHS, type RoomId } from "./rooms.ts";
import { aliasGone, CHART, focusPress, focusRow, mark, mottoes, openMenu, pressZoom, then } from "./states.ts";

const shot = (url: string, out: string, script?: string, width = 1024, height = 768, waitMs = 2600): Shot => ({ url, width, height, mobile: false, out: join(STILLS, out), waitMs, ...(script === undefined ? {} : { script, scriptWaitMs: 650 }), probe: PROBE });
const slug = (s: string): string => (s === CHART ? "chart" : s.toLowerCase());
const pressesOf = (id: DirectionId): string[] => {
  const d = direction(id);
  return [...d.tops.flatMap((t) => (t.kind === "page" ? [] : [t.label])), ...(d.chartOnLine ? [] : [CHART])];
};
const only = process.argv[2] as DirectionId | undefined;
const IDS: readonly DirectionId[] = only === undefined ? ["five", "four", "opens"] : [only];

const batches: Batch[] = IDS.flatMap((id) => {
  const every = ROOM_IDS.flatMap((r) => pressesOf(id).map((p) => shot(ROOMS[r], `open/${r}-1024-${id}-${slug(p)}.png`, openMenu(p))));
  const wide = (only === undefined ? (["explorer", "print", "writing", "ribbon"] as const) : ROOM_IDS).flatMap((r) => pressesOf(id).map((p) => shot(ROOMS[r], `open/${r}-1280-${id}-${slug(p)}.png`, openMenu(p), ...WIDTHS[1])));
  const keys = [shot(ROOMS.print, `focus/print-1024-${id}-press.png`, focusPress("Rooms")), shot(ROOMS.print, `focus/print-1024-${id}-row.png`, focusRow("Rooms", 1)), shot(ROOMS.print, `focus/print-1024-${id}-open-press.png`, then(openMenu("Rooms"), focusPress("Rooms")))];
  const zoomed = [shot(ROOMS.explorer, `zoomed/explorer-1024-${id}.png`, pressZoom(4)), shot(ROOMS.explorer, `zoomed/explorer-1024-${id}-rooms.png`, then(pressZoom(4), openMenu("Rooms")))];
  const primer = [shot(ROOMS.primer, `primer/primer-1024-${id}.png`), shot(ROOMS.primer, `primer/primer-1024-${id}-help.png`, openMenu("Help"))];
  const arrival = [shot("/print-room/?step=print-room-pull", `arrival/print-1024-${id}.png`), shot("/print-room/?step=print-room-pull", `arrival/print-1024-${id}-rooms.png`, openMenu("Rooms"))];
  const off = (["explorer", "print", "ribbon"] as const).flatMap((r) => pressesOf(id).map((p) => shot(ROOMS[r], `scripts-off/${r}-1024-${id}-${slug(p)}.png`, openMenu(p), 1024, 768, 700)));
  return [
    { name: `open-${id}`, site: join(SITES, id), shots: [...every, ...wide] },
    { name: `states-${id}`, site: join(SITES, id), shots: [...keys, ...zoomed, ...primer, ...arrival] },
    { name: `open-off-${id}`, site: join(SITES, `${id}-off`), shots: off },
  ];
});
if (only === undefined) batches.push({ name: "states-today", site: join(SITES, "today"), shots: [shot(ROOMS.explorer, "zoomed/explorer-1024-today.png", pressZoom(4)), shot(ROOMS.primer, "primer/primer-1024-today.png"), shot(ROOMS.explorer, "open/explorer-1024-today-chart.png", openMenu(CHART)), shot(ROOMS.print, "focus/print-1024-today-open-press.png", then(openMenu(CHART), focusPress(CHART)))] });
if (only === undefined) batches.push({
  name: "variants",
  site: join(SITES, "five"),
  shots: [
    shot(ROOMS.explorer, "extra/explorer-1024-five-mottoes.png", then(mottoes, openMenu("Rooms"))),
    ...(["ribbon", "prospect", "portfolio"] as const).flatMap((r) => ["Rooms", "Help"].map((m) => shot(ROOMS[r], `extra/${r}-1024-five-mottoes-${m.toLowerCase()}.png`, then(mottoes, openMenu(m))))),
    shot(ROOMS.print, "extra/print-1024-five-mottoes.png", then(mottoes, openMenu("Rooms"))),
    shot(ROOMS.explorer, "extra/explorer-1024-five-mottoes-help.png", then(mottoes, openMenu("Help"))),
    ...(["name", "room"] as const).flatMap((how) => (["print", "ribbon"] as const).map((r) => shot(ROOMS[r], `mark/${r}-1024-five-${how}.png`, mark(how)))),
    shot(ROOMS.primer, "primer/primer-1024-five-help-no-alias.png", then(aliasGone, openMenu("Help"))),
    shot(ROOMS.primer, "primer/primer-1024-five-no-alias.png", aliasGone),
  ],
});
const done = await shoot(batches);
for (const [name, rows] of done) writeFileSync(join(MEASURE, `${name}.json`), JSON.stringify(rows.map((r) => ({ out: r.out, url: r.url, ...(JSON.parse(r.probe!) as object) })), null, 1));
