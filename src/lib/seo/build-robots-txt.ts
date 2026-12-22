import { DISALLOWED_PATHS } from "@/config/seo/robots-rules";

// robots.txt (Part 5 §1): everything is open except the private areas and filter addresses.
export const buildRobotsTxt = (siteUrl: string) =>
  [
    "User-Agent: *",
    "Allow: /",
    ...DISALLOWED_PATHS.map((path) => `Disallow: ${path}`),
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    "",
  ].join("\n");
