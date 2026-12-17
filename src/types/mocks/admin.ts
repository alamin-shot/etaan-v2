import type { AuditEntry } from "@/types/api/admin/overview";
import type { StaffRole } from "@/types/admin/staff";

// Mock staff: one per role (D-167). `salt`/`hash` = scrypt of the demo password; no 2FA secret,
// the code is MOCK_TOTP_CODE (D-250 Q2: everyone is already enrolled).
export type MockStaffRecord = {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  salt: string;
  hash: string;
};

export type StaffChallengeRecord = { staffId: string; tries: number };

// Start of one staff sign-in (token family), for the 8 h absolute cap (D-162).
export type StaffSessionRecord = { staffId: string; startedAt: number };

export type FailureRecord = { count: number };

export type NewAuditEntry = Omit<AuditEntry, "id" | "at">;
