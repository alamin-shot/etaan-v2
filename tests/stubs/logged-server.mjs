import { spawn } from "node:child_process";
import { createWriteStream, mkdirSync } from "node:fs";
import { dirname } from "node:path";

// Runs a server command and copies everything it prints into a file as well, so an e2e spec can
// check the server log (plan 19: no prerender bailout for items added after the build).
// Usage: node tests/stubs/logged-server.mjs <log file> <command...>
const [logFile, ...command] = process.argv.slice(2);
mkdirSync(dirname(logFile), { recursive: true });
const log = createWriteStream(logFile, { flags: "w" });
const child = spawn(command.join(" "), { shell: true, env: process.env });

for (const [from, to] of [
  [child.stdout, process.stdout],
  [child.stderr, process.stderr],
]) {
  from.on("data", (chunk) => {
    to.write(chunk);
    log.write(chunk);
  });
}
const stop = () => child.kill();
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
child.on("exit", (code) => log.end(() => process.exit(code ?? 0)));
