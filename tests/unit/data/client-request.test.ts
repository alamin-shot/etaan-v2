import { AxiosError, CanceledError } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { clientRequest } from "@/lib/http/client-request";
import { backoffMs } from "@/lib/http/retry-policy";
import type * as RetryPolicy from "@/lib/http/retry-policy";

const request = vi.fn();
vi.mock("@/lib/http/client-http", () => ({
  clientHttp: { request: (c: unknown) => request(c) },
}));
vi.mock("@/lib/http/retry-policy", async (load) => ({
  ...(await load<typeof RetryPolicy>()),
  waitUnlessAborted: async (_ms: number, signal?: AbortSignal) =>
    !signal?.aborted,
}));

const schema = z.object({ q: z.string() });
const reply = (status: number, data?: unknown) => ({ status, data });
const unavailable = reply(503, {
  error: { status: 503, code: "UNAVAILABLE", message: "x" },
});

describe("clientRequest (retry policy §12.6)", () => {
  beforeEach(() => request.mockReset());

  it("retries a GET on 5xx and network errors, then succeeds", async () => {
    request
      .mockResolvedValueOnce(unavailable)
      .mockRejectedValueOnce(new AxiosError("down", "ERR_NETWORK"))
      .mockResolvedValueOnce(reply(200, { data: { q: "ok" } }));
    const result = await clientRequest({ method: "GET", url: "/x" }, schema);
    expect(result).toEqual({ ok: true, data: { q: "ok" }, meta: undefined });
    expect(request).toHaveBeenCalledTimes(3);
  });

  it("gives up after 3 retries", async () => {
    request.mockResolvedValue(unavailable);
    const result = await clientRequest({ method: "GET", url: "/x" }, schema);
    expect(result).toMatchObject({ ok: false, error: { code: "UNAVAILABLE" } });
    expect(request).toHaveBeenCalledTimes(4);
  });

  it("never retries 4xx or a non-idempotent POST", async () => {
    request.mockResolvedValue(
      reply(401, {
        error: { status: 401, code: "TOKEN_EXPIRED", message: "x" },
      }),
    );
    await clientRequest({ method: "GET", url: "/x" }, schema);
    expect(request).toHaveBeenCalledTimes(1);
    request.mockReset().mockResolvedValue(unavailable);
    await clientRequest({ method: "POST", url: "/x" }, schema);
    expect(request).toHaveBeenCalledTimes(1);
  });

  it("reports cancellation and a contract mismatch plainly", async () => {
    request.mockRejectedValueOnce(new CanceledError());
    expect(
      await clientRequest({ method: "GET", url: "/x" }, schema),
    ).toMatchObject({
      ok: false,
      error: { isCancelled: true },
    });
    request.mockResolvedValueOnce(reply(200, { data: { q: 1 } }));
    expect(
      await clientRequest({ method: "GET", url: "/x" }, schema),
    ).toMatchObject({
      ok: false,
      error: { code: "INTERNAL" },
    });
  });

  it("backs off 300 → 600 → 1200 ms plus jitter", () => {
    expect([0, 1, 2].map((n) => backoffMs(n, () => 0))).toEqual([
      300, 600, 1200,
    ]);
    expect(backoffMs(0, () => 0.999)).toBe(399);
  });
});
