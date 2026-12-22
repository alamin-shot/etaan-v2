"use client";

import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useConsentStore } from "@/hooks/store/use-consent-store";
import { readConsent } from "@/lib/analytics/consent-cookie";
import { saveConsent } from "@/services/analytics/save-consent";
import {
  selectConsentActions,
  selectConsentChoice,
  selectSettingsOpen,
} from "@/store/consent/consent-selectors";
import type { ConsentApi } from "@/types/hooks/analytics";

// The visitor's answer about statistics (D-046). Pages are static, so the cookie is read after the
// page is on screen; nothing shows until then.
export function useConsent(): ConsentApi {
  const choice = useConsentStore(selectConsentChoice);
  const settingsOpen = useConsentStore(selectSettingsOpen);
  const { setChoice, openSettings, closeSettings } = useConsentStore(
    useShallow(selectConsentActions),
  );
  useEffect(() => setChoice(readConsent() ?? "unset"), [setChoice]);
  return {
    asking: choice === "unset",
    scriptAllowed: choice === "unset" || choice === "granted",
    settingsOpen,
    answer: (next) => {
      saveConsent(next);
      setChoice(next);
      closeSettings();
    },
    openSettings,
    closeSettings,
  };
}
