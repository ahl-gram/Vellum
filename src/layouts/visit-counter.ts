const ENDPOINT = "https://vellum.goatcounter.com/count";
const SCRIPT = "https://gc.zgo.at/count.v5.js";
// 2026-12-01: GoatCounter's published hash for its version 5 counter script (goatcounter.com/help/countjs-versions), matched by the script gc.zgo.at serves, read with curl piped to openssl dgst -sha384 -binary and openssl base64 -A.
const INTEGRITY = "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ";

export const COUNTER_HOST = new URL(SCRIPT).hostname;

export const visitCounter = (path: string): string =>
  `<script data-goatcounter="${ENDPOINT}" data-goatcounter-settings='${JSON.stringify({ path })}' async src="${SCRIPT}" crossorigin="anonymous" integrity="${INTEGRITY}"></script>`;
