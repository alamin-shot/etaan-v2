import { PREVIEW_MORE_BN } from "@/constants/dev-ui/preview-more-bn";
import { PREVIEW_MORE_EN } from "@/constants/dev-ui/preview-more-en";
import type { PreviewMoreCopy } from "@/types/components/pages/dev-ui";
import type { Locale } from "@/types/i18n/locale";

export const PREVIEW_MORE: Record<Locale, PreviewMoreCopy> = {
  en: PREVIEW_MORE_EN,
  bn: PREVIEW_MORE_BN,
};
