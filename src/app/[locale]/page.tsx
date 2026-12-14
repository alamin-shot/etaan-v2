import type { Metadata } from "next";
import { HomeContentView } from "@/components/pages/home";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { buildMetadata } from "@/lib/seo/build-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary(locale, "seo");
  return buildMetadata({
    locale,
    path: "",
    title: t.homeTitle,
    description: t.siteDescription,
  });
}

// Static home page (prerendered per language; content cached for hours, tag "home").
export default async function HomePage() {
  const locale = await getLocale();
  return <HomeContentView locale={locale} />;
}
