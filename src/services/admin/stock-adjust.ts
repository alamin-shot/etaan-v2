import { adminRequest } from "@/lib/admin/http/admin-request";
import { stockAdjustResultSchema } from "@/validations/api/admin/stock-adjust-schemas";
import type { StockAdjust } from "@/types/forms/admin-stock-adjust";

// POST /stock/adjust: add or remove pieces with a reason (plan 27).
export const adjustStock = (data: StockAdjust, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/stock/adjust", data, idempotencyKey },
    stockAdjustResultSchema,
  );
