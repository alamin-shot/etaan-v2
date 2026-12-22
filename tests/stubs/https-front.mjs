import { createH2Front } from "../../scripts/lighthouse/h2-front.mjs";

// https in front of the e2e shop server (tests/helpers/e2e-servers.ts).
// Usage: node tests/stubs/https-front.mjs <http port> <https port>, with E2E_TLS_DIR set.
const [port, h2Port] = process.argv.slice(2).map(Number);
createH2Front({ port, h2Port, tlsDir: process.env.E2E_TLS_DIR }).listen(h2Port);
