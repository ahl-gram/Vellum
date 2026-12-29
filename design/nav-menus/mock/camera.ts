// Issue #1351 round: the shared camera (`scripts/design/shoot.ts`) run as its own command, one browser to a site root and a few at once, with reduced motion; a shot carrying a 4xx response or a console error, or a page wider than its window, fails the run.
import { spawn } from "node:child_process";
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { MEASURE, TREE } from "./paths.ts";

export type Clip = { readonly x: number; readonly y: number; readonly width: number; readonly height: number; readonly scale?: number };
export type Shot = { readonly url: string; readonly width: number; readonly height: number; readonly mobile: false; readonly out: string; readonly waitMs?: number; readonly script?: string; readonly scriptWaitMs?: number; readonly probe?: string; readonly full?: boolean; readonly clip?: Clip };
export type Result = { readonly out: string; readonly url: string; readonly probe: string | null; readonly http4xx: readonly string[]; readonly consoleErrors: readonly string[] };
export type Batch = { readonly name: string; readonly site: string; readonly shots: readonly Shot[] };

const AT_ONCE = 5;

function run(b: Batch): Promise<Result[]> {
  const list = join(MEASURE, "shots", `${b.name}.json`);
  mkdirSync(dirname(list), { recursive: true });
  for (const s of b.shots) mkdirSync(dirname(s.out), { recursive: true });
  writeFileSync(list, JSON.stringify(b.shots, null, 1));
  const started = Date.now();
  return new Promise((res, rej) => {
    const p = spawn("node", [join(TREE, "scripts/design/shoot.ts"), list, "--site", b.site, "--reduced-motion"], { cwd: TREE });
    let out = "";
    let err = "";
    p.stdout.on("data", (d: Buffer) => (out += d.toString()));
    p.stderr.on("data", (d: Buffer) => (err += d.toString()));
    p.on("close", (code) => {
      if (code !== 0) return rej(new Error(`${b.name}: the camera exited ${code}\n${err}`));
      const results = JSON.parse(out.slice(out.indexOf("[\n"))) as Result[];
      for (const r of results) {
        if (r.http4xx.length + r.consoleErrors.length > 0) return rej(new Error(`${b.name}: ${r.out} carried ${JSON.stringify([...r.http4xx, ...r.consoleErrors])}`));
        if (statSync(r.out).mtimeMs < started) return rej(new Error(`${b.name}: ${r.out} is older than this run`));
      }
      res(results);
    });
  });
}

export async function shoot(batches: readonly Batch[]): Promise<Map<string, Result[]>> {
  const done = new Map<string, Result[]>();
  const queue = batches.filter((b) => b.shots.length > 0);
  const worker = async (): Promise<void> => {
    for (let b = queue.shift(); b !== undefined; b = queue.shift()) {
      const r = await run(b);
      done.set(b.name, r);
      console.log(`${b.name}: ${r.length} shots`);
    }
  };
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
  return done;
}
