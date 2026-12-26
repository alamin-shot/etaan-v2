import type { z } from "zod";

import type {
  returnableSchema,
  returnListSchema,
  returnQuerySchema,
  returnRowSchema,
  returnSchema,
} from "@/validations/api/admin/return-schemas";
import type {
  refundAskSchema,
  refundDecisionSchema,
  returnCreateSchema,
  returnReceiveSchema,
} from "@/validations/api/admin/return-write-schemas";

export type ReturnQuery = z.output<typeof returnQuerySchema>;
export type ReturnRow = z.infer<typeof returnRowSchema>;
export type ReturnList = z.infer<typeof returnListSchema>;
export type AdminReturn = z.infer<typeof returnSchema>;
export type Returnable = z.infer<typeof returnableSchema>;
export type ReturnCreate = z.infer<typeof returnCreateSchema>;
export type ReturnReceive = z.infer<typeof returnReceiveSchema>;
export type RefundAsk = z.infer<typeof refundAskSchema>;
export type RefundDecision = z.infer<typeof refundDecisionSchema>;
