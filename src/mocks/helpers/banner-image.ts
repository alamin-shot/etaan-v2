// Generated banners in public/mock/banners: desktop 1920×800, mobile 1080×1350.
export function bannerImages(name: string, alt: string) {
  return {
    desktopImage: {
      src: `/mock/banners/${name}-desktop.webp`,
      alt,
      width: 1920,
      height: 800,
    },
    mobileImage: {
      src: `/mock/banners/${name}-mobile.webp`,
      alt,
      width: 1080,
      height: 1350,
    },
  };
}
