import {
  FLASH_SALE_ID,
  flashSaleWindow,
} from "@/mocks/data/catalog/flash-sale";
import { productStock } from "@/mocks/helpers/stock";
import type { MockPricedProduct, MockProduct } from "@/types/mocks/catalog";

// Price at a moment: the flash price while the sale runs (regular price shown as "was"),
// otherwise the regular price with any standing markdown.
export function priceAt(product: MockProduct, now: Date): MockPricedProduct {
  const { startsAt, endsAt } = flashSaleWindow(now);
  const flashOn =
    product.flashPrice !== undefined && now >= startsAt && now < endsAt;
  const inStock = productStock(product) !== "out";
  if (flashOn && product.flashPrice !== undefined) {
    return {
      ...product,
      currentPrice: product.flashPrice,
      currentCompareAt: product.price,
      flashSaleId: FLASH_SALE_ID,
      inStock,
    };
  }
  return {
    ...product,
    currentPrice: product.price,
    currentCompareAt: product.compareAtPrice,
    inStock,
  };
}
