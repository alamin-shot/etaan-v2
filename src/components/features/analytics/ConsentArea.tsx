"use client";

import Script from "next/script";

import {
  ConsentBanner,
  LazyConsentSettings,
} from "@/components/shared/consent-banner";
import { GA_ID } from "@/config/analytics";
import { useConsent } from "@/hooks/analytics/use-consent";
import type { ConsentAreaProps } from "@/types/components/shared/consent-banner";

// The banner, the settings, and Google's script (after the page is idle, never after "Reject").
export function ConsentArea({ t }: ConsentAreaProps) {
  const consent = useConsent();
  return (
    <>
      {consent.scriptAllowed ? (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="lazyOnload"
        />
      ) : null}
      {consent.asking ? (
        <ConsentBanner
          t={t}
          onAccept={() => consent.answer("granted")}
          onReject={() => consent.answer("denied")}
          onSettings={consent.openSettings}
        />
      ) : null}
      {consent.settingsOpen ? (
        <LazyConsentSettings open t={t} onClose={consent.closeSettings} />
      ) : null}
    </>
  );
}
