import type { z } from "zod";

import type {
  orderContactSchema,
  orderMoveSchema,
  orderNoteRequestSchema,
  orderSettleSchema,
} from "@/validations/api/admin/order-change-schemas";
import type {
  adminOrderListSchema,
  adminOrderRowSchema,
  adminOrderSchema,
  orderCountsSchema,
  orderNoteSchema,
} from "@/validations/api/admin/order-schemas";
import type { adminOrderQuerySchema } from "@/validations/api/admin/order-query-schemas";

export type AdminOrderQuery = z.infer<typeof adminOrderQuerySchema>;
export type AdminOrderRow = z.infer<typeof adminOrderRowSchema>;
export type AdminOrderList = z.infer<typeof adminOrderListSchema>;
export type OrderCounts = z.infer<typeof orderCountsSchema>;
export type AdminOrder = z.infer<typeof adminOrderSchema>;
export type OrderNote = z.infer<typeof orderNoteSchema>;
export type OrderMove = z.infer<typeof orderMoveSchema>;
export type OrderContact = z.infer<typeof orderContactSchema>;
export type OrderNoteRequest = z.infer<typeof orderNoteRequestSchema>;
export type OrderSettle = z.infer<typeof orderSettleSchema>;
