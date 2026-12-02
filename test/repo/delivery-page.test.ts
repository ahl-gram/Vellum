import assert from "node:assert/strict";
import { test } from "node:test";
import { deliveryPage } from "../../scripts/agent-infra/delivery/page.ts";

test("a delivery page escapes the text it writes in its title, its heading and its notes, the apostrophe included (Issue #1369)", () => {
  const page = deliveryPage({
    dir: "/nowhere",
    name: `a&b's`,
    notes: `# Tom & Jerry's <b> "show"\n\nA & B's <i> "note" **bold** & C's\n`,
    sections: [{ rel: `x&y's`, items: [], site: false }],
    newest: 0,
    total: 0,
  });
  const show = "Tom &amp; Jerry&apos;s &lt;b&gt; &quot;show&quot;";
  assert.equal(/<title>(.*)<\/title>/.exec(page)?.[1], show);
  assert.equal(/<h1>(.*)<\/h1>/.exec(page)?.[1], show);
  assert.equal(
    /<div class="panel notes"><p>(.*)<\/p><\/div>/.exec(page)?.[1],
    "A &amp; B&apos;s &lt;i&gt; &quot;note&quot; <strong>bold</strong> &amp; C&apos;s",
  );
  assert.equal(/<p class="meta"><span class="mono">(.*?)<\/span>/.exec(page)?.[1], "a&amp;b&apos;s/");
  assert.equal(/<h2><span class="mono">(.*?)<\/span>/.exec(page)?.[1], "x&amp;y&apos;s/");
});
