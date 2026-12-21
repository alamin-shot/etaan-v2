import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, expect, test } from "vitest";

// A hanging run must end by itself and take what it started with it (D-276).
let dir = "";
beforeEach(() => {
  dir = mkdtempSync(path.join(tmpdir(), "timeout-"));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const run = (minutes: string, script: string, ...args: string[]) => {
  const file = path.join(dir, "job.mjs");
  writeFileSync(file, script);
  return spawnSync(
    process.execPath,
    ["scripts/timeouts/run-with-timeout.mjs", minutes, "node", file, ...args],
    { encoding: "utf8", timeout: 20_000 },
  );
};

const isRunning = (pid: number) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};

test("a hanging command is stopped together with its server", () => {
  const pidFile = path.join(dir, "pid");
  const result = run(
    "0.05",
    `import { spawn } from "node:child_process";
     import { writeFileSync } from "node:fs";
     const server = spawn(process.execPath, ["-e", "setInterval(() => {}, 1000)"]);
     writeFileSync(process.argv[2], String(server.pid));
     setInterval(() => {}, 1000);`,
    pidFile,
  );
  expect(result.status).toBe(124);
  expect(result.stdout).toContain("STOPPED after 0.05 min limit");
  expect(isRunning(Number(readFileSync(pidFile, "utf8")))).toBe(false);
}, 25_000);

test("a command that ends keeps its own exit code", () => {
  expect(run("1", "process.exit(3)").status).toBe(3);
}, 25_000);
