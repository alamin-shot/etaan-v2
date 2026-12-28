import { HeroBanner } from "@/components/shared/content-sections/hero-banner";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { getPromoBannersCached } from "@/services/content/get-promo-banners-cached";

// The newest running code with a picture, under the flash sale (plan 27). None = nothing rendered.
export async function CouponBanner() {
  if (!isModuleOn("promoTools")) return null;
  const result = await getPromoBannersCached();
  const banner = result.ok ? result.data[0] : undefined;
  if (!banner) return null;
  return (
    <HeroBanner section={{ type: "promoBanner", ...banner }} priority={false} />
  );
}
