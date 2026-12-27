// Issue #1611, job three. node out/1611/own-encoder/measure.ts: our own encoder's spike against jpeg-js on the round's five sheets. Both are decoded by macOS's sips, which neither of them wrote.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { jpegJs } from "../mock/encoders.ts";
import { LOOKS, type LookId } from "../mock/looks.ts";
import { paintPlan, planSheet } from "../mock/sheet.ts";
import { encodeJpeg } from "./encode.ts";

const dir = mkdtempSync(join(tmpdir(), "1611-own-"));
function decoded(jpg: Uint8Array, w: number, h: number): Uint8Array {
  const a = join(dir, "a.jpg"), b = join(dir, "a.bmp");
  writeFileSync(a, jpg);
  execFileSync("sips", ["-s", "format", "bmp", a, "--out", b], { stdio: "ignore" });
  const f = readFileSync(b), at = f.readUInt32LE(10), bw = f.readInt32LE(18), bh = f.readInt32LE(22), bpp = f.readUInt16LE(28) / 8, stride = Math.ceil((bw * bpp) / 4) * 4;
  if (bw !== w || Math.abs(bh) !== h) throw new Error(`decoded ${bw}x${bh}, wanted ${w}x${h}`);
  const out = new Uint8Array(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const s = at + (bh > 0 ? h - 1 - y : y) * stride + x * bpp, o = (y * w + x) * 3;
    out[o] = f[s + 2]!; out[o + 1] = f[s + 1]!; out[o + 2] = f[s]!;
  }
  return out;
}
function against(a: Uint8Array | Uint8ClampedArray, b: Uint8Array): { psnr: number; worst: number } {
  let sum = 0, worst = 0;
  for (let i = 0; i < a.length; i++) { const d = Math.abs(a[i]! - b[i]!); sum += d * d; if (d > worst) worst = d; }
  return { psnr: Math.round(1000 * Math.log10((255 * 255 * a.length) / sum)) / 100, worst };
}
const timed = <T>(f: () => T): [T, number] => { let best = Infinity, r!: T; for (let i = 0; i < 5; i++) { const t = performance.now(); r = f(); best = Math.min(best, performance.now() - t); } return [r, Math.round(best)]; };
const rows: Record<string, unknown>[] = [];
for (const [seed, look, scale] of [[42, "bright", 1.5], [42, "deep", 1.5], [61, "bright", 1.5], [47, "bright", 1.5], [34, "deep", 1.5], [42, "bright", 2.8]] as ReadonlyArray<readonly [number, LookId, number]>) {
  const r = paintPlan(planSheet(generateWorld(defaultRecipe(seed)), LOOKS[look]), scale);
  for (const [name, f] of [["jpeg-js", () => jpegJs(r, 80)], ["ours, full colour", () => encodeJpeg(r, 80)], ["ours, colour at half", () => encodeJpeg(r, 80, true)]] as const) {
    const [bytes, ms] = timed(f), q = against(r.rgb, decoded(bytes, r.w, r.h));
    rows.push({ seed, look, px: `${r.w}x${r.h}`, encoder: name, bytes: bytes.length, inSheetKB: Math.round((bytes.length * 4) / 3 / 1000), ms, ...q, sha: createHash("sha256").update(bytes).digest("hex").slice(0, 12) });
  }
}
console.table(rows);
