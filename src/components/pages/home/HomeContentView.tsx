import { FlashSaleStrip } from "./sections/flash-sale";
import { ContentSections } from "@/components/shared/content-sections";
import { ErrorView } from "@/components/shared/error-view";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig } from "@/config/site/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { websiteJsonLd } from "@/lib/seo/json-ld/website";
import { getHomeCached } from "@/services/content/get-home-cached";
import type { HomeContentViewProps } from "@/types/components/pages/home";

// Home page body: the content-managed sections (D-139) plus WebSite JSON-LD (D-040). If the content
// cannot load, the page still has its h1 and a friendly message (the header and footer stay).
export async function HomeContentView({ locale }: HomeContentViewProps) {
  const home = await getHomeCached(locale);
  if (!home.ok) {
    const t = await getDictionary(locale, "errors");
    return (
      <>
        <h1 className="sr-only">{siteConfig.name}</h1>
        <ErrorView
          variant="section"
          title={t.errorTitle}
          description={t.errorText}
        />
      </>
    );
  }
  const startsWithHero = home.data.sections[0]?.type === "heroBanner";
  return (
    <>
      <JsonLd data={websiteJsonLd(locale)} />
      {startsWithHero ? null : <h1 className="sr-only">{siteConfig.name}</h1>}
      <ContentSections
        sections={home.data.sections}
        locale={locale}
        heroHeading="h1"
        afterFirst={<FlashSaleStrip locale={locale} />}
      />
    </>
  );
}
