import type { z } from "zod";

import type {
  acceptInviteSchema,
  staffInviteSchema,
  staffRowSchema,
  staffUpdateSchema,
} from "@/validations/api/admin/staff-account-schemas";

export type StaffRow = z.infer<typeof staffRowSchema>;
export type StaffInvite = z.infer<typeof staffInviteSchema>;
export type StaffUpdate = z.infer<typeof staffUpdateSchema>;
export type AcceptInvite = z.infer<typeof acceptInviteSchema>;
