import { NextRequest } from "next/server";
import { expect, it, vi } from "vitest";

import { BULK_BODY_BYTES } from "@/constants/admin/list";
import { MAX_SETTLE_IDS } from "@/constants/admin/orders";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";
import { resolveDataSource } from "@/lib/data-source/resolve-data-source";

const sent = vi.hoisted(() => vi.fn());
vi.mock("@/lib/http/server-public-http", () => ({
  serverPublicHttp: { request: sent },
}));
vi.mock("@/config/env", () => ({
  env: { MOCK_BACKEND: "false", STOREFRONT_API_KEY: "test-key" },
}));

const request = new NextRequest("https://shop.example.com/api/x", {
  headers: { "x-forwarded-for": "203.0.113.7", "user-agent": "A".repeat(400) },
});

// What the real backend receives beside the request itself (D-288).
it("every backend call carries the storefront key, next to its own headers", async () => {
  sent.mockResolvedValue({ status: 200, data: { data: null } });
  const fetcher = await resolveDataSource();
  await fetcher({ method: "GET", path: "/time" });
  await fetcher({ method: "GET", path: "/cart", headers: { a: "b" } });
  expect(sent.mock.calls.map(([config]) => config.headers)).toEqual([
    { "x-storefront-key": "test-key" },
    { a: "b", "x-storefront-key": "test-key" },
  ]);
});

it("customer calls pass on the visitor's IP, not the browser's name", () => {
  expect(authForwardHeaders(request, "r1")).toEqual({
    "x-request-id": "r1",
    "x-client-ip": "203.0.113.7",
  });
});

it("staff calls also pass on the browser's name, cut to 300 characters", () => {
  expect(staffHeaders(request, "r1", "token")).toEqual({
    "x-request-id": "r1",
    "x-client-ip": "203.0.113.7",
    "x-client-user-agent": "A".repeat(300),
    authorization: "Bearer token",
  });
});

it("a full list action fits the body limit", () => {
  const ids = Array.from({ length: MAX_SETTLE_IDS }, () => "i".repeat(120));
  expect(JSON.stringify({ ids }).length).toBeLessThan(BULK_BODY_BYTES);
});
