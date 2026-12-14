import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import type { LocalizedText } from "@/types/mocks/handler";

const DAY_MS = 86_400_000;
const DHAKA_OFFSET_MS = 6 * 3_600_000;

export const FLASH_SALE_ID = "flash-weekend";

// "Shop the sale" opens the shop-wide sale collection (D-221).
export const FLASH_SALE_HREF = "/c/sale";

export const FLASH_SALE_TITLE: LocalizedText = {
  en: "Flash sale",
  bn: "ফ্ল্যাশ সেল",
};

// A rolling 3-day sale (yesterday 00:00 Dhaka → 3 days later), so the mock always has a live
// countdown; MOCK_NOW pins it for tests (D-034). Products with a `flash=` price take part.
export function flashSaleWindow(now: Date) {
  const dhakaDay = Math.floor((now.getTime() + DHAKA_OFFSET_MS) / DAY_MS);
  const startsAt = new Date((dhakaDay - 1) * DAY_MS - DHAKA_OFFSET_MS);
  const endsAt = new Date(startsAt.getTime() + 3 * DAY_MS);
  return { startsAt, endsAt };
}

export const FLASH_SALE_PRODUCT_IDS = MOCK_PRODUCTS.filter(
  (product) => product.flashPrice,
).map((product) => product.id);
