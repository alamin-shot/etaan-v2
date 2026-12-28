import type { LlmsLink, LlmsSite } from "@/types/seo/llms";

// llms.txt (D-045): a short, plain map of the site for AI tools. It never replaces normal SEO.
export function buildLlmsTxt(
  { name, url }: LlmsSite,
  description: string,
  links: readonly LlmsLink[],
) {
  const home = {
    title: "Home",
    url: `${url}/`,
    description: "shop home page",
  };
  return [
    `# ${name}`,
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
