import type { ContentBlock, ContentFaq } from "@/types/api/content";

export type ContentViewProps = { slug: string };

export type ContentBlocksProps = { blocks: readonly ContentBlock[] };

export type FaqSectionProps = {
  faq: readonly ContentFaq[];
  jumpLabel: string;
};
