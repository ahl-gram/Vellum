// Issue #1616: node out/1616-second/timing/node.ts : the times in Node, in milliseconds, the first run and the median of six after it. Run it with nothing else running.
import { LOOKS } from "../mock/looks.ts";
import { JOBS, once, tell } from "./work.ts";
for (const job of JOBS) { const runs = Array.from({ length: 7 }, () => once(job, LOOKS.deep, () => performance.now()).split); console.log(`Node ${process.version}, ${tell(job.id, runs[0]!, runs.slice(1))}`); }
