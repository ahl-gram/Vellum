// The Primer's drift check over the Reading Room's ladder (Issue #1252): every step at 1280x800 with motion reduced, where the pace stands down, and its pace step read again there with motion on; and the Journal's road carrying its step into the Ribbon by the press that leaves, never by the press that asks (Issue #1258 ruling 1).
import { ROAD_ASK } from "../../src/site/shared/living-chart/voyage-log-panel.ts";
import { handStepFor, handSteps, stepAddress } from "../../src/site/shared/primer/hand-steps.ts";
import { onward } from "../../src/site/shared/primer/hand-words.ts";
import { LADDERS } from "../../src/site/shared/primer/ladders.ts";
import { READING_ROOM } from "../../src/site/shared/primer/reading-room.ts";
import { PRIMER_STORE_KEY } from "../../src/site/shared/primer/seals.ts";
import { click } from "../../src/site/shared/primer/shape.ts";
import { perform, press } from "../support/primer-acts.ts";
import { primerKit, walkLadder } from "../support/primer-walk.ts";
import { withReducedMotion } from "../support/reduced-motion.ts";
import { makeSettle } from "../support/settle.ts";
import { makeStep } from "../support/step.ts";
import type { Payload, SuiteContext } from "../types.ts";

const DESK = { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false } as const;
const ROAD = ".journal-dock .cr-road";

type Seen = {
  readonly path: string;
  readonly search: string;
  readonly sealed: boolean;
  readonly told: boolean;
  readonly label: string | null;
  readonly keyed: readonly string[];
  readonly done: string | null;
  readonly next: string | null;
};
const SEEN = (id: string): Payload<Seen> => `(() => {
  const t = (e) => (e ? e.textContent.replace(/\\s+/g, " ").trim() : null);
  const n = document.querySelector(".primer-slip");
  return {
    path: location.pathname,
    search: location.search,
    sealed: (localStorage.getItem(${JSON.stringify(PRIMER_STORE_KEY)}) || "").split(",").includes(${JSON.stringify(id)}),
    told: !!document.querySelector(${JSON.stringify(`${ROAD}[href]`)}),
    label: t(document.querySelector(${JSON.stringify(`${ROAD} .cr-road-label`)})),
    keyed: [...document.querySelectorAll("a[href]")].filter((a) => !a.closest(".primer-slip")).map((a) => a.getAttribute("href")).filter((h) => new URL(h, location.href).searchParams.has("step")),
    done: n ? t(n.querySelector(".primer-slip-said > span")) : null,
    next: n ? t(n.querySelector(".primer-slip-next")) : null,
  };
})()`;

async function roadChecks(ctx: SuiteContext): Promise<void> {
  const step = makeStep(ctx);
  const k = primerKit(ctx, "/reading-room/");
  const across = makeSettle({ ...ctx, tolerant: true });
  await ctx.send("Emulation.setDeviceMetricsOverride", DESK);
  await withReducedMotion(ctx, async () => {
    await step(
      "PW1 the Journal's road carries its step by the press that leaves: the press that asks Leave the voyage? seals nothing and carries nothing, and the press after it opens the Ribbon with the step's note done, the store holding it and the key gone from the address",
      async () => {
        const road = handStepFor(handSteps(LADDERS), "reading-room-road", "/reading-room/");
        if (road === null) throw new Error("PW1: no reading-room-road opens the Reading Room");
        await k.bare("PW1");
        const threw = await k.arrive(stepAddress(road.id, road.at), "PW1");
        if (threw !== null) throw new Error(`PW1: the room threw while it opened: ${threw.slice(0, 300)}`);
        await k.settle(SEEN(road.id), (d) => d.told, "PW1: the road is told", k.waitTries);
        await perform(k, click(ROAD), "PW1 the press that asks");
        const asked = await k.settle(SEEN(road.id), (d) => d.label === ROAD_ASK, "PW1: the road asks", k.waitTries);
        k.check(
          "PW1 (a) the press the Journal holds back to ask seals nothing, the key stays and no road outside the note carries it",
          !asked.sealed && asked.search.includes(`step=${road.id}`) && asked.keyed.length === 0,
          JSON.stringify(asked),
        );
        await press(k, { kind: "click", css: ROAD });
        const there = await across(
          SEEN(road.id),
          (d) => d.path === "/ribbon/" && d.done !== null,
          "PW1: the Ribbon shows the step done",
          k.waitTries,
        );
        k.check(
          "PW1 (b) the press that leaves opens the Ribbon with the note saying what the step did and turning onward, the store holding the step and the key gone from the address",
          there.done === road.see &&
            there.next === onward(road.next?.word ?? null) &&
            there.sealed &&
            !there.search.includes("step="),
          JSON.stringify(there),
        );
      },
    );
  });
}

export async function run(ctx: SuiteContext): Promise<void> {
  await walkLadder(
    ctx,
    READING_ROOM,
    "PW0 the Reading Room's ladder logged no console error and fetched nothing that answered 4xx",
  );
  await roadChecks(ctx);
}
