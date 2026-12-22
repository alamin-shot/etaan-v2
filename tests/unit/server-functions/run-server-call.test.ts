import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { runServerCall } from "@/lib/server-functions/run-server-call";
import type { ServerRoute } from "@/types/server-functions/server-call";

const { jar, browser } = vi.hoisted(() => ({
  jar: { has: vi.fn(), set: vi.fn() },
  browser: { headers: {} as Record<string, string> },
}));
vi.mock("next/headers", () => ({
  cookies: async () => jar,
  headers: async () => new Headers(browser.headers),
}));

const seen: NextRequest[] = [];
const routes: ServerRoute[] = [
  {
    method: "POST",
    pattern: "/items/:id",
    handler: async (request, params) => {
      seen.push(request);
      const response = NextResponse.json({ data: params });
      response.cookies.set("kept", "1", { httpOnly: true });
      response.cookies.set("gone", "", { maxAge: 0 });
      return response;
    },
  },
  {
    method: "GET",
    pattern: "/empty",
    handler: () => new NextResponse(null, { status: 204 }),
  },
];

beforeEach(() => {
  seen.length = 0;
  vi.clearAllMocks();
  browser.headers = {
    host: "etaan.test",
    origin: "https://etaan.test",
    cookie: "at=token",
    "content-type": "text/plain",
    "idempotency-key": "from-the-browser",
    "next-action": "id",
    "x-forwarded-proto": "https",
  };
});

describe("runServerCall (D-297)", () => {
  it("gives the handler a normal request with the browser's real origin and cookies", async () => {
    const call = {
      method: "POST",
      url: "/items/a?x=1",
      body: '{"qty":1}',
      requestId: "request-1",
      idempotencyKey: "key-1",
    };
    expect(await runServerCall(call, routes)).toEqual({
      status: 200,
      body: { data: { id: "a" } },
    });
    const request = seen[0];
    expect(request?.url).toBe("https://etaan.test/items/a?x=1");
    expect(request?.cookies.get("at")?.value).toBe("token");
    const header = (name: string) => request?.headers.get(name);
    expect(header("origin")).toBe("https://etaan.test");
    expect(header("content-type")).toBe("application/json");
    expect(header("idempotency-key")).toBe("key-1");
    expect(header("x-request-id")).toBe("request-1");
    expect(header("next-action")).toBeNull();
    expect(await request?.json()).toEqual({ qty: 1 });
  });

  it("sets the handler's cookies; clearing one the browser lacks is skipped", async () => {
    await runServerCall({ method: "POST", url: "/items/a" }, routes);
    expect(jar.set).toHaveBeenCalledTimes(1);
    const kept = { name: "kept", httpOnly: true };
    expect(jar.set.mock.calls[0]?.[0]).toMatchObject(kept);
  });

  it("refuses anything that is not a call, and callers the guard rejects", async () => {
    for (const input of [
      null,
      { method: "TRACE", url: "/empty" },
      { method: "GET", url: "https://evil.test/" },
      { method: "GET", url: "//evil.test/" },
    ]) {
      expect((await runServerCall(input, routes)).status).toBe(422);
    }
    const call = { method: "GET", url: "/empty" };
    const none = { status: 204, body: undefined };
    expect(await runServerCall(call, routes)).toEqual(none);
    expect((await runServerCall(call, routes, () => false)).status).toBe(404);
  });
});
