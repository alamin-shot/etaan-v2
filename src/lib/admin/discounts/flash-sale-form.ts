import { DISCOUNT_LIMITS } from "@/constants/admin/discounts";
import { fromMoment, toMoment } from "@/lib/date/moment";
import type { FlashSale, FlashSaleWrite } from "@/types/api/admin/discounts";
import type { FlashSaleFormValues } from "@/types/forms/admin-discount";

export const emptyFlashSaleForm = (): FlashSaleFormValues => ({
  title: "",
  startsAt: toMoment(null),
  endsAt: toMoment(null),
  perCustomerLimit: String(DISCOUNT_LIMITS.perCustomerDefault),
  items: [],
});

export const toFlashSaleForm = (sale: FlashSale): FlashSaleFormValues => ({
  title: sale.title,
  startsAt: toMoment(sale.startsAt),
  endsAt: toMoment(sale.endsAt),
  perCustomerLimit: String(sale.perCustomerLimit),
  items: sale.items.map((item) => ({ ...item, price: item.price.amount })),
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
});

// A price less some percent, rounded down to whole Taka (D-202).
export const percentOff = (price: number, percent: number) =>
  Math.floor((price * (100 - percent)) / 10_000) * 100;
