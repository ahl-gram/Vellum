// Shared helpers for the Reading-Room-hosted suites (Issue #320), the reading-room suite's own kit among them; the room's settle is NOT the shared waitSettled, which keys on the Explorer's #verso-turn.
import { dropExpectedCancellations } from "./console.ts";
import type { Evaluate, SuiteContext } from "../types.ts";
import { bounce } from "./nav.ts";
import { chartDraw, jobText } from "./render-jobs.ts";

export const CHART_SVG = ".rf-chart svg:not(.voyage-overlay)";

export const makeRoom = (ctx: Pick<SuiteContext, "evaluate" | "send" | "sleep" | "PORT">) => {
  const { evaluate, send, sleep, PORT } = ctx;

  const boot = async (): Promise<boolean> => {
    for (let i = 0; i < 200; i++) {
      let ok: unknown = null;
      try {
        ok = await evaluate<boolean>(`typeof window.__vellumReadingRoomUsesWorker === "function"`);
      } catch {}
      if (ok) return true;
      await sleep(75);
    }
    return false;
  };

  // Issue #418: the status line still clears at the ARM, so this still means "armed and at rest"; the budget widens to 15s because the arm now waits out an off-thread travel order, and a worker that stops answering spends ROOM_TOUR_TIMEOUT_MS (6s) before the inline fallback arms anyway.
  const settled = async (): Promise<boolean> => {
    for (let i = 0; i < 300; i++) {
      let s: { svg: boolean; status?: string } | null = null;
      try {
        s = await evaluate<{ svg: boolean; status?: string }>(
          `({svg:!!document.querySelector(".rf-chart svg"),status:(document.querySelector(".rf-status")||{}).textContent})`,
        );
      } catch {}
      if (s && s.svg && s.status === "") return true;
      await sleep(50);
    }
    return false;
  };

  const goto = async (hash: string): Promise<boolean> => {
    await bounce(send, `http://127.0.0.1:${PORT}/reading-room/${hash}`);
    const booted = await boot();
    return booted && (await settled());
  };

  return { boot, settled, goto };
};

// Same Issue #220 domain as the Explorer ([0, 2*span], seam at the midpoint, a year at barMax/2 + (year - min)); the earliest year is the one position the seam already owns, so setYear clamps to min+1.
export const makeBar = (ctx: Pick<SuiteContext, "evaluate">) => {
  const { evaluate } = ctx;
  return {
    setYear: (y: number) =>
      evaluate<number | null>(
        `(()=>{const s=document.querySelector(".rf-range");const a=window.__vellumAgesState();const yy=Math.max(${y},a.min+1);s.value=String(Number(s.max)/2+(yy-a.min));s.dispatchEvent(new Event("input",{bubbles:true}));return window.__vellumAgesState().year;})()`,
      ),
    yearNow: () => evaluate<number | null>(`window.__vellumAgesState().year`),
    groupVis: (idx: number) =>
      evaluate<string>(
        `(()=>{const g=document.querySelector('.rf-chart #layer-settlements g.settlement[data-idx="${idx}"]');return g?(getComputedStyle(g).display==="none"?"hidden":"shown"):"(no-el)";})()`,
      ),
    roadsDisp: () =>
      evaluate<string>(
        `(()=>{const r=document.querySelector('.rf-chart #layer-roads');return r?getComputedStyle(r).display:"(no-el)";})()`,
      ),
    visibleGroups: () =>
      evaluate<number>(
        `[...document.querySelectorAll('.rf-chart #layer-settlements g.settlement')].filter((g)=>getComputedStyle(g).display!=="none").length`,
      ),
    // Issue #526: the sweep's own frame clock. The year is read synchronously inside the rAF callback so every sample carries the SAME pairing lag, which a rate fit cancels as an offset; a year read on a wall-clock timer instead carries a frame of quantization at each end, and that is what made the old RS30 read 2.76 to 4.31 on unchanged code.
    startSweepSamples: () =>
      evaluate<boolean>(`(()=>{window.__sweep={s:[],stop:false};
        const step=(t)=>{const a=window.__vellumAgesState();
          if(a&&a.year!==null)window.__sweep.s.push({t,year:a.year,pace:a.pace});
          if(!window.__sweep.stop)requestAnimationFrame(step);};
        requestAnimationFrame(step);return true;})()`),
    stopSweepSamples: () =>
      evaluate<{ t: number; year: number; pace: number }[]>(
        `(()=>{window.__sweep.stop=true;return window.__sweep.s;})()`,
      ),
    playLabel: () => evaluate<string>(`document.querySelector(".rf-play").textContent`),
    clickPlay: () => evaluate<undefined>(`document.querySelector(".rf-play").click()`),
  };
};

export const scrubFacts = (evaluate: Evaluate, seed: number) =>
  evaluate<{
    count: number;
    present: number;
    minFounded: number;
    earlyIdx: number;
    earlyFounded: number;
    lateIdx: number;
    lateFounded: number;
    lateNx: number;
    lateNy: number;
    ruinIdx: number;
    ruinYear: number | null;
    ruinFounded: number | null;
  }>(
    `(async()=>{
    const r=await window.__vellumRunInline(${jobText(chartDraw(seed))});
    const places=r.manifest.places,events=r.manifest.events,present=r.manifest.presentYear;
    const minFounded=Math.min(...places.map((p)=>p.founded));
    const living=places.filter((p)=>!p.ruined).slice().sort((a,b)=>a.founded-b.founded);
    const early=living[0];
    const later=living.find((p)=>p.founded>early.founded);
    const ruin=places.find((p)=>p.ruined);
    const ruinEv=ruin?events.find((e)=>e.settlement===ruin.idx&&e.kind==="ruin"):null;
    return{count:places.length,present,minFounded,
      earlyIdx:early.idx,earlyFounded:early.founded,
      lateIdx:later?later.idx:-1,lateFounded:later?later.founded:-1,
      lateNx:later?later.nx:-1,lateNy:later?later.ny:-1,
      ruinIdx:ruin?ruin.idx:-1,ruinYear:ruin?(ruinEv?ruinEv.year:present):null,
      ruinFounded:ruin?ruin.founded:null};
  })()`,
    true,
  );

export type HealthRule = { readonly favicon: "excused" | "counted" };

/** Suite-scoped console-error + 4xx delta: every suite after the health checkpoint must carry its own, or it drives the page with nothing watching for a thrown exception. */
export const scopedHealth = (
  ctx: Pick<SuiteContext, "check" | "consoleErrors" | "http4xx">,
  rule: HealthRule = { favicon: "excused" },
) => {
  const { check, consoleErrors, http4xx } = ctx;
  const errBase = consoleErrors.length;
  const httpBase = http4xx.length;
  const deltas = () => ({
    errs: dropExpectedCancellations(consoleErrors.slice(errBase)),
    http: http4xx.slice(httpBase).filter((u) => rule.favicon === "counted" || !/favicon/i.test(u)),
  });
  return {
    check: (label: string): void => {
      const { errs, http } = deltas();
      check(label, errs.length === 0 && http.length === 0, [...errs, ...http].join(" | ") || "clean");
    },
    checkApart: (consoleLabel: string, httpLabel: string): void => {
      const { errs, http } = deltas();
      check(consoleLabel, errs.length === 0, errs.join(" | ") || "clean");
      check(httpLabel, http.length === 0, http.join(" | ") || "none");
    },
  };
};
