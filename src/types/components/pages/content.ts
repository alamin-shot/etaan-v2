import type { ContentBlock, ContentFaq } from "@/types/api/content";
import type { Locale } from "@/types/i18n/locale";

export type ContentViewProps = { slug: string; locale: Locale };

export type ContentBlocksProps = { blocks: readonly ContentBlock[] };

export type FaqSectionProps = {
  faq: readonly ContentFaq[];
  jumpLabel: string;
};

export type SizeGuideViewProps = { locale: Locale };
