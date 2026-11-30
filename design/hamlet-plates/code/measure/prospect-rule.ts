// node out/1200-round/measure/prospect-rule.ts <file...>   (from the designer tree's root; Issue #1200 design round)
// Runs the house's own `vellum/prospect-libm-clock-free` (`prospectLibmClockFree` in scripts/lint/source-shape.ts, read at this tree's sha) over the round's drawing code, as the lint runs it on src/prospect/, so the byte-identity verdict for each direction is the rule's and not a reading of it. Prints each finding; exits 1 on any.
import { readFileSync } from "node:fs";
import { Linter } from "eslint";
import tseslint from "typescript-eslint";
import sourceShape from "../../../scripts/lint/source-shape.ts";

const files = process.argv.slice(2);
const linter = new Linter({ configType: "flat" });
const config = [
  {
    files: ["**/*.ts"],
    languageOptions: { parser: tseslint.parser, ecmaVersion: "latest" as const, sourceType: "module" as const },
    plugins: { vellum: sourceShape },
    rules: { "vellum/prospect-libm-clock-free": "error" as const },
  },
];
let findings = 0;
for (const f of files) {
  const messages = linter.verify(readFileSync(f, "utf8"), config, f);
  findings += messages.length;
  console.log(`${f}: ${messages.length === 0 ? "clean" : messages.length + " finding(s)"}`);
  for (const m of messages) console.log(`  ${m.line}:${m.column} ${m.ruleId ?? "parse"} ${m.message.slice(0, 160)}`);
}
if (findings > 0) process.exitCode = 1;
