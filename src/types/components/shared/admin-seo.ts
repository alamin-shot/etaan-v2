import type { PageSeoText } from "@/types/api/admin/page-seo";
import type { SeoFieldsText } from "@/types/forms/admin-page-seo";

// How a page may look in Google: site, address, title and description (L4, D-278).
export type GooglePreviewProps = {
  siteName: string;
  url: string;
  title: string;
  description: string;
  t: SeoFieldsText;
};

// Search title + description fields of a form ("seoTitle", "seoDescription") with counters and
// the Google preview. Empty fields fall back to `defaults`, or to the form's own fields
// `fallbackFields` (a category's name and description).
export type SeoFieldsProps = {
  siteName: string;
  /** false for the home page: the shop adds " | {brand}" to every other title. */
  withBrand?: boolean;
  url: string;
  defaults?: PageSeoText;
  fallbackFields?: { title: string; description: string };
  labels: PageSeoText;
  hints: PageSeoText;
  t: SeoFieldsText;
};
