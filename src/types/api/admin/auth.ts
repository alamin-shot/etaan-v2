import type { z } from "zod";
import type { enrollSchema } from "@/validations/api/admin/enroll-schema";

import type {
  backendStaffChallengeSchema,
  backendStaffSessionSchema,
  demoStaffAccountsSchema,
  staffLoginRequestSchema,
  staffLogoutRequestSchema,
  staffVerifyRequestSchema,
} from "@/validations/api/admin/auth-schemas";
import type {
  staffMeResponseSchema,
  staffPreferencesRequestSchema,
  staffSchema,
} from "@/validations/api/admin/staff-schemas";

// Admin auth contract types, inferred from the Zod schemas (D-214).
export type Staff = z.infer<typeof staffSchema>;
export type StaffMeResponse = z.infer<typeof staffMeResponseSchema>;
export type StaffPreferencesRequest = z.infer<
  typeof staffPreferencesRequestSchema
>;
export type StaffLoginRequest = z.infer<typeof staffLoginRequestSchema>;
export type StaffVerifyRequest = z.infer<typeof staffVerifyRequestSchema>;
export type StaffLogoutRequest = z.infer<typeof staffLogoutRequestSchema>;
export type BackendStaffChallenge = z.infer<typeof backendStaffChallengeSchema>;
export type BackendStaffSession = z.infer<typeof backendStaffSessionSchema>;
export type DemoStaffAccounts = z.infer<typeof demoStaffAccountsSchema>;

export type StaffEnroll = z.infer<typeof enrollSchema>;
