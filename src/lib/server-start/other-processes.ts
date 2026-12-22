import "server-only";

import {
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir, uptime } from "node:os";
import path from "node:path";

const isRunning = (pid: number) => {
  try {
    process.kill(pid, 0); // signal 0 only asks; it stops nothing
    return true;
  } catch (error) {
    // EPERM: it runs, under another user.
    return error instanceof Error && "code" in error && error.code === "EPERM";
  }
};

// Which other processes of this website run on this machine. Each start leaves a file named after
// its process id; files of ended processes, or from before the last reboot, are cleaned up.
export function otherProcesses(site: string, folder = tmpdir()) {
  const dir = path.join(folder, `website-${site.replace(/[^\w.-]/g, "_")}`);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, String(process.pid)), "");
  const booted = Date.now() - uptime() * 1000;
  return readdirSync(dir).flatMap((name) => {
    const pid = Number(name);
    if (!Number.isInteger(pid) || pid === process.pid) return [];
    const file = path.join(dir, name);
    if (statSync(file).mtimeMs > booted && isRunning(pid)) return [pid];
    rmSync(file, { force: true });
    return [];
  });
}
