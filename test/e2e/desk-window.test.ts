import { test } from "node:test";
import assert from "node:assert/strict";
import { deskWindow } from "../../e2e/support/desk-window.ts";
import { recordingSuite } from "../../test-support/recording-suite.ts";

test("deskWindow sends one desktop override: the width and the height it is given, at a device scale of 1 and not mobile (Issue #1370)", async () => {
  const { ctx, sent } = recordingSuite(() => null);
  await deskWindow(ctx.send, 1024, 768);
  assert.deepEqual(sent, [
    {
      method: "Emulation.setDeviceMetricsOverride",
      params: { width: 1024, height: 768, deviceScaleFactor: 1, mobile: false },
    },
  ]);
});
