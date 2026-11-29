// Render worker plumbing: world-gen + SVG render run in ./worker.ts off the main thread, falling back to the same engine inline, which runInline loads from ./inline-jobs.ts the first time it is asked.
import type { RenderOptions } from "../../render/map-renderer.ts";
import type { PlaceManifest } from "../../render/place-manifest.ts";
import type { Survey } from "../../render/survey.ts";
import type { PlateDress, ProspectPlateResult } from "./prospect-job.ts";
import type { RibbonPlateData } from "./ribbon-job.ts";
import { createPlaceGate } from "./place-gate.ts";
import { createPlaceLoader, placeOfJob } from "./place-fetch.ts";
import type { PlaceText } from "./place-source.ts";
import type { Site } from "../../render/voyage-route.ts";
import type { AtlasDocumentData } from "../../atlas/document.ts";
import type { ClimateBand } from "../../climate/climate.ts";
import type { StyleName } from "../../render/style.ts";
import type { MapType, UvWindow } from "../../terrain/heightfield.ts";
import type { WorldRecipe } from "../../world/types.ts";
import type { PlateView } from "../shared/address-grammar.ts";
import type { HamletPlace } from "../../society/hamlets.ts";

export interface DrawJob {
  readonly kind: "draw";
  readonly seed: number;
  readonly overrides?: Partial<WorldRecipe>;
  readonly render: RenderOptions;
}

export interface RegionJob {
  readonly kind: "region";
  readonly seed: number;
  readonly overrides?: Partial<WorldRecipe>;
  readonly window: UvWindow;
  readonly gridW: number;
  readonly gridH: number;
  /** The LOD band INDEX (0..3) to echo back, not a climate band. */
  readonly band: number;
  readonly render: RenderOptions;
  /** Honored for back-compat when given (Issue #169); the Explorer's client sends none. */
  readonly title?: string;
}

export interface AtlasJob {
  readonly kind: "atlas";
  readonly seed: number;
  readonly overrides?: Partial<WorldRecipe>;
  readonly width?: number;
  readonly bannerStyle?: StyleName;
}

export interface ProspectJob {
  readonly kind: "prospect";
  readonly seed: number;
  readonly overrides?: Partial<WorldRecipe>;
  readonly index: number | null;
  readonly hamlet: HamletPlace | null;
  readonly dress: PlateDress;
  readonly year: number | null;
  readonly view: PlateView;
}

export interface RibbonJob {
  readonly kind: "ribbon";
  readonly seed: number;
  readonly overrides?: Partial<WorldRecipe>;
  readonly from: number | null;
  readonly to: number | null;
  readonly dress: PlateDress;
}

/** Issue #373: the Issue #184 travel matrix, off the main thread. Self-contained on purpose (no seed lookup, no world rebuild): the inputs ARE the world facts the router walks, so the two sides cannot compute over different worlds. */
export interface TourJob {
  readonly kind: "tour";
  readonly seed: number;
  readonly sites: ReadonlyArray<Site>;
  readonly survey: Survey;
  readonly ports: ReadonlyArray<number>;
}

export type RenderJob = DrawJob | RegionJob | AtlasJob | ProspectJob | RibbonJob | TourJob;

export interface DrawResult {
  readonly ok: true;
  readonly svg: string;
  readonly manifest: PlaceManifest;
  readonly survey: Survey;
  readonly title: string;
  readonly subtitle: string;
  readonly mapType: MapType;
  readonly band: ClimateBand;
}

export interface RegionResult {
  readonly ok: true;
  readonly svg: string;
  readonly manifest: PlaceManifest;
  readonly window: UvWindow;
  readonly band: number;
  readonly title: string;
  readonly worldTitle: string;
  readonly cached: boolean;
}

export interface AtlasResult {
  readonly ok: true;
  readonly atlas: AtlasDocumentData;
}

export type ProspectResult = ProspectPlateResult & { readonly ok: true };

export type RibbonResult = RibbonPlateData & { readonly ok: true };

export interface TourResult {
  readonly ok: true;
  readonly order: ReadonlyArray<number>;
}

export type JobResult = DrawResult | RegionResult | AtlasResult | ProspectResult | RibbonResult | TourResult;

type Envelope = { readonly id: number; readonly place?: PlaceText };

export type WorkerRequest =
  | (DrawJob & Envelope)
  | (RegionJob & Envelope)
  | (AtlasJob & Envelope)
  | (ProspectJob & Envelope)
  | (RibbonJob & Envelope)
  | (TourJob & Envelope);

