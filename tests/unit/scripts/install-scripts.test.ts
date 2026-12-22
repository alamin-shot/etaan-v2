import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, describe, expect, it } from "vitest";

const folder = mkdtempSync(join(tmpdir(), "etaan-lock-"));
afterAll(() => rmSync(folder, { recursive: true }));

const check = (...args: string[]) =>
  spawnSync("node", ["scripts/ci/check-install-scripts.mjs", ...args], {
    encoding: "utf8",
  });

describe("install-script check (§14.7)", () => {
  it("our lockfile has only approved ones", () => {
    expect(check().status).toBe(0);
  });

  it("fails on a new package that runs code at install, nested ones too", () => {
    const lock = join(folder, "package-lock.json");
    const packages = {
      "node_modules/ok": {},
      "node_modules/fsevents": { hasInstallScript: true },
      "node_modules/a/node_modules/@evil/pkg": { hasInstallScript: true },
    };
    writeFileSync(lock, JSON.stringify({ packages }));
    const result = check(lock);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("approved: @evil/pkg");
  });
});
