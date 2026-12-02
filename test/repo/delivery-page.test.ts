import assert from "node:assert/strict";
import { test } from "node:test";
import { deliveryPage } from "../../scripts/agent-infra/delivery/page.ts";

test("a delivery page escapes the text it writes in its title, its heading and its notes, the apostrophe included (Issue #1369)", () => {
  const page = deliveryPage({
    dir: "/nowhere",
    name: "escape",
    notes: `# Tom & Jerry's <b> "show"\n\nA & B's <i> "note"\n`,
    sections: [],
    newest: 0,
    total: 0,
  });
  const show = "Tom &amp; Jerry&apos;s &lt;b&gt; &quot;show&quot;";
  assert.equal(/<title>(.*)<\/title>/.exec(page)?.[1], show);
  assert.equal(/<h1>(.*)<\/h1>/.exec(page)?.[1], show);
  assert.equal(
    /<div class="panel notes"><p>(.*)<\/p><\/div>/.exec(page)?.[1],
    "A &amp; B&apos;s &lt;i&gt; &quot;note&quot;",
  );
});
