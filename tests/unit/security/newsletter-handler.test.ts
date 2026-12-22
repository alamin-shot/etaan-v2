import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { newsletterSubscribe } from "@/lib/api-handlers/newsletter-subscribe";

vi.mock("server-only", () => ({}));
const state = vi.hoisted(() => ({ bot: false, blocked: "", on: true }));
vi.mock("@/config/features", () => ({
  features: {
    get newsletter() {
      return state.on;
    },
  },
}));
vi.mock("@/lib/security/bot-check", () => ({
  isBotRequest: async () => state.bot,
}));
vi.mock("@/lib/rate-limit/rate-limiter", () => ({
  rateLimit: async (rule: { name: string }) => ({
    allowed: rule.name !== state.blocked,
    retryAfterSeconds: 60,
  }),
}));
vi.mock("@/lib/data-source/call-data-source", () => ({
  callDataSource: async () => ({ ok: true, data: undefined }),
}));

const subscribe = () =>
  newsletterSubscribe(
    new NextRequest("http://localhost/api/newsletter/subscribe", {
      method: "POST",
      body: JSON.stringify({ email: "a@example.com" }),
      headers: {
        host: "localhost",
        origin: "http://localhost",
        "content-type": "application/json",
      },
    }),
  );

describe("POST /api/newsletter/subscribe guards (D-215)", () => {
  beforeEach(() => {
    state.bot = false;
    state.blocked = "";
    state.on = true;
  });

  it("is closed while the newsletter is switched off (D-282 Q17)", async () => {
    state.on = false;
    expect((await subscribe()).status).toBe(404);
  });

  it("accepts a person", async () => {
    expect((await subscribe()).status).toBe(204);
  });

  it("rejects a request BotID classifies as a bot", async () => {
    state.bot = true;
    expect((await subscribe()).status).toBe(403);
  });

  it("answers 429 when the site-wide daily budget is used up", async () => {
    state.blocked = "newsletter-global";
    const res = await subscribe();
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBe("60");
  });

  it("a repeat email stays a silent 204", async () => {
    state.blocked = "newsletter-email";
    expect((await subscribe()).status).toBe(204);
  });
});
