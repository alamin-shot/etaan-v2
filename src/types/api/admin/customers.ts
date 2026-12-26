import type { z } from "zod";

import type {
  customerBlockSchema,
  customerListSchema,
  customerNoteSchema,
  customerQuerySchema,
  customerRowSchema,
  customerSchema,
  customerUpdateSchema,
  customerWriteSchema,
} from "@/validations/api/admin/customer-schemas";

export type CustomerQuery = z.output<typeof customerQuerySchema>;
export type CustomerRow = z.infer<typeof customerRowSchema>;
export type CustomerList = z.infer<typeof customerListSchema>;
export type Customer = z.infer<typeof customerSchema>;
export type CustomerWrite = z.output<typeof customerWriteSchema>;
export type CustomerUpdate = z.output<typeof customerUpdateSchema>;
export type CustomerNote = z.infer<typeof customerNoteSchema>;
export type CustomerBlock = z.infer<typeof customerBlockSchema>;
