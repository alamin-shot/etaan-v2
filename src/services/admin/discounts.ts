import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { discountSchema } from "@/validations/api/admin/discount-schemas";
import type {
  DiscountUpdate,
  DiscountWrite,
} from "@/types/api/admin/discounts";

// Discount code services (BACKEND-ADMIN §7): /discounts/* only.
export const createDiscount = (data: DiscountWrite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/discounts", data, idempotencyKey },
    discountSchema,
  );

export const updateDiscount = (id: string, data: DiscountUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/discounts/${id}`, data },
    discountSchema,
  );

export const deleteDiscount = (id: string) =>
  adminRequest({ method: "DELETE", url: `/discounts/${id}` }, z.undefined());
