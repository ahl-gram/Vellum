import type { ProspectPlateResult } from "../explorer/prospect-job.ts";
import type { PlateView } from "../shared/address-grammar.ts";

type Facts = Omit<ProspectPlateResult, "svg">;

const NOUN: Readonly<Record<PlateView, string>> = { rise: "Prospect", above: "Bird's-eye", plan: "Plan" };

/** One spelling of a plate's name for both site surfaces that show one, the Prospect's folio and the Chart Table's cutting; a prospect job's own `title` is the WORLD's, so neither can take it from the result. */
export const prospectTitle = (name: string, view: PlateView): string => `The ${NOUN[view]} of ${name}`;

export const plateName = (name: string, view: PlateView): string => `The ${NOUN[view].toLowerCase()} of ${name}`;

const ERA_WORD = { "before-founding": "Before the founding", standing: "Standing", ruined: "Ruined" } as const;

export function eraLine(r: Pick<Facts, "era" | "year">): string {
  return `${ERA_WORD[r.era]} · An. ${r.year}`;
}

export function whereLine(r: Pick<Facts, "era" | "epithet" | "founded">): string {
  return r.era === "before-founding" ? r.epithet : `${r.epithet} · founded An. ${r.founded}`;
}

const DRAWN: Readonly<Record<PlateView, string>> = {
  rise: "drawn side-on from the town's own ground",
  above: "drawn from above, as a bird sees the town and its country",
  plan: "drawn in plan, as a surveyor lays the town on paper",
};

export const HAMLET_DRAWN = "drawn side-on from the hamlet's own ground";

export const HAMLET_GLOSS =
  "The same hamlet, chart and year always press the same plate, with the water the close-up you came from drew beside it. Open another settlement's prospect from its card in the Explorer.";

export function subLine(r: Pick<Facts, "title" | "formerName" | "view" | "hamlet">): string {
  return r.formerName
    ? `${r.title} · once called ${r.formerName}`
    : `${r.title} · ${r.hamlet === null ? DRAWN[r.view] : HAMLET_DRAWN}`;
}
