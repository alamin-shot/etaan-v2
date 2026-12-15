"use client";

import { useEffect, useState } from "react";

import { isTextField } from "@/lib/dom/is-text-field";

// Whether a text field has focus right now (updated on focusin/focusout).
export function useTextFieldFocus() {
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const update = () => setTyping(isTextField(document.activeElement));
    const later = () => setTimeout(update, 0);
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", later);
    return () => {
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", later);
    };
  }, []);
  return typing;
}
