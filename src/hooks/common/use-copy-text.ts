"use client";

import { useState } from "react";

import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import type { CopyTextState } from "@/types/hooks/copy";

const SHOWN_MS = 2000;

// Copies a text to the clipboard; the result shows for two seconds.
export function useCopyText(): CopyTextState {
  const [result, setResult] = useState<CopyTextState["result"]>("idle");
  const reset = useDebouncedCallback(() => setResult("idle"), SHOWN_MS);
  return {
    result,
    copy: async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        setResult("copied");
      } catch {
        setResult("failed");
      }
      reset();
    },
  };
}
