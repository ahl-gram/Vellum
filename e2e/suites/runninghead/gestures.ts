// The rise of the top line's own link and of a menu's row under a real pointer (Issue #779 part 2h; Issue #1351).
import { mouseMove } from "../../support/input.ts";
import type { Payload } from "../../types.ts";
import type { RunningHeadKit } from "./kit.ts";

export const PORTFOLIO = "/explorer/portfolio/";

type Link = { x: number; y: number; reach: boolean; hover: boolean; moving: number; t: string; probe: string } | null;
const NAME = "header.chrome nav.rooms > a";
const ROW = "header.chrome .menu[open] .menu-sheet li:last-child > a";
const LINK = (
  selector: string,
): Payload<Link> => `(() => { const a = document.querySelector(${JSON.stringify(selector)}); if (!a) return null;
  const r = a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, e = document.elementFromPoint(x, y);
  const probe = document.createElement("div"); probe.style.transform = "translateY(var(--raise))"; document.body.appendChild(probe);
  const p = getComputedStyle(probe).transform; probe.remove();
  return { x, y, reach: !!e && (e === a || a.contains(e)), hover: a.matches(":hover"), moving: a.getAnimations().length,
    t: getComputedStyle(a).transform, probe: p }; })()`;

const fOf = (m: string): number | null => {
  const v = /^matrix\(([^)]+)\)$/.exec(m)?.[1]?.split(", ").map(Number);
  return v && v.length === 6 ? v[5]! : null;
};

async function raised({ evaluate, send, sleep }: RunningHeadKit, selector: string): Promise<Link> {
  let last = await evaluate(LINK(selector));
  if (last) await mouseMove(send, last.x, last.y);
  for (let i = 0; i < 20 && last; i++) {
    last = await evaluate(LINK(selector));
    if (last && last.hover && last.moving === 0) break;
    await sleep(50);
  }
  return last;
}

export async function rh31Raise(k: RunningHeadKit): Promise<void> {
  if (!(await k.visit("/faq/"))) throw new Error("RH31: the Q & A never loaded");
  try {
    const name = await raised(k, NAME);
    await k.evaluate(
      `(() => { document.querySelector("header.chrome .menu:last-of-type").open = true; return true; })()`,
    );
    const reads = [name, await raised(k, ROW)];
    const rises = reads.every((r) => {
      const f = r ? fOf(r.t) : null;
      return !!r && r.reach && r.hover && f !== null && f === fOf(r.probe) && f !== 0;
    });
    k.check(
      "RH31 the one name on the top line that is a page, and the last row of the last menu, opened by script, each rise by the house raise under the hand (Issue #1351)",
      rises,
      JSON.stringify(reads),
    );
  } finally {
    await mouseMove(k.send, 1, 700);
  }
}
