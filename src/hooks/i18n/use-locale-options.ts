"use client";

import { useParams, usePathname } from "next/navigation";

import { LOCALE_NAMES } from "@/constants/locale-names";
import { LOCALES } from "@/constants/locales";
import { useHydrated } from "@/hooks/common/use-hydrated";
import { switchLocalePath } from "@/lib/i18n/switch-locale-path";
import type { LocaleOption } from "@/types/components/shared/locale-switcher";

// One link per language for the current page (path + query kept, D-208). Until hydration it links to
// each home page, like the server HTML: the server may render a page under another path (the 404).
export function useLocaleOptions(query = ""): LocaleOption[] {
  const pathname = usePathname();
  const { locale } = useParams();
  const hydrated = useHydrated();
  return LOCALES.map((target) => ({
    locale: target,
    name: LOCALE_NAMES[target],
    href: hydrated ? switchLocalePath(target, pathname, query) : `/${target}`,
    current: target === locale,
  }));
}
