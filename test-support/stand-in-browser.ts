import { createHash } from "node:crypto";
import { createServer, type Server } from "node:http";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import type { Socket } from "node:net";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

export const STAND_IN_BROWSER = fileURLToPath(import.meta.url);
export const STAND_IN_SILENT_VAR = "VELLUM_STAND_IN_SILENT";
export const STAND_IN_DIES_VAR = "VELLUM_STAND_IN_DIES";
export const STAND_IN_STALLS_VAR = "VELLUM_STAND_IN_STALLS";
export const STAND_IN_COUNTER = "stand-in-launches";
const LIFETIME_MS = 60_000;
const WEBSOCKET_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

export const standInTarget = (port: number, launch: number): string =>
  `ws://127.0.0.1:${port}/devtools/page/stand-in-${launch}`;

const flag = (name: string): string | undefined =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);

function main(): void {
  const port = Number(flag("remote-debugging-port"));
  const counter = join(tmpdir(), STAND_IN_COUNTER);
  const launch = (existsSync(counter) ? Number(readFileSync(counter, "utf8")) : 0) + 1;
  writeFileSync(counter, String(launch));
  process.stderr.write(`stand-in launch ${launch} on port ${port}\n`);
  let server: Server | undefined;
  const sockets = new Set<Socket>();
  setTimeout(() => {
    server?.close();
    for (const socket of sockets) socket.destroy();
  }, LIFETIME_MS);
  if (launch <= Number(process.env[STAND_IN_SILENT_VAR] ?? "0")) return;
  const stalls = process.env[STAND_IN_STALLS_VAR];
  server = createServer((req, res) => {
    if (stalls === "version" && req.url === "/json/version") return;
    const worker = {
      type: "service_worker",
      webSocketDebuggerUrl: `ws://127.0.0.1:${port}/devtools/worker/stand-in-${launch}`,
    };
    const body =
      req.url === "/json" ? [worker, { type: "page", webSocketDebuggerUrl: standInTarget(port, launch) }] : {};
    res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(body));
  })
    .on("connection", (socket: Socket) => sockets.add(socket))
    .on("upgrade", (req, socket) => {
      if (stalls === "upgrade") return;
      const accept = createHash("sha1")
        .update(`${String(req.headers["sec-websocket-key"])}${WEBSOCKET_GUID}`)
        .digest("base64");
      socket.on("error", () => {});
      socket.write(
        `HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`,
      );
      if (process.env[STAND_IN_DIES_VAR] === "1") socket.once("data", () => process.kill(process.pid, "SIGKILL"));
    })
    .listen(port, "127.0.0.1");
}

if (import.meta.main) main();
