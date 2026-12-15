import type { Metadata } from "next";
import { siteConfig } from "@/config/site/site";
import type { BuildMetadataInput } from "@/types/seo/metadata";

// One metadata shape for every page (Part 5 §1): canonical = clean URL (no hreflang, English
// only: D-238), Open Graph and Twitter; noindex pages keep `follow` (D-042).
export function buildMetadata({
  path,
  title,
  description,
  image,
  noindex,
}: BuildMetadataInput): Metadata {
  const url = path || "/";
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
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_BD",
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
