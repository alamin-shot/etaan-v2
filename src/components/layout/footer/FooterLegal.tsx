import { LocaleSwitcher } from "@/components/shared/locale-switcher";
import { siteConfig } from "@/config/site/site";
import { getCurrentYearCached } from "@/lib/date/get-current-year-cached";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { fill } from "@/lib/text/fill";

// Bottom strip: language switch + copyright.
export async function FooterLegal() {
  const locale = await getLocale();
  const [t, year] = await Promise.all([
    getDictionary(locale, "footer"),
    getCurrentYearCached(locale),
  ]);
  return (
    <div className="mx-auto flex max-w-page flex-col gap-4 border-t border-border px-gutter py-6 text-xs text-fg-muted md:flex-row md:items-center md:justify-between">
      <LocaleSwitcher label={t.language} />
      <p>{fill(t.copyright, { year, brand: siteConfig.name })}</p>
    </div>
  );
}
