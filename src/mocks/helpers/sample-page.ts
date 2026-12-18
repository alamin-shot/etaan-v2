import type { ContentPage } from "@/types/api/content";
import type { MockContentPage } from "@/types/mocks/catalog-content";

const TEXT = {
  intro:
    "This is sample text for development. The real page text will come from the content team.",
  heading: "Sample section",
  items: ["Sample point one", "Sample point two", "Sample point three"],
  question: (n: number) => `Sample question ${n}?`,
  answer: "Sample answer. The real answer will come from the content team.",
};

// Structured blocks only (no HTML, §14.4), each with a stable anchorId (D-142).
export function samplePage(
  page: MockContentPage,
  updatedAt: string,
): ContentPage {
  const t = TEXT;
  return {
    slug: page.slug,
    title: page.title,
    description: t.intro,
    updatedAt,
    blocks: [
      { type: "paragraph", anchorId: "intro", text: t.intro },
      { type: "heading", anchorId: "section-1", level: 2, text: t.heading },
      {
        type: "list",
        anchorId: "section-1-list",
        ordered: false,
        items: t.items,
      },
    ],
    ...(page.faq && {
      faq: [1, 2, 3].map((n) => ({
        anchorId: `faq-${n}`,
        question: t.question(n),
        answer: t.answer,
      })),
    }),
  };
}
