import { beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { api, installFakeApi } from "../../helpers/fake-api";
import type * as CreateHttpClient from "@/lib/http/create-http-client";
import type * as RefreshCall from "@/lib/http/refresh/refresh-call";
import { clientRequest } from "@/lib/http/client-request";
import { useSessionStoreBase } from "@/store/session/session-store";

vi.mock("@/lib/server-functions/call-shop", () => ({ callShop: vi.fn() }));
vi.mock("@/lib/http/create-http-client", async (original) =>
  (await import("../../helpers/fake-api")).withFakeAdapter(
    await original<typeof CreateHttpClient>(),
  ),
);
vi.mock("@/lib/http/refresh/refresh-call", async (original) => {
  const real = await original<typeof RefreshCall>();
  return {
    callRefresh: (http: Parameters<typeof real.callRefresh>[0]) =>
      real.callRefresh(http, undefined, [0, 0, 0]),
  };
});
const get = (url: `/${string}`, signal?: AbortSignal) =>
  clientRequest({ method: "GET", url, signal }, z.object({ url: z.string() }));
const status = () => useSessionStoreBase.getState().status;

beforeEach(installFakeApi);

describe("refresh bucket + single flight (§12.2–12.4)", () => {
  it("5 parallel expired requests → one refresh → each replayed once, in order", async () => {
    const urls = ["/a", "/b", "/c", "/d", "/e"] as const;
    const results = await Promise.all(urls.map((url) => get(url)));
    expect(results.every((r) => r.ok)).toBe(true);
    expect(api.refreshCalls).toBe(1);
    expect(api.replayed).toEqual([...urls]);
    expect(status()).toBe("active");
  });

  it("refresh refused (401) → no retry, every request fails, session expired", async () => {
    api.refreshStatuses = [401];
    const results = await Promise.all([get("/a"), get("/b")]);
    expect(results.map((r) => !r.ok && r.error.code)).toEqual([
      "TOKEN_EXPIRED",
      "TOKEN_EXPIRED",
    ]);
    expect(api.refreshCalls).toBe(1);
    expect(status()).toBe("expired");
  });

  it("refresh 5xx → retried with backoff, then succeeds", async () => {
    api.refreshStatuses = [503, 503, 204];
    expect((await get("/a")).ok).toBe(true);
    expect(api.refreshCalls).toBe(3);
  });

  it("a replay that is still expired is not bucketed again", async () => {
    api.alwaysExpired.add("/loop");
    const result = await get("/loop");
    expect(result.ok).toBe(false);
    expect(api.refreshCalls).toBe(1);
  });

  it("auth endpoints are never bucketed", async () => {
    const result = await clientRequest(
      { method: "POST", url: "/auth/otp/verify", data: {} },
      z.undefined(),
    );
    expect(result.ok).toBe(false);
    expect(api.refreshCalls).toBe(0);
  });

  it("a cancelled request leaves the bucket at once", async () => {
    const controller = new AbortController();
    const pending = get("/a", controller.signal);
    await Promise.resolve();
    controller.abort();
    const result = await pending;
    expect(!result.ok && result.error.isCancelled).toBe(true);
  });

  it("another tab already refreshed (newer stamp after the lock) → no refresh call", async () => {
    vi.stubGlobal("navigator", {
      locks: {
        request: async (_name: string, run: () => Promise<unknown>) => {
          document.cookie = `sx=${Date.now() + 900_000}; path=/`;
          return run();
        },
      },
    });
    expect((await get("/a")).ok).toBe(true);
    expect(api.refreshCalls).toBe(0);
    vi.unstubAllGlobals();
  });

  it("401 UNAUTHENTICATED with a session stamp = revoked → session expired", async () => {
    expect((await get("/revoked")).ok).toBe(false);
    expect(status()).toBe("expired");
    expect(api.refreshCalls).toBe(0);
  });
});
