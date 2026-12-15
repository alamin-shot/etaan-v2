"use client";

import en from "@/messages/en/errors.json";

// error.tsx and global-error.tsx are client components, so they read the error text from the
// bundled English dictionary (English only, D-238).
export function useErrorMessages() {
  return { t: en };
}
