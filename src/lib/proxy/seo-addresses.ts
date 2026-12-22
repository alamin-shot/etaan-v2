import type { ProxyAddress } from "@/types/proxy/address";

// The files search engines and AI tools ask for (D-044, D-045, D-142, D-299).
export const SEO_ADDRESSES: readonly ProxyAddress[] = [
  {
    pattern: "/robots.txt",
    answer: async () =>
      (await import("@/lib/api-handlers/seo/robots-txt")).robotsTxt(),
  },
  {
    pattern: "/sitemap.xml",
    answer: async () =>
      (await import("@/lib/api-handlers/seo/sitemaps")).sitemapIndex(),
  },
  {
    pattern: "/sitemaps/sitemap/:file",
    answer: async (_request, { file = "" }) =>
      (await import("@/lib/api-handlers/seo/sitemaps")).oneSitemap(file),
  },
  {
    pattern: "/llms.txt",
    answer: async () =>
      (await import("@/lib/api-handlers/seo/llms-txt")).llmsTxt(),
  },
];
