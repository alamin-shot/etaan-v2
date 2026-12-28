import {
  toBannerForm,
  toCodeBannerWrite,
  toScopeForm,
  toScopeWrite,
} from "@/lib/admin/discounts/promo-extra-form";
import { fromMoment, toMoment } from "@/lib/date/moment";
import type { Discount, DiscountWrite } from "@/types/api/admin/discounts";
import type { DiscountFormValues } from "@/types/forms/admin-discount";

const count = (text: string) => (text === "" ? null : Number(text));

// A new code starts now and is switched on.
export const emptyDiscountForm = (now: string): DiscountFormValues => ({
  code: "",
  kind: "percent",
  percent: "",
  amount: null,
  maxDiscount: null,
  minSpend: null,
  startsAt: toMoment(now),
  endsAt: toMoment(null),
  usageLimit: "",
  perPhoneLimit: "",
  excludeSaleItems: false,
  active: true,
});

/** Scope and picture, or nothing without category ids: the backend doesn't have them yet. */
export const promoFields = (
  saved: Discount | null,
  categories: readonly string[] | null,
): Pick<DiscountFormValues, "scope" | "banner"> =>
  categories
    ? {
        scope: toScopeForm(saved?.scope, categories),
        banner: toBannerForm(saved?.banner),
      }
    : {};

export const toDiscountForm = (d: Discount): DiscountFormValues => ({
  code: d.code,
  kind: d.kind,
  percent: d.kind === "percent" ? String(d.value) : "",
  amount: d.kind === "amount" ? d.value : null,
  maxDiscount: d.maxDiscount,
  minSpend: d.minSpend,
  startsAt: toMoment(d.startsAt),
  endsAt: toMoment(d.endsAt),
  usageLimit: d.usageLimit === null ? "" : String(d.usageLimit),
  perPhoneLimit: d.perPhoneLimit === null ? "" : String(d.perPhoneLimit),
  excludeSaleItems: d.excludeSaleItems,
  active: d.active,
});

const valueOf = ({ kind, percent, amount }: DiscountFormValues) =>
  kind === "percent" ? Number(percent) : kind === "amount" ? (amount ?? 0) : 0;

// Checked form values → the body (the start is set by then).
export const toDiscountWrite = (v: DiscountFormValues): DiscountWrite => ({
  code: v.code,
  kind: v.kind,
  value: valueOf(v),
  maxDiscount: v.kind === "percent" ? v.maxDiscount || null : null,
  // ৳0 means no minimum.
  minSpend: v.minSpend || null,
  startsAt: fromMoment(v.startsAt) ?? "",
  endsAt: fromMoment(v.endsAt),
  usageLimit: count(v.usageLimit),
  perPhoneLimit: count(v.perPhoneLimit),
  excludeSaleItems: v.excludeSaleItems,
  active: v.active,
  scope: toScopeWrite(v),
  banner: toCodeBannerWrite(v.banner),
});
