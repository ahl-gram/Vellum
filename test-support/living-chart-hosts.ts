// Shared hosts and recorders for the living-chart boundary suites; outside test/ so node --test does not collect it. The engine is imported DYNAMICALLY inside the functions that need it, so importing this helper cannot smuggle the engine past the no-DOM import guard.
import type { LivingChart } from "../src/site/shared/living-chart/index.ts";
import type { VoyageLogPanel } from "../src/site/shared/living-chart/voyage-log-panel.ts";
import type { PlaceManifest, PlateTarget } from "../src/render/place-manifest.ts";
import type { Survey } from "../src/render/survey.ts";
import type { World } from "../src/world/types.ts";
import type { El } from "./element-shim.ts";

/** The engine's whole public surface; the suites pin the SAME list for both host shapes. */
export const API = [
  "buildPlaceOverlay",
  "onDocKeydown",
  "onDocClick",
  "reclampCard",
  "relabelLay",
  "hideCard",
  "applyAges",
  "rearmAges",
  "exitAges",
  "clearAges",
  "agesSnapToRest",
  "agesState",
  "agesDragStart",
  "agesDragEnd",
  "applyScrub",
  "exitScrub",
  "clearScrub",
  "cancelScrubRaf",
  "pauseScrub",
  "togglePlay",
  "setPace",
  "onManualScrub",
  "scrubTo",
  "scrubSnapToPresent",
  "scrubState",
  "applyVoyage",
  "rearmVoyage",
  "exitVoyage",
  "clearVoyage",
  "cancelVoyageRaf",
  "voyageSnapToRest",
  "voyageStepTo",
  "voyagePaintAt",
  "voyagePlan",
  "voyageLog",
  "voyageDays",
  "voyageLegGeometry",
  "syncRestingTrack",
  "destroy",
] as const;

/** A plain empty element: construction may only STORE refs, so this is enough for it. */
export const bareEl = (): HTMLElement => ({}) as unknown as HTMLElement;

/** A status line recording every WRITE, so "the engine posted nothing" is provable: bareEl swallows the assignment, and the host's whole settle signal is this element staying "". */
export function recordingStatus(): { el: HTMLElement; writes: string[] } {
  const writes: string[] = [];
  const el = {
    get textContent(): string {
      return writes[writes.length - 1] ?? "";
    },
    set textContent(v: string) {
      writes.push(v);
    },
  };
  return { el: el as unknown as HTMLElement, writes };
}

/** An empty chart mount that records what was ASKED; deliberately not a selector engine. */
export function emptyMount(): { el: HTMLElement; asked: string[] } {
  const asked: string[] = [];
  const mount = {
    querySelector: (sel: string) => {
      asked.push(sel);
      return null;
    },
    querySelectorAll: (sel: string) => {
      asked.push(sel);
      return [] as unknown[];
    },
  };
  return { el: mount as unknown as HTMLElement, asked };
}

/** A mount pre-holding two voyage overlay stubs, recording an ordered ask/remove/append ledger; deliberately not a selector engine. */
export function stackedMount(): { el: HTMLElement; ledger: string[] } {
  const ledger: string[] = [];
  const held = ["first", "second"].map((name) => ({
    remove: () => ledger.push(`remove:${name}`),
  }));
  const mount = {
    querySelectorAll: (sel: string) => {
      ledger.push(`ask:${sel}`);
      return held;
    },
    // Answers the SINGULAR form too: a mount that lacked the method would red the querySelector mutation with a TypeError, proving the double incomplete rather than the behaviour wrong.
    querySelector: (sel: string) => {
      ledger.push(`ask1:${sel}`);
      return held[0]!;
    },
    appendChild: (kid: { getAttribute(name: string): string | null }) => {
      ledger.push(`append:${kid.getAttribute("class")}`);
      return kid;
    },
  };
  return { el: mount as unknown as HTMLElement, ledger };
}

