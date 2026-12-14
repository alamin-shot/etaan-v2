import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES } from "@/constants/locales";
import { siteConfig } from "@/config/site/site";
import type { BuildMetadataInput } from "@/types/seo/metadata";

const OG_LOCALES = { en: "en_BD", bn: "bn_BD" } as const;

// One metadata shape for every page (Part 5 §1): canonical = clean URL in this language,
// hreflang en/bn/x-default, Open Graph and Twitter; noindex pages keep `follow` (D-042).
export function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
  noindex,
}: BuildMetadataInput): Metadata {
  const url = `/${locale}${path}`;
  const languages = Object.fromEntries([
    ...LOCALES.map((l) => [l, `/${l}${path}`]),
    ["x-default", `/${DEFAULT_LOCALE}${path}`],
  ]);
  const images = image && {
    images: [
      {
        url: image.src,
        alt: image.alt,
        width: image.width,
        height: image.height,
      },
    ],
  };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: OG_LOCALES[locale],
      url,
      description,
      ...(title ? { title } : {}),
      ...images,
    },
    twitter: {
      card: "summary_large_image",
      description,
      ...(title ? { title } : {}),
      ...images,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
