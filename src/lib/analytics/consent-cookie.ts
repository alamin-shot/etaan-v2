import {
  CONSENT_CHOICES,
  CONSENT_COOKIE,
  CONSENT_DAYS,
} from "@/constants/analytics/consent";
import type { ConsentChoice } from "@/types/analytics/consent";

// Browser only. Null = not answered yet.
export function readConsent(): ConsentChoice | null {
  const value = new RegExp(`(?:^|; )${CONSENT_COOKIE}=([a-z]+)`).exec(
    document.cookie,
  )?.[1];
  return CONSENT_CHOICES.find((choice) => choice === value) ?? null;
}

export function writeConsent(choice: ConsentChoice) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${choice}; Path=/; Max-Age=${CONSENT_DAYS * 86_400}; SameSite=Lax${secure}`;
}
