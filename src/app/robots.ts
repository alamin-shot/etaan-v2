import type { MetadataRoute } from "next";
import { publicEnv } from "@/config/env-public";
import { DISALLOWED_PATHS } from "@/config/seo/robots-rules";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: [...DISALLOWED_PATHS] },
    sitemap: `${publicEnv.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  };
}
