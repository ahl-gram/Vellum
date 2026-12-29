// The Wayfarer's Ribbon's chart-room seats: the scroll as the sheet's one face, the Glass on it, the fit at the scroll's own aspect, the folio's lines and the itinerary on the slip, each row leaning the Glass on its stretch. app.ts stays the conductor.
import type { Room } from "../shared/room.ts";
import { bindZoomRoom } from "../shared/zoom-room.ts";
import { contentsRow, type RowPart } from "../shared/contents-row.ts";
import { gestureBox, transformFromCamera } from "../shared/camera.ts";
import { RIBBON_W, RIBBON_H } from "../../itinerary/finished.ts";
import { rowText } from "./row-text.ts";
import type { RibbonPlateData, RibbonRow } from "../explorer/ribbon-job.ts";
import type { PlateDress } from "../explorer/prospect-job.ts";

const LEAN_K = 2.6;

export interface RoomFurniture {
  readonly stage: HTMLElement;
  readonly sheet: HTMLElement;
  readonly viewport: HTMLElement;
  readonly map: HTMLElement;
  readonly plate: HTMLImageElement;
  readonly slipTitle: HTMLElement;
  readonly slipWhere: HTMLElement;
  readonly fallback: HTMLElement;
  readonly itinerary: HTMLElement;
  readonly folioTitle: HTMLElement;
  readonly folioSub: HTMLElement;
  readonly unrolled: HTMLElement;
}

export interface Sheet {
  readonly room: Room;
  readonly rebase: () => void;
  readonly lean: (nx: number, ny: number) => void;
}

export function bindRibbonRoom(roomEls: RoomFurniture): Sheet {
  const { zoom, room } = bindZoomRoom({
    frame: roomEls.stage,
    sheet: roomEls.sheet,
    viewport: roomEls.viewport,
    target: roomEls.map,
    aspect: () => RIBBON_W / RIBBON_H,
  });
  return {
    room,
    rebase: () => zoom.rebase(),
    lean: (nx, ny) => {
      const { W, H } = gestureBox(roomEls.viewport);
      zoom.zoomTo(transformFromCamera({ cx: nx, cy: ny, k: LEAN_K }, W, H));
    },
  };
}

type Facts = Omit<RibbonPlateData, "svg" | "options" | "reachable">;

export function showPlate(
  roomEls: RoomFurniture,
  res: Pick<Facts, "fromName" | "toName">,
  seed: number,
  url: string,
): void {
  roomEls.plate.src = url;
  roomEls.plate.alt = `The road from ${res.fromName} to ${res.toName}, chart ${seed}`;
  roomEls.plate.hidden = false;
}

export function writeFolio(roomEls: RoomFurniture, res: Facts, seed: number, dress: PlateDress, ms: number): void {
  roomEls.folioTitle.textContent = `${res.fromName} to ${res.toName} · Chart № ${seed}`;
  roomEls.folioTitle.dataset.chart = String(seed);
  roomEls.folioSub.textContent = `${res.title} · the road as the wayfarers' chain measured it, An. ${res.year}`;
  roomEls.unrolled.textContent = `unrolled in ${ms}ms · ${Math.round(res.leagues)} leagues · ${dress}`;
}

const inline = (tag: "strong" | "em", text: string): HTMLElement => {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
};

function prospectLink(town: string, href: string): HTMLAnchorElement {
  const a = document.createElement("a");
  a.className = "row-prospect";
  a.href = href;
  a.setAttribute("aria-label", `See ${town} in The Prospect`);
  a.textContent = "prospect";
  return a;
}

function rowNode(
  r: RibbonRow,
  prospect: string | null,
  onLean: (row: RibbonRow, li: HTMLLIElement) => void,
): HTMLLIElement {
  const li = document.createElement("li");
  li.className = r.kind;
  li.dataset.nx = String(r.nx);
  li.dataset.ny = String(r.ny);
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "lean";
  btn.title = "Lean the Glass on this stretch";
  const { strong, em } = rowText(r);
  const parts: RowPart[] = [];
  if (strong !== null) parts.push(inline("strong", strong), " ");
  if (em !== "") parts.push(inline("em", em));
  btn.append(...contentsRow(String(Math.round(r.leagues)), parts));
  btn.addEventListener("click", () => onLean(r, li));
  li.append(btn);
  if (prospect !== null) li.append(prospectLink(r.text, prospect));
  return li;
}

export function writeItinerary(
  roomEls: RoomFurniture,
  res: Facts,
  note: string | null,
  prospectOf: (row: RibbonRow) => string | null,
  onLean: (row: RibbonRow, li: HTMLLIElement) => void,
): void {
  roomEls.slipTitle.textContent = `${res.fromName} to ${res.toName}`;
  roomEls.slipWhere.textContent = `${Math.round(res.leagues)} leagues · in ${res.realm ?? res.title} · An. ${res.year}`;
  roomEls.fallback.textContent = note ?? "";
  roomEls.fallback.hidden = note === null;
  roomEls.itinerary.replaceChildren(...res.events.map((r) => rowNode(r, prospectOf(r), onLean)));
}

export function markLeaned(roomEls: RoomFurniture, li: HTMLLIElement | null): void {
  for (const el of roomEls.itinerary.children) el.classList.toggle("on", el === li);
}
