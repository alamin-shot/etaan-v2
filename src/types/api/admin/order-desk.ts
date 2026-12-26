import type { z } from "zod";

import type {
  CALL_RESULTS,
  ORDER_AMOUNTS,
  ORDER_SOURCES,
} from "@/constants/admin/order-desk";
import type {
  orderBulkResultSchema,
  orderBulkSchema,
  phoneLookupResultSchema,
} from "@/validations/api/admin/order-bulk-schemas";
import type {
  orderCreateSchema,
  orderLinesUpdateSchema,
  orderQuoteRequestSchema,
  orderQuoteSchema,
  staffDiscountSchema,
} from "@/validations/api/admin/order-desk-schemas";
import type {
  orderCallRequestSchema,
  orderLabelsSchema,
} from "@/validations/api/admin/order-follow-schemas";
import type {
  assigneeSchema,
  orderCallSchema,
} from "@/validations/api/admin/order-extra-schemas";

export type OrderSource = (typeof ORDER_SOURCES)[number];
export type OrderAmount = (typeof ORDER_AMOUNTS)[number];
export type CallResult = (typeof CALL_RESULTS)[number];
export type StaffDiscount = z.infer<typeof staffDiscountSchema>;
export type OrderQuoteRequest = z.infer<typeof orderQuoteRequestSchema>;
export type OrderQuote = z.infer<typeof orderQuoteSchema>;
export type OrderCreate = z.infer<typeof orderCreateSchema>;
export type OrderLinesUpdate = z.infer<typeof orderLinesUpdateSchema>;
export type OrderCall = z.infer<typeof orderCallSchema>;
export type OrderCallRequest = z.infer<typeof orderCallRequestSchema>;
export type OrderLabels = z.infer<typeof orderLabelsSchema>;
export type OrderAssignee = z.infer<typeof assigneeSchema>;
export type OrderBulk = z.infer<typeof orderBulkSchema>;
export type OrderBulkResult = z.infer<typeof orderBulkResultSchema>;
export type PhoneLookup = z.infer<typeof phoneLookupResultSchema>["customer"];
