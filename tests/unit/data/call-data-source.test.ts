import { beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { callDataSource } from "@/lib/data-source/call-data-source";

vi.mock("server-only", () => ({}));
const fetcher = vi.fn();
vi.mock("@/lib/data-source/resolve-data-source", () => ({
  resolveDataSource: async () => fetcher,
}));
const log = vi.fn();
vi.mock("@/lib/log/server-log", () => ({
  serverLog: (...args: unknown[]) => log(...args),
}));

const schema = z.object({ name: z.string() });
const request = { method: "GET", path: "/x" } as const;

describe("callDataSource (D-213 contract check)", () => {
  beforeEach(() => {
    fetcher.mockReset();
    log.mockReset();
  });

  it("returns validated data", async () => {
    fetcher.mockResolvedValue({ status: 200, body: { data: { name: "A" } } });
    expect(await callDataSource(request, schema)).toEqual({
      ok: true,
      data: { name: "A" },
      meta: undefined,
    });
  });

  it("turns a shape mismatch into INTERNAL and logs paths, never values", async () => {
    fetcher.mockResolvedValue({
      status: 200,
      body: { data: { name: 42, secret: "x@y.z" } },
    });
    const result = await callDataSource(request, schema);
    expect(result).toMatchObject({
      ok: false,
      error: { status: 500, code: "INTERNAL" },
    });
    expect(log).toHaveBeenCalledOnce();
    expect(JSON.stringify(log.mock.calls[0])).not.toContain("x@y.z");
    expect(JSON.stringify(log.mock.calls[0])).toContain("name:invalid_type");
  });

  it("passes error envelopes through and accepts 204 with z.undefined()", async () => {
    fetcher.mockResolvedValue({
      status: 404,
      body: { error: { status: 404, code: "NOT_FOUND", message: "No." } },
    });
    expect(await callDataSource(request, schema)).toMatchObject({
      ok: false,
      error: { code: "NOT_FOUND" },
    });
    fetcher.mockResolvedValue({ status: 204, body: undefined });
    expect(await callDataSource(request, z.undefined())).toMatchObject({
      ok: true,
    });
  });
});
