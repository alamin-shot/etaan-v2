import type { z } from "zod";

import type {
  accountNameSchema,
  accountPasswordSchema,
  staffSessionsSchema,
} from "@/validations/api/admin/account-schemas";

export type AccountName = z.output<typeof accountNameSchema>;
export type AccountPassword = z.output<typeof accountPasswordSchema>;
export type StaffSessions = z.output<typeof staffSessionsSchema>;
