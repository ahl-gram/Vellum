// Issue #1611. The names of capitals, of the other realms' seats, and of realms, as each sheet prints them: read off the drawn nodes themselves, so nothing here can disagree with a chart.
import type { SvgNode } from "../../../src/render/svg.ts";
import type { World } from "../../../src/world/types.ts";
import type { SheetPlan } from "./sheet.ts";

export type Word = { readonly kind: "capital" | "seat" | "realm"; readonly realm: number; readonly text: string; readonly x: number; readonly y: number; readonly anchor: string; readonly fs: number; readonly ls: number; readonly weight: string; readonly face: string; readonly slant: boolean };
const kids = (n: SvgNode): SvgNode[] => n.children.filter((c): c is SvgNode => typeof c !== "string");
export const every = (n: SvgNode): SvgNode[] => [n, ...kids(n).flatMap(every)];
const wordOf = (n: SvgNode, kind: Word["kind"], realm: number): Word => ({ kind, realm, text: String(n.children[0]), x: Number(n.attrs["x"]), y: Number(n.attrs["y"]), anchor: String(n.attrs["text-anchor"] ?? "start"), fs: Number(n.attrs["font-size"]), ls: Number(n.attrs["letter-spacing"] ?? 0), weight: String(n.attrs["font-weight"] ?? "400"), face: String(n.attrs["font-family"]), slant: n.attrs["font-style"] === "italic" });
const isText = (n: SvgNode): boolean => n.tag === "text" && n.attrs["aria-hidden"] !== "true";
const realmIn = (world: World, text: string): number => world.names.realms.findIndex((r) => r.toUpperCase() === text.toUpperCase());

export function paintedWords(plan: SheetPlan): Word[] {
  const { world } = plan, seats = world.realms.seats;
  return [
    ...plan.placed.filter((p) => p.seat.tier === "capital" || p.seat.tier === "seat").map((p) => wordOf(p.node, p.seat.tier as "capital" | "seat", seats.indexOf(p.seat.i))),
    ...plan.realmNodes.filter(isText).map((n) => wordOf(n, "realm", realmIn(world, String(n.children[0])))),
  ];
}
/** The same off a sheet of today's: the settlements' layer says whose name each is by its number, a realm's name is known by its words. */
export function todaysWords(world: World, settlements: SvgNode, features: SvgNode): Word[] {
  const seats = world.realms.seats;
  return [
    ...kids(settlements).flatMap((g): Word[] => { const i = Number(g.attrs["data-idx"]), r = seats.indexOf(i), t = kids(g).find(isText); return r < 0 || !t ? [] : [wordOf(t, world.settlements[i]!.kind === "capital" ? "capital" : "seat", r)]; }),
    ...every(features).filter((n) => isText(n) && n.children.length === 1 && typeof n.children[0] === "string" && realmIn(world, String(n.children[0])) >= 0 && Number(n.attrs["font-weight"]) >= 400 && n.attrs["font-weight"] !== undefined).map((n) => wordOf(n, "realm", realmIn(world, String(n.children[0])))),
  ];
}
