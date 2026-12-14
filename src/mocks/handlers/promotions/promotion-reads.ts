import { MOCK_DELIVERY } from "@/mocks/data/content/delivery-zones";
import {
  FLASH_SALE_HREF,
  FLASH_SALE_ID,
  FLASH_SALE_PRODUCT_IDS,
  FLASH_SALE_TITLE,
  flashSaleWindow,
} from "@/mocks/data/catalog/flash-sale";
import { ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { localeQuerySchema } from "@/validations/api/locale-schema";
import type { MockHandler } from "@/types/mocks/handler";

const money = (amount: number) => ({ amount, currency: "BDT" as const });

// GET /promotions/flash-sales/active?locale= (D-034)
export const getActiveFlashSales: MockHandler = (request, { now }) => {
  const input = validateInput(localeQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { startsAt, endsAt } = flashSaleWindow(now);
  const active = now >= startsAt && now < endsAt;
  return ok(
    active
      ? [
          {
            id: FLASH_SALE_ID,
            title: FLASH_SALE_TITLE[input.value.locale],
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

// GET /delivery/zones?locale= (D-048)
export const getDeliveryZones: MockHandler = (request) => {
  const input = validateInput(localeQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { locale } = input.value;
  return ok({
    zones: MOCK_DELIVERY.zones.map((zone) => ({
      id: zone.id,
      name: zone.name[locale],
      fee: money(zone.fee),
      etaDays: zone.etaDays,
    })),
    freeShippingThreshold: money(MOCK_DELIVERY.freeShippingThreshold),
  });
};
