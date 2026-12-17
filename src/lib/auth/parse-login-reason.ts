import { LOGIN_REASONS } from "@/constants/auth/session";
import type { LoginReason } from "@/types/auth/login";

// `?reason=` → a known reason or null (unknown values are ignored, D-236).
export function parseLoginReason(value: unknown): LoginReason | null {
  return LOGIN_REASONS.find((reason) => reason === value) ?? null;
}
