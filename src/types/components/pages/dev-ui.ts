import type { ReactNode } from "react";

import type { PREVIEW_COPY_EN } from "@/constants/dev-ui/preview-copy-en";
import type { PREVIEW_MORE_EN } from "@/constants/dev-ui/preview-more-en";
import type { DrawerSide } from "@/types/components/ui/overlay";
import type { Locale } from "@/types/i18n/locale";

type EnCopy = typeof PREVIEW_COPY_EN;
type EnMore = typeof PREVIEW_MORE_EN;

export type PreviewCopy = {
  readonly [K in keyof EnCopy]: EnCopy[K] extends readonly string[]
    ? readonly string[]
    : string;
};

export type PreviewSectionProps = {
  id: string;
  title: string;
  copy: PreviewCopy;
  children: ReactNode;
};

export type PreviewRowProps = {
  label: string;
  children: ReactNode;
};

export type PreviewSectionContentProps = {
  copy: PreviewCopy;
};

export type PreviewShellProps = {
  locale: Locale;
  copy: PreviewCopy;
  children: ReactNode;
};

export type PreviewDemoProps = {
  copy: PreviewCopy;
  locale: Locale;
};

export type DrawerDemoProps = {
  side: DrawerSide;
  /** Long content, to try scrolling inside the sheet vs. swipe-to-close (D-207). */
  long?: boolean;
  copy: PreviewCopy;
};

export type PreviewSectionEntry = {
  id: string;
  title: string;
  content: ReactNode;
};

export type PreviewMoreCopy = {
  readonly [K in keyof EnMore]: EnMore[K] extends readonly string[]
    ? readonly string[]
    : string;
};

export type PreviewMoreProps = {
  more: PreviewMoreCopy;
  locale: Locale;
};
