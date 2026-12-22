import { describe, expect, it, vi } from "vitest";

import { retryBusy } from "@/mocks/store/retry-busy";

const failure = (code: string) => Object.assign(new Error(code), { code });

describe("retryBusy (mock file store on Windows)", () => {
  it("tries again while the file is busy", async () => {
    const run = vi
      .fn()
      .mockRejectedValueOnce(failure("EPERM"))
      .mockRejectedValueOnce(failure("EBUSY"))
      .mockResolvedValue("done");
    await expect(retryBusy(run)).resolves.toBe("done");
    expect(run).toHaveBeenCalledTimes(3);
  });

  it("any other error is not hidden", async () => {
    const run = vi.fn().mockRejectedValue(failure("ENOENT"));
    await expect(retryBusy(run)).rejects.toThrow("ENOENT");
    expect(run).toHaveBeenCalledTimes(1);
  });
});
