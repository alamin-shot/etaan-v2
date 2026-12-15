import { siteConfig } from "@/config/site/site";
import { getCurrentYearCached } from "@/lib/date/get-current-year-cached";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";

// Bottom strip: copyright.
export async function FooterLegal() {
  const [t, year] = await Promise.all([
    getDictionary("footer"),
    getCurrentYearCached(),
  ]);
  return (
    <div className="mx-auto max-w-page border-t border-border px-gutter py-6 text-xs text-fg-muted">
      <p>{fill(t.copyright, { year, brand: siteConfig.name })}</p>
    </div>
  );
}
