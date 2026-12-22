import { spawn } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { otherProcesses } from "@/lib/server-start/other-processes";

const SITE = "shop.example.com:3000";
let folder = "";
const dir = () => path.join(folder, "website-shop.example.com_3000");

beforeEach(() => {
  folder = mkdtempSync(path.join(tmpdir(), "processes-"));
});
afterEach(() => rmSync(folder, { recursive: true, force: true }));

// The startup check behind "the site must run as one process" (D-305).
describe("other processes of this website", () => {
  it("sees none on a normal start, also after a restart", () => {
    expect(otherProcesses(SITE, folder)).toEqual([]);
    expect(otherProcesses(SITE, folder)).toEqual([]);
  });

  it("sees a second one while it runs, and forgets it once it ended", async () => {
    const other = spawn(process.execPath, ["-e", "setInterval(() => {}, 1e3)"]);
    const pid = other.pid ?? 0;
    otherProcesses(SITE, folder);
    writeFileSync(path.join(dir(), String(pid)), "");
    expect(otherProcesses(SITE, folder)).toEqual([pid]);
    expect(otherProcesses("staging.example.com", folder)).toEqual([]);

    const ended = new Promise((resolve) => other.once("exit", resolve));
    other.kill();
    await ended;
    expect(otherProcesses(SITE, folder)).toEqual([]);
    expect(readdirSync(dir())).toEqual([String(process.pid)]);
  });
});
