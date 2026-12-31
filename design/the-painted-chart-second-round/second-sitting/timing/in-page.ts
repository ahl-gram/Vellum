// Issue #1616: the same work timed in a browser's page, with the time the browser takes to read the finished picture. Bundled by page.ts.
import { LOOKS } from "../mock/looks.ts";
import { JOBS, once, tell, type Split } from "./work.ts";
const lines: string[] = [];
const pause = (ms: number): Promise<void> => new Promise((r) => { setTimeout(r, ms); });
const go = async (): Promise<void> => {
  for (const job of JOBS) {
    const runs: Split[] = [], reads: number[] = [];
    for (let i = 0; i < 7; i++) { const { split, jpg } = once(job, LOOKS.deep, () => performance.now()); runs.push(split); const t = performance.now(), b = await createImageBitmap(new Blob([jpg as BlobPart], { type: "image/jpeg" })); reads.push(performance.now() - t); b.close(); await pause(60); }
    lines.push(tell(job.id, runs[0]!, runs.slice(1), { "read by the browser": [...reads].sort((a, b) => a - b)[3]! }));
  }
  (globalThis as unknown as { told: string }).told = `${navigator.userAgent.match(/(?:Headless)?Chrome\/[\d.]+/)?.[0] ?? "browser"}\n${lines.join("\n")}`;
};
void go();
