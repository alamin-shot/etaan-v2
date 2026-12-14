"use client";

import { LocaleLinks } from "./LocaleLinks";
import { useLocaleOptions } from "@/hooks/i18n/use-locale-options";
import { useSearchQuery } from "@/hooks/i18n/use-search-query";
import type { LocaleSwitcherProps } from "@/types/components/shared/locale-switcher";

// Same page in the other language, with the current path and query (client only).
export function LocaleLinksWithQuery(props: LocaleSwitcherProps) {
  const options = useLocaleOptions(useSearchQuery());
  return <LocaleLinks {...props} options={options} />;
}
