// The travel matrix as a job, called by ./worker.ts and by the backup copy in ./inline-jobs.ts, so the itinerary cannot depend on which thread computed it.
import { prepareVoyageRouter, type Site } from "../../render/voyage-route.ts";
import { refineTour } from "../../render/voyage-tour.ts";
import type { Survey } from "../../render/survey.ts";

export interface TourJobInput {
  readonly sites: ReadonlyArray<Site>;
  readonly survey: Survey;
  readonly ports: ReadonlyArray<number>;
}

export function tourOrderFor(job: TourJobInput): ReadonlyArray<number> {
  return refineTour(job.ports, prepareVoyageRouter(job.sites, job.survey).legLength);
}
