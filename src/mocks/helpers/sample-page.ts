import type { ContentPage } from "@/types/api/content";
import type { Locale } from "@/types/i18n/locale";
import type { MockContentPage } from "@/types/mocks/catalog";

const TEXT = {
  en: {
    intro:
      "This is sample text for development. The real page text will come from the content team.",
    heading: "Sample section",
    items: ["Sample point one", "Sample point two", "Sample point three"],
    question: (n: number) => `Sample question ${n}?`,
    answer: "Sample answer. The real answer will come from the content team.",
  },
  bn: {
    intro: "এটি ডেভেলপমেন্টের জন্য নমুনা লেখা। আসল লেখা কনটেন্ট টিম দেবে।",
    heading: "নমুনা অংশ",
    items: ["নমুনা পয়েন্ট এক", "নমুনা পয়েন্ট দুই", "নমুনা পয়েন্ট তিন"],
    question: (n: number) => `নমুনা প্রশ্ন ${n}?`,
    answer: "নমুনা উত্তর। আসল উত্তর কনটেন্ট টিম দেবে।",
  },
};

// Structured blocks only (no HTML, §14.4), each with a stable anchorId (D-142).
export function samplePage(
  page: MockContentPage,
  locale: Locale,
  updatedAt: string,
): ContentPage {
  const t = TEXT[locale];
  return {
    slug: page.slug,
    title: page.title[locale],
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
