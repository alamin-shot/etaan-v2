import { describe, expect, it } from "vitest";

import { negotiateLocale } from "@/lib/i18n/negotiate-locale";

describe("negotiateLocale", () => {
  it("picks bn for Bangla browsers", () => {
    expect(negotiateLocale("bn-BD,bn;q=0.9,en;q=0.8")).toBe("bn");
    expect(negotiateLocale("bn")).toBe("bn");
  });

  it("picks en for English browsers and respects q values", () => {
    expect(negotiateLocale("en-US,en;q=0.9")).toBe("en");
    expect(negotiateLocale("en;q=0.5,bn;q=0.9")).toBe("bn");
  });

  it("falls back to en (D-071) for other, missing or malformed headers", () => {
    expect(negotiateLocale("fr-FR,fr;q=0.9")).toBe("en");
    expect(negotiateLocale(null)).toBe("en");
    expect(negotiateLocale("***;;q=")).toBe("en");
  });
});
