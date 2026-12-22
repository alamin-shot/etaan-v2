"use client";

import { useForm } from "react-hook-form";

import { useConsent } from "./use-consent";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { readConsent } from "@/lib/analytics/consent-cookie";
import { loadConsentSchema } from "@/lib/analytics/schema-loader";
import type { ConsentFormValues } from "@/types/forms/consent";
import type { ConsentSettingsApi } from "@/types/hooks/analytics";

// The settings dialog: statistics on or off. It only ever renders in the browser.
export function useConsentSettings(): ConsentSettingsApi {
  const { answer } = useConsent();
  const resolver = useLazyZodResolver(loadConsentSchema, null);
  const form = useForm<ConsentFormValues>({
    resolver,
    defaultValues: { statistics: readConsent() === "granted" },
  });
  return {
    form,
    onSubmit: ({ statistics }) => answer(statistics ? "granted" : "denied"),
  };
}
