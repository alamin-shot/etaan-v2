import { PREVIEW_COPY_BN } from "@/constants/dev-ui/preview-copy-bn";
import { PREVIEW_COPY_EN } from "@/constants/dev-ui/preview-copy-en";
import type { PreviewCopy } from "@/types/components/pages/dev-ui";
import type { Locale } from "@/types/i18n/locale";

// Sample text for the dev-only preview page (D-193). Not shop copy; replaced by dictionaries in M2.
export const PREVIEW_COPY: Record<Locale, PreviewCopy> = {
  en: PREVIEW_COPY_EN,
  bn: PREVIEW_COPY_BN,
};
