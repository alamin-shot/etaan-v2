import { spawn } from "node:child_process";

import { killTree } from "./kill-tree.mjs";

// The last line of defence against a run that hangs (D-276): runs a command, says how long it took,
// and after the limit stops it with everything it started. Exit code 124 = stopped by the limit.
// Usage: node scripts/timeouts/run-with-timeout.mjs <minutes> <command...>
const [limit, ...command] = process.argv.slice(2);
const minutes = Number(limit);
if (!(minutes > 0) || command.length === 0) {
  process.stderr.write("Usage: run-with-timeout <minutes> <command...>\n");
  process.exit(2);
}

const started = Date.now();
const line = command
  .map((part) => (/[\s|&<>()^]/.test(part) ? JSON.stringify(part) : part))
  .join(" ");
const child = spawn(line, {
  shell: true,
  stdio: "inherit",
  detached: process.platform !== "win32",
});

const finish = (code, note = "") => {
  const seconds = Math.round((Date.now() - started) / 1000);
  process.stdout.write(
    `\n${note}${line}: ${Math.floor(seconds / 60)} min ${seconds % 60} s, exit ${code}\n`,
  );
  process.exit(code);
};

setTimeout(() => {
  killTree(child.pid);
  finish(124, `STOPPED after ${minutes} min limit. `);
}, minutes * 60_000);

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    killTree(child.pid);
    finish(130);
  });
}
child.on("error", () => finish(1));
child.on("exit", (code) => finish(code ?? 1));
