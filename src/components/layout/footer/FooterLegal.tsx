import { CookieSettingsButton } from "@/components/shared/consent-banner";
import { GA_ID } from "@/config/analytics";
import { getCurrentYearCached } from "@/lib/date/get-current-year-cached";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import { getBrand } from "@/services/content/get-brand";

// Bottom strip: copyright and, where statistics exist, the cookie settings.
export async function FooterLegal() {
  const [t, consent, year, { name }] = await Promise.all([
    getDictionary("footer"),
    getDictionary("consent"),
    getCurrentYearCached(),
    getBrand(),
  ]);
  return (
    <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border px-gutter py-6 text-xs text-fg-muted">
      <p>{fill(t.copyright, { year, brand: name })}</p>
      {GA_ID ? <CookieSettingsButton label={consent.settingsTitle} /> : null}
    </div>
  );
}
