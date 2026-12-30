import { CouponBanner } from "./sections/coupon-banner";
import { FlashSaleStrip } from "./sections/flash-sale";
import { ContentSections } from "@/components/shared/content-sections";
import { ErrorView } from "@/components/shared/error-view";
import { JsonLd } from "@/components/shared/json-ld";
import { HERO_VIDEO } from "@/constants/content/hero-video";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { websiteJsonLd } from "@/lib/seo/json-ld/website";
import { getBrand } from "@/services/content/get-brand";
import { getHomeCached } from "@/services/content/get-home-cached";

// Home page body: the content-managed sections (D-139) plus WebSite JSON-LD (D-040). If the content
// cannot load, the page still has its h1 and a friendly message (the header and footer stay).
export async function HomeContentView() {
  const [home, { name }] = await Promise.all([getHomeCached(), getBrand()]);
  if (!home.ok) {
    const t = await getDictionary("errors");
    return (
      <>
        <h1 className="sr-only">{name}</h1>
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
      <JsonLd data={websiteJsonLd(name)} />
      {startsWithHero ? null : <h1 className="sr-only">{name}</h1>}
      <ContentSections
        sections={home.data.sections}
        heroHeading="h1"
        fixedVideo={isModuleOn("bannerVideo") ? undefined : HERO_VIDEO}
        afterFirst={
          <>
            <FlashSaleStrip />
            <CouponBanner />
          </>
        }
      />
    </>
  );
}
