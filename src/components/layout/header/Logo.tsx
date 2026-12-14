import Link from "next/link";

import { siteConfig } from "@/config/site/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { fill } from "@/lib/text/fill";

// Text logo until the real brand mark is provided (D-030).
export async function Logo() {
  const locale = await getLocale();
  const t = await getDictionary(locale, "common");
  return (
    <Link
      href={`/${locale}`}
      prefetch={false}
      aria-label={fill(t.brandHome, { brand: siteConfig.name })}
      className="text-lg font-bold tracking-tight md:text-2xl"
    >
      {siteConfig.name}
    </Link>
  );
}
