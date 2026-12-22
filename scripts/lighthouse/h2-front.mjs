import { readFileSync } from "node:fs";
import http from "node:http";
import http2 from "node:http2";
import path from "node:path";

// An HTTP/2 (TLS) front for a local `next start`, like production: for Lighthouse (serve-h2.mjs) and
// for Safari's engine in the e2e tests, which refuses secure cookies on plain http.
// `tlsDir` holds throwaway self-signed files (key.pem, cert.pem), never real ones.
const hopHeaders = new Set([
  "connection",
  "keep-alive",
  "transfer-encoding",
  "upgrade",
  "proxy-connection",
]);

const forwardTo = (port, h2Port) => (req, res) => {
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
};

export const createH2Front = ({ port, h2Port, tlsDir }) =>
  http2.createSecureServer(
    {
      key: readFileSync(path.join(tlsDir, "key.pem")),
      cert: readFileSync(path.join(tlsDir, "cert.pem")),
    },
    forwardTo(port, h2Port),
  );
