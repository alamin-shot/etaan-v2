import type {
  ADMIN_LOGIN_REASONS,
  ADMIN_MESSAGES,
} from "@/constants/admin/session";

export type AdminLoginReason = (typeof ADMIN_LOGIN_REASONS)[number];
export type AdminMessage = (typeof ADMIN_MESSAGES)[number];
