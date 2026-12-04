// A hand-authored file outside src/ (CLAUDE.md): the house's lint rule that keeps the two faded inks off every word, since neither clears the 4.5:1 floor on any ground the screen paints (Issue #1190), imported by eslint.config.ts and never run by Node directly.
import type { CSSRuleDefinition } from "@eslint/css";
import type { CssNode } from "@eslint/css-tree";
import { childrenOf, walkValue } from "./sheet-tokens.ts";

export const FADED_INKS: readonly string[] = ["--ink-faded", "--ink-surveyor-faded"];
export const WORD_INKS: readonly string[] = ["color", "-webkit-text-fill-color"];

export const FADED_SIGNS: Readonly<Record<string, string>> = {
  "index.css :: .stamp-body":
    "Issue #454 decision 2, Issue #1190 comment 7396281523 D4: home's Notice to Mariners, a decoration and not a line to read",
};

export const fadedIn = (value: CssNode): string[] => {
  const names: string[] = [];
  walkValue(value, (node) => {
    if (node.type !== "Function" || node.name.toLowerCase() !== "var") return;
    const [first] = childrenOf(node);
    if (first?.type === "Identifier" && FADED_INKS.includes(first.name)) names.push(first.name);
  });
  return names;
};

const noFadedWord: CSSRuleDefinition = {
  meta: {
    type: "problem",
    schema: [
      {
        type: "object",
        properties: { signs: { type: "object", additionalProperties: { type: "string" } } },
        required: ["signs"],
        additionalProperties: false,
      },
    ],
    messages: {
      faded:
        '"{{selector}}" sets {{ink}} as a word\'s colour through {{property}}: neither faded ink clears the 4.5:1 floor on any ground the screen paints, so a word takes --ink-brown on a panel or parchment, parchment on the deep, and a faded ink stands only as a FADED_SIGNS entry for this file, every arm listed (Issue #1190)',
      stale:
        "{{entry}} is in FADED_SIGNS but no rule in this file sets a faded ink as a word's colour there: delete the entry rather than leaving it to look like a decision (Issue #1190)",
    },
  },
  create() {
    return {};
  },
};

export default { rules: { "css-no-faded-word": noFadedWord } };
