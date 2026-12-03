import type { SuiteContext } from "../types.ts";

export const deskWindow = (send: SuiteContext["send"], width: number, height: number): Promise<unknown> =>
  send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