/** The margin log is a SIBLING of the mount, so no mount ledger can see it, and barlessLogPanel's own hideLog records nothing: this call ledger is the only way to prove a bail hid the journal it left behind. */
export async function recordingLogPanel(): Promise<{ panel: VoyageLogPanel; calls: string[] }> {
  const { barlessLogPanel } = await import("../src/site/shared/living-chart/no-bar.ts");
  const base = barlessLogPanel();
  const calls: string[] = [];
  const panel: VoyageLogPanel = {
    ...base,
    revealLog: (rows, arrived) => {
      calls.push(`reveal:${arrived}`);
      base.revealLog(rows, arrived);
    },
    hideLog: () => {
      calls.push("hide");
      base.hideLog();
    },
  };
  return { panel, calls };
}

/** The host's optional verso surface, recording so a paint or clear is provable. */
export function recordingSink(): {
  sink: { paint(p: string, v: string): void; clear(): void };
  calls: string[];
} {
  const calls: string[] = [];
  return {
    calls,
    sink: {
      paint: (p: string, v: string) => calls.push(`paint:${p}|${v}`),
      clear: () => calls.push("clear"),
    },
  };
}

/** Recording stand-in for an ages chamber painter: every property logs its own name, so the EXACT delegation set is assertable. */
export function recordingChamber(): { calls: string[]; as<T>(): T } {
  const calls: string[] = [];
  const proxy = new Proxy({}, { get: (_t, prop: string) => () => calls.push(prop) });
  return { calls, as: <T>() => proxy as T };
}

/** A scrubber whose elements record writes: enough to tell the REAL instrument and journal from the no-DOM stand-ins. */
export function recordingBar(): { bar: Record<string, unknown>; writes: string[] } {
  const writes: string[] = [];
  const node = (name: string) => ({
    hidden: undefined as boolean | undefined,
    textContent: undefined as string | undefined,
    min: "",
    max: "",
    step: "",
    replaceChildren: () => writes.push(`${name}.replaceChildren`),
    removeAttribute: (attr: string) => writes.push(`${name}.removeAttribute:${attr}`),
    setAttribute: (attr: string) => writes.push(`${name}.setAttribute:${attr}`),
    appendChild: () => writes.push(`${name}.appendChild`),
  });
  return {
    writes,
    bar: {
      panel: node("panel"),
      playBtn: node("playBtn"),
      range: node("range"),
      year: node("year"),
      sig: node("sig"),
      strip: node("strip"),
    },
  };
}

// A REAL seed-42 world: a synthetic grid would route zero legs and pass proving nothing; the ~1.5s generation is paid once, lazily, and the world is never mutated.
let world42: { manifest: PlaceManifest; survey: Survey; world: World } | null = null;

export async function realWorld(): Promise<{ manifest: PlaceManifest; survey: Survey; world: World }> {
  if (world42) return world42;
  const [{ installShim }, { defaultRecipe, generateWorld }, { buildPlaceManifest }, { buildSurvey }] =
    await Promise.all([
      import("./element-shim.ts"),
      import("../src/world/generate.ts"),
      import("../src/render/place-manifest.ts"),
      import("../src/render/survey.ts"),
    ]);
  installShim();
  const world = generateWorld(defaultRecipe(42));
  world42 = {
    world,
    manifest: buildPlaceManifest(world, 1500),
    survey: buildSurvey(world.elev, world.seaLevel, world.roads),
  };
  return world42;
}

export async function barlessHost(opts?: {
  prospectHref?: (target: PlateTarget) => string;
  ribbonHref?: (idx: number) => string;
  layProspect?: {
    state: (target: PlateTarget) => { label: string; refuses: boolean };
    lay: (target: PlateTarget) => void;
  };
}): Promise<{ lc: LivingChart; mount: El; calls: string[] }> {
  const [{ El }, { createLivingChart }] = await Promise.all([
    import("./element-shim.ts"),
    import("../src/site/shared/living-chart/index.ts"),
  ]);
  await realWorld(); // installs the shim before any element is built
  const mount = new El("div");
  const { sink, calls } = recordingSink();
  const lc = createLivingChart({
    mapEl: mount as unknown as HTMLElement,
    statusEl: new El("p") as unknown as HTMLElement,
    restingTrackSink: sink,
    ...(opts && opts.prospectHref ? { prospectHref: opts.prospectHref } : {}),
    ...(opts && opts.ribbonHref ? { ribbonHref: opts.ribbonHref } : {}),
    ...(opts && opts.layProspect ? { layProspect: opts.layProspect } : {}),
  });
  return { lc, mount, calls };
}
