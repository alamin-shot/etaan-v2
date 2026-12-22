import { describe, expect, it } from "vitest";

import { parseServerEnv } from "@/config/env-schema";

const base = {
  NODE_ENV: "test" as const,
  MOCK_BACKEND: "true",
  SHOP_HOST: "localhost:3000",
};

describe("shop switches (plan 22 §4.11)", () => {
  it("are on when nothing is set", () => {
    const empty = parseServerEnv({
      ...base,
      ORDERS_OPEN: "",
      SEARCH_INDEXING: "",
    });
    expect(empty.ORDERS_OPEN).not.toBe("false");
    expect(empty.SEARCH_INDEXING).not.toBe("false");
    expect(parseServerEnv({ ...base, ORDERS_OPEN: "false" })).toMatchObject({
      ORDERS_OPEN: "false",
    });
  });

  it("a typing mistake stops the build instead of being ignored", () => {
    expect(() => parseServerEnv({ ...base, ORDERS_OPEN: "no" })).toThrow();
    expect(() => parseServerEnv({ ...base, SEARCH_INDEXING: "off" })).toThrow();
  });
});
