import { beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { api, installFakeApi, setStamp } from "../../helpers/fake-api";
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

const sessionStatus = () => useSessionStoreBase.getState().status;
const schema = z.object({ url: z.string() });
const write = (idempotencyKey?: string) =>
  clientRequest(
    { method: "POST", url: "/write", data: {}, idempotencyKey },
    schema,
  );
const read = () => clientRequest({ method: "GET", url: "/read" }, schema);

beforeEach(() => {
  installFakeApi();
  vi.unstubAllGlobals();
});

describe("replay safety (§12.12)", () => {
  it("a POST with an Idempotency-Key is replayed once", async () => {
    expect((await write("key-1")).ok).toBe(true);
    expect(api.replayed).toEqual(["/write"]);
    expect(api.refreshCalls).toBe(1);
  });

  it("a POST without a key is not replayed: NOT_REPLAYED, session still renewed", async () => {
    const result = await write();
    expect(!result.ok && result.error.code).toBe("NOT_REPLAYED");
    expect(api.replayed).toEqual([]);
    await vi.waitFor(() => expect(api.refreshCalls).toBe(1));
    await vi.waitFor(() => expect(sessionStatus()).toBe("active"));
  });
});

describe("cross-tab lock fallbacks (§12.10)", () => {
  it("no Web Locks and no BroadcastChannel: a single tab still refreshes", async () => {
    vi.stubGlobal("navigator", {});
    vi.stubGlobal("BroadcastChannel", undefined);
    expect((await read()).ok).toBe(true);
    expect(api.refreshCalls).toBe(1);
  });

  it("no Web Locks: waits for another tab's refresh over BroadcastChannel, then reuses it", async () => {
    vi.stubGlobal("navigator", {});
    const otherTab = new BroadcastChannel("auth-refresh");
    otherTab.postMessage("held");
    await new Promise((resolve) => setTimeout(resolve, 20));
    const pending = read();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(api.refreshCalls).toBe(0);
    setStamp(Date.now() + 900_000);
    otherTab.postMessage("released");
    expect((await pending).ok).toBe(true);
    expect(api.refreshCalls).toBe(0);
    otherTab.close();
  });

  it("same instant: the random delay lets the other tab's claim arrive first", async () => {
    vi.stubGlobal("navigator", {});
    vi.spyOn(Math, "random").mockReturnValue(0.99);
    const otherTab = new BroadcastChannel("auth-refresh");
    const pending = read();
    otherTab.postMessage("held");
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(api.refreshCalls).toBe(0);
    setStamp(Date.now() + 900_000);
    otherTab.postMessage("released");
    expect((await pending).ok).toBe(true);
    expect(api.refreshCalls).toBe(0);
    vi.restoreAllMocks();
    otherTab.close();
  });
});
