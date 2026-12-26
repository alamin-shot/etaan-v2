import { fill } from "@/lib/text/fill";
import type { Discount } from "@/types/api/admin/discounts";
import type { DiscountsText } from "@/types/forms/admin-discount";

// "12" or "12 of 100"
export const usedText = (
  { used, usageLimit }: Pick<Discount, "used" | "usageLimit">,
  t: DiscountsText,
) =>
  usageLimit === null
    ? String(used)
    : fill(t.used, { used, limit: usageLimit });
