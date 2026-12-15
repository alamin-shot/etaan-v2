import { describe, expect, it } from "vitest";

import { testRouter as mockRouter } from "../../helpers/mock-router";

describe("mock GET /content/navigation", () => {
  it("returns the contract envelope", async () => {
    const res = await mockRouter({
      method: "GET",
      path: "/content/navigation",
    });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      data: {
        audiences: [
          { id: "men", label: "Men", href: "/c/men" },
          { id: "women" },
          { id: "juniors" },
        ],
      },
    });
  });

  it("answers unknown paths with NOT_FOUND", async () => {
    const res = await mockRouter({ method: "GET", path: "/nope" });
    expect(res).toMatchObject({
      status: 404,
      body: { error: { code: "NOT_FOUND" } },
    });
  });
});
