// Issue #1351 round, after the sitting: the states only the ruled pair has. The Explorer's menu and the small map over the Explorer's own chart, at rest and zoomed, with the keyboard, with the drawer up and with a Primer note under the trail; today's arrival, which the first round did not take; the row the coming room will have; and which chart a room under Explorer opens on.
// node out/1351/mock/ruled-states.ts
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { shoot, type Batch, type Shot } from "./camera.ts";
import { MEASURE, SITES, STILLS } from "./paths.ts";
import { PROBE } from "./probe.ts";
import { ROOMS } from "./rooms.ts";
import { focusPress, focusRow, openMenu, pressZoom, then } from "./states.ts";

const shot = (url: string, out: string, script?: string): Shot => ({ url, width: 1024, height: 768, mobile: false, out: join(STILLS, out), waitMs: 2600, ...(script === undefined ? {} : { script, scriptWaitMs: 700 }), probe: PROBE });
const drawer = `(async () => { document.querySelector("#chart-drawer-tab").click(); await new Promise((r) => setTimeout(r, 500)); })()`;
const NOTE = "/explorer/?step=explorer-view-prospect#seed=42";
const batches: Batch[] = [
  {
    name: "ruled-own",
    site: join(SITES, "ruled"),
    shots: [
      shot(ROOMS.explorer, "zoomed/explorer-1024-ruled-explorer.png", then(pressZoom(4), openMenu("Explorer"))),
      shot(ROOMS.explorer, "zoomed/explorer-1024-ruled-atelier.png", then(pressZoom(4), openMenu("Atelier"))),
      shot(ROOMS.explorer, "focus/explorer-1024-ruled-press.png", focusPress("Explorer")),
      shot(ROOMS.explorer, "focus/explorer-1024-ruled-row.png", focusRow("Explorer", 0)),
      shot(ROOMS.explorer, "focus/explorer-1024-ruled-open-press.png", then(openMenu("Explorer"), focusPress("Explorer"))),
      shot(ROOMS.print, "focus/print-1024-ruled-atelier-open-press.png", then(openMenu("Atelier"), focusPress("Atelier"))),
      shot(ROOMS.explorer, "extra/explorer-1024-ruled-drawer-explorer.png", then(drawer, openMenu("Explorer"))),
      shot(ROOMS.explorer, "extra/explorer-1024-ruled-drawer-atelier.png", then(drawer, openMenu("Atelier"))),
      shot(NOTE, "arrival/explorer-1024-ruled.png"),
      shot(NOTE, "arrival/explorer-1024-ruled-explorer.png", openMenu("Explorer")),
      shot(NOTE, "arrival/explorer-1024-ruled-atelier.png", openMenu("Atelier")),
      shot(ROOMS.primer, "primer/primer-1024-ruled-explorer.png", openMenu("Explorer")),
      shot("/prospect/", "extra/prospect-1024-ruled-bare.png"),
      shot("/prospect/#seed=42", "extra/prospect-1024-ruled-carried.png"),
    ],
  },
  { name: "ruled-coming", site: join(SITES, "fiveopens"), shots: [shot(ROOMS.explorer, "extra/explorer-1024-fiveopens-rooms.png", openMenu("Rooms"))] },
  { name: "today-arrival", site: join(SITES, "today"), shots: [shot("/print-room/?step=print-room-pull", "arrival/print-1024-today.png"), shot(NOTE, "arrival/explorer-1024-today.png"), { ...shot("/print-room/?step=print-room-pull", "arrival/print-1280-today.png"), width: 1280, height: 800 }] },
];
const done = await shoot(batches);
for (const [name, rows] of done) writeFileSync(join(MEASURE, `${name}.json`), JSON.stringify(rows.map((r) => ({ out: r.out, url: r.url, ...(JSON.parse(r.probe!) as object) })), null, 1));
