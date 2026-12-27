// Issue #1611 spike. Bundles with the rolldown the repo already installs. bundleTo(entry, out) writes one minified ES module and returns its sizes.
import { readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { rolldown } from "rolldown";

export async function bundleTo(entry: string, out: string, minify = true): Promise<{ min: number; gz: number }> {
  const b = await rolldown({ input: entry, platform: "browser", logLevel: "silent" });
  await b.write({ file: out, format: "esm", minify, codeSplitting: false });
  await b.close();
  return { min: statSync(out).size, gz: gzipSync(readFileSync(out)).length };
}
