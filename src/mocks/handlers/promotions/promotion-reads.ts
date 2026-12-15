import { MOCK_DELIVERY } from "@/mocks/data/content/delivery-zones";
import {
  FLASH_SALE_HREF,
  FLASH_SALE_ID,
  FLASH_SALE_PRODUCT_IDS,
  FLASH_SALE_TITLE,
  flashSaleWindow,
} from "@/mocks/data/catalog/flash-sale";
import { ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

const money = (amount: number) => ({ amount, currency: "BDT" as const });

// GET /promotions/flash-sales/active (D-034)
export const getActiveFlashSales: MockHandler = (request, { now }) => {
  const { startsAt, endsAt } = flashSaleWindow(now);
  const active = now >= startsAt && now < endsAt;
  return ok(
    active
      ? [
          {
            id: FLASH_SALE_ID,
            title: FLASH_SALE_TITLE,
            startsAt: startsAt.toISOString(),
            endsAt: endsAt.toISOString(),
            productIds: FLASH_SALE_PRODUCT_IDS,
            href: FLASH_SALE_HREF,
          },
        ]
      : [],
  );
};

// GET /time: server time for countdowns (MOCK_NOW aware).
export const getTime: MockHandler = (_request, { now }) =>
  ok({ now: now.toISOString() });

// GET /delivery/zones (D-048)
export const getDeliveryZones: MockHandler = () => {
  return ok({
    zones: MOCK_DELIVERY.zones.map((zone) => ({
      id: zone.id,
      name: zone.name,
      fee: money(zone.fee),
      etaDays: zone.etaDays,
    })),
    freeShippingThreshold: money(MOCK_DELIVERY.freeShippingThreshold),
  });
};
