import { spawnSync } from "node:child_process";

// Stops a process and everything it started (servers, browsers). On Linux/macOS the process must be
// started with `detached: true`, so that it leads its own group.
export function killTree(pid) {
  if (!pid) return;
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/PID", String(pid), "/T", "/F"], {
      stdio: "ignore",
      timeout: 15_000,
    });
    return;
  }
  try {
    process.kill(-pid, "SIGKILL");
  } catch {
    // already gone
  }
}
