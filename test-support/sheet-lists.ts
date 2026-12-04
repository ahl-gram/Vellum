import assert from "node:assert/strict";
import { STYLES } from "../scripts/build/served-sources.ts";
import { sheetsOnDisk, SRC_CSS_FILES } from "../scripts/lint/sheet-tokens.ts";

export const assertEntriesReadable = (entries: readonly string[], lists: string): void => {
  const readable = new Set([...sheetsOnDisk().map((p) => p.slice(`${STYLES}/`.length)), ...SRC_CSS_FILES]);
  assert.ok(entries.length > 0, `no entry in ${lists}, so this check reads nothing`);
  for (const entry of entries) {
    const [file, selector] = entry.split(" :: ");
    assert.ok(selector, `${entry} is not written <file> :: <selector>`);
    assert.ok(
      readable.has(file!),
      `${entry} names ${file}, which is no sheet under src/styles/ and no module that builds CSS`,
    );
  }
};
