import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { flashSaleSchema } from "@/validations/api/admin/flash-sale-schemas";
import { saleProductsSchema } from "@/validations/api/admin/promo-extra-schemas";
import type {
  FlashSaleUpdate,
  FlashSaleWrite,
} from "@/types/api/admin/discounts";

// Flash sale services (BACKEND-ADMIN §8): /flash-sales/*, and a category's products for one.
export const getSaleProducts = (categoryId: string) =>
  adminRequest(
    {
      method: "GET",
      url: "/promotions/category-products",
      params: { categoryId },
    },
    saleProductsSchema,
  );

export const createFlashSale = (data: FlashSaleWrite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/flash-sales", data, idempotencyKey },
    flashSaleSchema,
  );

export const updateFlashSale = (id: string, data: FlashSaleUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/flash-sales/${id}`, data },
    flashSaleSchema,
  );

export const endFlashSale = (id: string) =>
  adminRequest(
    { method: "POST", url: `/flash-sales/${id}/end` },
    flashSaleSchema,
  );

export const deleteFlashSale = (id: string) =>
  adminRequest({ method: "DELETE", url: `/flash-sales/${id}` }, z.undefined());
