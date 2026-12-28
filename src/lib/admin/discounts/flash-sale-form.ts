import { DISCOUNT_LIMITS } from "@/constants/admin/discounts";
import {
  toBannerForm,
  toPicturesWrite,
} from "@/lib/admin/discounts/promo-extra-form";
import { fromMoment, toMoment } from "@/lib/date/moment";
import type { FlashSale, FlashSaleWrite } from "@/types/api/admin/discounts";
import type { FlashSaleFormValues } from "@/types/forms/admin-discount";

export const emptyFlashSaleForm = (
  withBanner = false,
): FlashSaleFormValues => ({
  title: "",
  startsAt: toMoment(null),
  endsAt: toMoment(null),
  perCustomerLimit: String(DISCOUNT_LIMITS.perCustomerDefault),
  items: [],
  banner: withBanner ? toBannerForm(null) : null,
});

export const toFlashSaleForm = (
  sale: FlashSale,
  withBanner = false,
): FlashSaleFormValues => ({
  title: sale.title,
  startsAt: toMoment(sale.startsAt),
  endsAt: toMoment(sale.endsAt),
  perCustomerLimit: String(sale.perCustomerLimit),
  items: sale.items.map((item) => ({ ...item, price: item.price.amount })),
  banner: withBanner ? toBannerForm(sale.banner) : null,
});

export const toFlashSaleWrite = (v: FlashSaleFormValues): FlashSaleWrite => ({
  title: v.title,
  startsAt: fromMoment(v.startsAt) ?? "",
  endsAt: fromMoment(v.endsAt) ?? "",
  perCustomerLimit: Number(v.perCustomerLimit),
  items: v.items.map(({ productId, salePrice }) => ({
    productId,
    salePrice: salePrice ?? 0,
  })),
  banner: toPicturesWrite(v.banner),
});

// A price less some percent, rounded down to whole Taka (D-202).
export const percentOff = (price: number, percent: number) =>
  Math.floor((price * (100 - percent)) / 10_000) * 100;
