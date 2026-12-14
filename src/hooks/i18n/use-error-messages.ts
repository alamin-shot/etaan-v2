"use client";

import { useParams } from "next/navigation";

import bn from "@/messages/bn/errors.json";
import en from "@/messages/en/errors.json";
import { DEFAULT_LOCALE } from "@/constants/locales";
import { isLocale } from "@/lib/i18n/is-locale";

// error.tsx and global-error.tsx are client components (no root params), so they pick the error
// text from the URL's locale; both files are tiny. Falls back to the default language.
export function useErrorMessages() {
  const params = useParams();
  const value = typeof params.locale === "string" ? params.locale : "";
  const locale = isLocale(value) ? value : DEFAULT_LOCALE;
  return { locale, t: locale === "bn" ? bn : en };
}
