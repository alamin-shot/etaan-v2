import type { Locale } from "@/types/i18n/locale";
import type { LocalizedText } from "@/types/mocks/handler";

// Generated banners in public/mock/banners: desktop 1920×800, mobile 1080×1350.
export function bannerImages(name: string, alt: LocalizedText, locale: Locale) {
  return {
    desktopImage: {
      src: `/mock/banners/${name}-desktop.webp`,
      alt: alt[locale],
      width: 1920,
      height: 800,
    },
    mobileImage: {
      src: `/mock/banners/${name}-mobile.webp`,
      alt: alt[locale],
      width: 1080,
      height: 1350,
    },
  };
}
