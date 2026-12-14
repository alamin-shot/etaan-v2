"use client";

import { useState } from "react";
import type { MouseEvent } from "react";

import type { OpenLightboxApi } from "@/types/components/ui/lightbox";

// Opens a Lightbox at one image. `session` is its key: every opening starts fresh at that image, and
// nothing is loaded before the first one.
export function useOpenLightbox(): OpenLightboxApi {
  const [state, setState] = useState({ open: false, start: 0, session: 0 });
  return {
    ...state,
    openAt: (start: number, event: MouseEvent<HTMLElement>) => {
      // Safari does not focus a clicked button; the dialog returns focus to whatever has it now.
      event.currentTarget.focus();
      setState(({ session }) => ({ open: true, start, session: session + 1 }));
    },
    onClose: () => setState((current) => ({ ...current, open: false })),
  };
}
