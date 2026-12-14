import "server-only";

import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";

import { isLocale } from "@/lib/i18n/is-locale";
import type { Locale } from "@/types/i18n/locale";

// The current language from the [locale] root segment (next/root-params), for server components.
// Not for use inside 'use cache': pass the locale into cached functions as an argument (Part 1 §2).
export async function getLocale(): Promise<Locale> {
  const value = await rootLocale();
  if (!value || !isLocale(value)) notFound();
  return value;
}
