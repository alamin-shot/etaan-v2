import { siteConfig } from "@/config/site/site";
import { LOCALES } from "@/constants/locales";
import type { LlmsLink } from "@/types/seo/llms";

const LANGUAGE_NAMES = { en: "English", bn: "Bangla" } as const;

// llms.txt (D-045): a short, plain map of the site for AI tools. It never replaces normal SEO.
export function buildLlmsTxt(
  siteUrl: string,
  description: string,
  links: readonly LlmsLink[],
) {
  const homes = LOCALES.map((locale) => ({
    title: `Home (${LANGUAGE_NAMES[locale]})`,
    url: `${siteUrl}/${locale}`,
    description: "shop home page",
  }));
  return [
    `# ${siteConfig.name}`,
    "",
    `> ${description}`,
    "",
    "## Pages",
    "",
    ...[...homes, ...links].map(
      (link) =>
        `- [${link.title}](${link.url})${link.description ? `: ${link.description}` : ""}`,
    ),
    "",
  ].join("\n");
}
