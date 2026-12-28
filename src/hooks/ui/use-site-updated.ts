"use client";

import { useEffect } from "react";

import { SITE_UPDATED_EVENT } from "@/constants/site-updated";
import { useErrorMessages } from "@/hooks/i18n/use-error-messages";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { isMissingChunk } from "@/lib/version/is-missing-chunk";
import { selectPushToast, selectToasts } from "@/store/ui/ui-selectors";

// A tab from before an update (D-334): asks for a reload with one toast. It never reloads by
// itself, so nothing that is being typed is lost.
export function useSiteUpdated() {
  const { t } = useErrorMessages();
  const pushToast = useUiStore(selectPushToast);
  const shown = useUiStore(selectToasts).some(
    ({ message }) => message === t.updatedText,
  );
  useEffect(() => {
    if (shown) return;
    const ask = () =>
      pushToast(t.updatedText, {
        action: { label: t.reload, onClick: () => window.location.reload() },
      });
    const onRejection = ({ reason }: PromiseRejectionEvent) => {
      if (isMissingChunk(reason)) ask();
    };
    window.addEventListener(SITE_UPDATED_EVENT, ask);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener(SITE_UPDATED_EVENT, ask);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, [shown, pushToast, t]);
}
