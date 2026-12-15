import { describe, expect, it } from "vitest";

import { TEST_MOCK_SETTINGS } from "../../helpers/mock-router";
import { flashSaleWindow } from "@/mocks/data/catalog/flash-sale";
import { mockFault } from "@/mocks/helpers/faults";
import { matchPath } from "@/lib/routing/match-api-path";
import { priceAt } from "@/mocks/helpers/price-at";
import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";

const settings = TEST_MOCK_SETTINGS;

describe("mock router helpers", () => {
  it("matches fixed, :param and *rest patterns", () => {
    expect(matchPath("/content/home", "/content/home")).toEqual({});
    expect(
      matchPath("/catalog/products/:slug", "/catalog/products/oxford-shirt"),
    ).toEqual({
      slug: "oxford-shirt",
    });
    expect(
      matchPath("/catalog/products/:slug", "/catalog/products/a/related"),
    ).toBeNull();
    expect(
      matchPath("/catalog/categories/*path", "/catalog/categories/men/shirts"),
    ).toEqual({
      path: "men/shirts",
    });
    expect(
      matchPath("/catalog/categories/*path", "/catalog/categories"),
    ).toBeNull();
  });

  it("forces a fault by header and leaves other requests alone", () => {
    const forced = mockFault(
      {
        method: "GET",
        path: "/x",
        headers: { "x-mock-fault": "RATE_LIMITED" },
      },
      settings,
    );
    expect(forced).toMatchObject({
      status: 429,
      body: { error: { code: "RATE_LIMITED" } },
    });
    expect(mockFault({ method: "GET", path: "/x" }, settings)).toBeNull();
    expect(
      mockFault({ method: "GET", path: "/x" }, { ...settings, faultRate: 1 }),
    ).toMatchObject({ status: 503 });
  });

  it("runs the flash sale for 3 days from yesterday 00:00 Dhaka time", () => {
    const { startsAt, endsAt } = flashSaleWindow(
      new Date("2026-12-06T12:00:00+06:00"),
    );
    expect(startsAt.toISOString()).toBe("2026-12-04T18:00:00.000Z");
    expect(endsAt.toISOString()).toBe("2026-12-07T18:00:00.000Z");
  });

  it("uses the flash price while the sale runs and the regular price otherwise", () => {
    const product = MOCK_PRODUCTS.find((p) => p.slug === "striped-tee");
    if (!product) throw new Error("seed missing");
    const during = priceAt(product, new Date("2026-12-06T12:00:00+06:00"));
    expect(during).toMatchObject({
      currentPrice: 59000,
      currentCompareAt: 79000,
    });
    expect(during.flashSaleId).toBe("flash-weekend");
    const regular = MOCK_PRODUCTS.find((p) => p.slug === "pocket-tee");
    if (!regular) throw new Error("seed missing");
    expect(
      priceAt(regular, new Date("2026-12-06T12:00:00+06:00")),
    ).toMatchObject({
      currentPrice: 75000,
      currentCompareAt: 89000,
    });
  });
});
