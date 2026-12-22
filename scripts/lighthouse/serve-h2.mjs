// Lighthouse CI server (D-223): `next start` on LH_PORT plus an HTTP/2 (TLS) front on LH_H2_PORT, like
// production. LHCI starts this script and stops its whole process tree when it is done.
// The TLS key/cert are throwaway self-signed files from LH_TLS_DIR (made by the CI workflow).
import { spawn } from "node:child_process";

import { createH2Front } from "./h2-front.mjs";

const port = Number(process.env.LH_PORT ?? 3200);
const h2Port = Number(process.env.LH_H2_PORT ?? 8444);
const tlsDir = process.env.LH_TLS_DIR ?? ".lighthouseci/tls";
const next = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "--port", String(port)],
  { stdio: "ignore" },
);

const front = createH2Front({ port, h2Port, tlsDir });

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