// The optional never-set fields keep the plain `d.id == null` and `e.data.ready` guards below narrowing under strict TS.
export type WorkerResponse =
  | (JobResult & { readonly id: number; readonly ready?: undefined })
  | { readonly id: number; readonly ok: false; readonly error: string; readonly ready?: undefined }
  | { readonly ready: true; readonly id?: undefined };

let worker: Worker | null = null;
let reqId = 0;
type PendingJob = {
  readonly resolve: (result: JobResult) => void;
  readonly reject: (err: Error) => void;
};
const pending = new Map<number, PendingJob>();
let inlineAnswering: Promise<unknown> = Promise.resolve();

function onJobMessage(e: MessageEvent<WorkerResponse>): void {
  const d = e.data;
  if (d.id == null) return;
  const p = pending.get(d.id);
  if (!p) return;
  pending.delete(d.id);
  if (d.ok) p.resolve(d);
  else p.reject(new Error(d.error || "worker error"));
}

export function runInline(msg: DrawJob): Promise<DrawResult>;
export function runInline(msg: RegionJob): Promise<RegionResult>;
export function runInline(msg: AtlasJob): Promise<AtlasResult>;
export function runInline(msg: ProspectJob): Promise<ProspectResult>;
export function runInline(msg: RibbonJob): Promise<RibbonResult>;
export function runInline(msg: TourJob): Promise<TourResult>;
export function runInline(msg: RenderJob): Promise<JobResult>;
export async function runInline(msg: RenderJob): Promise<JobResult> {
  const { answerInline } = await import("./inline-jobs.ts");
  return answerInline(msg);
}

export const loadPlace = createPlaceLoader((url) => fetch(url));
const throughPlace = createPlaceGate(loadPlace);

export function runJob(msg: DrawJob): Promise<DrawResult>;
export function runJob(msg: RegionJob): Promise<RegionResult>;
export function runJob(msg: AtlasJob): Promise<AtlasResult>;
export function runJob(msg: ProspectJob): Promise<ProspectResult>;
export function runJob(msg: RibbonJob): Promise<RibbonResult>;
export function runJob(msg: TourJob): Promise<TourResult>;
/** The Chart Table's two sheet kinds as one argument: `thumbJobFor` in ./chart-drawer.ts answers with either, and without this the union falls to the catch-all below, whose result union carries no `svg`. */
export function runJob(msg: RegionJob | ProspectJob): Promise<RegionResult | ProspectResult>;
export function runJob(msg: RenderJob): Promise<JobResult>;
export function runJob(msg: RenderJob): Promise<JobResult> {
  return throughPlace(placeOfJob(msg), (place) => send(msg, place));
}

function send(msg: RenderJob, place: PlaceText | null): Promise<JobResult> {
  if (worker) {
    const id = ++reqId;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      worker!.postMessage({ ...msg, id, ...(place === null ? {} : { place }) });
    });
  }
  // No worker: defer a macrotask so the status line paints before the main thread blocks on the inline render.
  const next = inlineAnswering.then(
    () =>
      new Promise<JobResult>((resolve) => {
        setTimeout(() => {
          resolve(runInline(msg));
        }, 0);
      }),
  );
  inlineAnswering = next.catch(() => undefined);
  return next;
}

export function usesWorker(): boolean {
  return worker !== null;
}

function connect(): Promise<Worker | null> {
  return new Promise((resolve) => {
    let w: Worker;
    try {
      w = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    } catch {
      resolve(null);
      return;
    }
    let settled = false;
    const fail = () => {
      if (settled) return;
      settled = true;
      try {
        w.terminate();
      } catch {}
      resolve(null);
    };
    const timer = setTimeout(fail, 4000);
    w.onerror = fail;
    w.onmessage = (e: MessageEvent<WorkerResponse>) => {
      if (settled || !e.data.ready) return;
      settled = true;
      clearTimeout(timer);
      w.onmessage = onJobMessage;
      w.onerror = (ev: { preventDefault?: () => void }) => {
        if (ev.preventDefault) ev.preventDefault();
        worker = null;
        for (const [, p] of pending) p.reject(new Error("the render worker crashed"));
        pending.clear();
      };
      resolve(w);
    };
  });
}

export async function initWorker(): Promise<void> {
  worker = await connect();
}
