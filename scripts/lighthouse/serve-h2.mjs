// Lighthouse CI server (D-223): `next start` on LH_PORT plus an HTTP/2 (TLS) front on LH_H2_PORT, like
// production. LHCI starts this script and stops its whole process tree when it is done.
// The TLS key/cert are throwaway self-signed files from LH_TLS_DIR (made by the CI workflow).
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import http from "node:http";
import http2 from "node:http2";
import path from "node:path";

const port = Number(process.env.LH_PORT ?? 3200);
const h2Port = Number(process.env.LH_H2_PORT ?? 8444);
const tlsDir = process.env.LH_TLS_DIR ?? ".lighthouseci/tls";
const hopHeaders = new Set([
  "connection",
  "keep-alive",
  "transfer-encoding",
  "upgrade",
  "proxy-connection",
]);

const next = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "--port", String(port)],
  { stdio: "ignore" },
);

function forward(req, res) {
  const headers = {};
  for (const [key, value] of Object.entries(req.headers)) {
    if (!key.startsWith(":") && !hopHeaders.has(key)) headers[key] = value;
  }
  headers.host = `localhost:${h2Port}`;
  const upstream = http.request(
    { host: "localhost", port, method: req.method, path: req.url, headers },
    (upRes) => {
      const out = {};
      for (const [key, value] of Object.entries(upRes.headers)) {
        if (!hopHeaders.has(key)) out[key] = value;
      }
      res.writeHead(upRes.statusCode ?? 502, out);
      upRes.pipe(res);
    },
  );
  upstream.on("error", () => {
    if (!res.headersSent) res.writeHead(502);
    res.end();
  });
  req.pipe(upstream);
}

const front = http2.createSecureServer(
  {
    key: readFileSync(path.join(tlsDir, "key.pem")),
    cert: readFileSync(path.join(tlsDir, "cert.pem")),
  },
  forward,
);

function stop() {
  front.close();
  next.kill();
  process.exit(0);
}
process.on("SIGTERM", stop);
process.on("SIGINT", stop);
next.on("exit", () => stop());

let up = false;
for (let i = 0; i < 120 && !up; i += 1) {
  try {
    const signal = AbortSignal.timeout(5_000);
    up = (await fetch(`http://localhost:${port}/`, { signal })).ok;
  } catch {
    // not up yet
  }
  if (!up) await new Promise((resolve) => setTimeout(resolve, 500));
}
if (!up) {
  next.kill();
  process.exit(1);
}
front.listen(h2Port, () => {
  process.stdout.write(`h2 ready on https://localhost:${h2Port}\n`);
});
