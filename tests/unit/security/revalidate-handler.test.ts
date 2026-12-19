import { createHmac } from "node:crypto";

import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { revalidateTags } from "@/lib/api-handlers/revalidate-tags";

vi.mock("server-only", () => ({}));
const { SECRET } = vi.hoisted(() => ({ SECRET: "r".repeat(40) }));
vi.mock("@/config/env", () => ({ env: { REVALIDATE_SECRET: SECRET } }));
vi.mock("@/lib/rate-limit/rate-limiter", () => ({
  rateLimit: async () => ({ allowed: true, retryAfterSeconds: 0 }),
}));
const calls: [string, unknown][] = [];
vi.mock("next/cache", () => ({
  revalidateTag: (tag: string, profile: unknown) => calls.push([tag, profile]),
}));

function signed(body: string, secret = SECRET) {
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = createHmac("sha256", secret)
    .update(`${timestamp}.${body}`)
    .digest("hex");
  return new NextRequest("http://localhost/api/revalidate", {
    method: "POST",
    body,
    headers: { "x-timestamp": timestamp, "x-signature": `sha256=${signature}` },
  });
}

describe("POST /api/revalidate handler (D-153)", () => {
  beforeEach(() => {
    calls.length = 0;
  });

  it("content tags refresh with 'max', price/stock tags immediately", async () => {
    const res = await revalidateTags(
      signed(JSON.stringify({ tags: ["home", "price:prd_001"] })),
    );
    expect(res.status).toBe(204);
    expect(calls).toEqual([
      ["home", "max"],
      ["price:prd_001", { expire: 0 }],
    ]);
  });

  it("`immediate: true` on a content tag is refused, nothing refreshed (D-265)", async () => {
    for (const tags of [
      ["home"],
      ["nav"],
      ["product:prd_001", "price:prd_001"],
    ]) {
      const res = await revalidateTags(
        signed(JSON.stringify({ tags, immediate: true })),
      );
      expect(res.status).toBe(422);
      expect(await res.json()).toMatchObject({
        error: { code: "IMMEDIATE_NOT_ALLOWED" },
      });
    }
    expect(calls).toEqual([]);
  });

  it("`immediate: true` on price, stock and existence tags is allowed", async () => {
    const tags = ["price:prd_001", "stock:prd_001", "product-slug:new-shirt"];
    const res = await revalidateTags(
      signed(JSON.stringify({ tags, immediate: true })),
    );
    expect(res.status).toBe(204);
    expect(calls).toEqual(tags.map((tag) => [tag, { expire: 0 }]));
  });

  it("tags that can hold a cached 'not found' are always immediate (D-219)", async () => {
    const tags = [
      "product-index",
      "category-index",
      "product-slug:new-shirt",
      "category:men/new-shirts",
      "page:new-page",
      "size-guide:new-guide",
    ];
    await revalidateTags(signed(JSON.stringify({ tags })));
    expect(calls).toEqual(tags.map((tag) => [tag, { expire: 0 }]));
  });

  it("rejects another secret (401) and a bad body (422) without touching the cache", async () => {
    const body = JSON.stringify({ tags: ["home"] });
    expect((await revalidateTags(signed(body, "x".repeat(40)))).status).toBe(
      401,
    );
    expect((await revalidateTags(signed('{"tags":[]}'))).status).toBe(422);
    expect((await revalidateTags(signed("not json"))).status).toBe(422);
    expect(calls).toEqual([]);
  });
});
