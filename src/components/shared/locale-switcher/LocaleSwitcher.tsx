import { Suspense } from "react";

import { LocaleLinks } from "./LocaleLinks";
import { LocaleLinksWithQuery } from "./LocaleLinksWithQuery";
import { LOCALE_NAMES } from "@/constants/locale-names";
import { LOCALES } from "@/constants/locales";
import { getLocale } from "@/lib/i18n/get-locale";
import type { LocaleSwitcherProps } from "@/types/components/shared/locale-switcher";

// Static pages cannot read the path and query on the server (§13.3; the 404 page is even served from
// another path). The HTML holds links to each language's home; on the client they become the same
// page in the other language. Same size either way: no layout shift.
export async function LocaleSwitcher(props: LocaleSwitcherProps) {
  const locale = await getLocale();
  const homes = LOCALES.map((target) => ({
    locale: target,
    name: LOCALE_NAMES[target],
    href: `/${target}` as const,
    current: target === locale,
  }));
  return (
    <Suspense fallback={<LocaleLinks {...props} options={homes} />}>
      <LocaleLinksWithQuery {...props} />
    </Suspense>
  );
}
