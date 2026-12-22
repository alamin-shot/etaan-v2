"use client";

import { useConsent } from "@/hooks/analytics/use-consent";
import type { CookieSettingsButtonProps } from "@/types/components/shared/consent-banner";

// "Cookie settings" in the footer.
export function CookieSettingsButton({ label }: CookieSettingsButtonProps) {
  const { openSettings } = useConsent();
  return (
    <button
      type="button"
      onClick={openSettings}
      className="min-h-6 underline underline-offset-4"
    >
      {label}
    </button>
  );
}
