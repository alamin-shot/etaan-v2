import { siteConfig } from "@/config/site/site";
import type { LlmsLink } from "@/types/seo/llms";

// llms.txt (D-045): a short, plain map of the site for AI tools. It never replaces normal SEO.
export function buildLlmsTxt(
  siteUrl: string,
  description: string,
  links: readonly LlmsLink[],
) {
  const home = {
    title: "Home",
    url: `${siteUrl}/`,
    description: "shop home page",
  };
  return [
    `# ${siteConfig.name}`,
    "",
    `> ${description}`,
    "",
    "## Pages",
    "",
    ...[home, ...links].map(
      (link) =>
        `- [${link.title}](${link.url})${link.description ? `: ${link.description}` : ""}`,
    ),
    "",
  ].join("\n");
}
