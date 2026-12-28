"use client";

import { useErrorMessages } from "./use-error-messages";
import { isMissingChunk } from "@/lib/version/is-missing-chunk";
import type {
  ErrorBoundaryProps,
  ErrorText,
} from "@/types/components/error-boundary";

// Text and button of an error page (`own`: the admin's text for an ordinary error). When code of an older version is gone, trying again can't
// work, so the button reloads the page (D-334).
export function useErrorContent(
  { error, retry }: ErrorBoundaryProps,
  own?: ErrorText,
) {
  const { t } = useErrorMessages();
  return isMissingChunk(error)
    ? {
        title: t.updatedTitle,
        text: t.updatedText,
        button: t.reload,
        onClick: () => window.location.reload(),
      }
    : {
        title: own?.title ?? t.errorTitle,
        text: own?.text ?? t.errorText,
        button: t.retry,
        onClick: () => retry(),
      };
}
