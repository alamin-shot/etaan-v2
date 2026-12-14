import { describe, expect, it } from "vitest";
import { z } from "zod";

import { MOCK_TEST_NOW, testRouter } from "../../helpers/mock-router";
import { categoryPageSchema } from "@/validations/api/catalog/category-schemas";
import { contentPageSchema } from "@/validations/api/content/content-page-schema";
import { homeContentSchema } from "@/validations/api/content/home-schema";
import { navigationSchema } from "@/validations/api/content/navigation-schema";
import {
  deliveryZonesSchema,
  flashSalesSchema,
  serverTimeSchema,
} from "@/validations/api/content/promotions-schemas";

const envelope = z.object({ data: z.unknown() });

async function data(path: `/${string}`, locale = "en") {
  const res = await testRouter({ method: "GET", path, query: { locale } });
  expect(res.status).toBe(200);
  return envelope.parse(res.body).data;
}

describe("content mocks match the contract", () => {
  it("navigation with collection tiles, home and landing", async () => {
    const nav = navigationSchema.parse(await data("/content/navigation", "bn"));
    expect(nav.audiences.every((a) => a.collectionTiles.length === 3)).toBe(
      true,
    );
    const home = homeContentSchema.parse(await data("/content/home"));
    expect(home.sections.map((s) => s.type)).toEqual([
      "heroBanner",
      "tileGrid",
      "tabbedRail",
      "promoBanner",
      "productRail",
    ]);
    const men = categoryPageSchema.parse(await data("/catalog/categories/men"));
    expect(men.content?.sections).toHaveLength(2);
  });

  it("content pages with stable anchors, and 404 for unknown pages", async () => {
    const faq = contentPageSchema.parse(await data("/content/pages/faq", "bn"));
    expect(faq.faq?.map((item) => item.anchorId)).toEqual([
      "faq-1",
      "faq-2",
      "faq-3",
    ]);
    contentPageSchema.parse(await data("/content/pages/privacy"));
    const missing = await testRouter({
      method: "GET",
      path: "/content/pages/nope",
      query: { locale: "en" },
    });
    expect(missing.status).toBe(404);
  });

  it("flash sale, server time (MOCK_NOW) and delivery zones", async () => {
    const [sale] = flashSalesSchema.parse(
      await data("/promotions/flash-sales/active"),
    );
    expect(sale?.productIds.length).toBeGreaterThan(10);
    const time = serverTimeSchema.parse(await data("/time"));
    expect(Date.parse(time.now)).toBe(Date.parse(MOCK_TEST_NOW));
    const delivery = deliveryZonesSchema.parse(
      await data("/delivery/zones", "bn"),
    );
    expect(delivery.freeShippingThreshold.amount).toBe(300000);
    expect(delivery.zones.map((z) => z.fee.amount)).toEqual([8000, 15000]);
  });
});
