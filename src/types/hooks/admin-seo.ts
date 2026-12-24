import type { UseFormReturn } from "react-hook-form";

import type { AdminPageSeo, PageSeoText } from "@/types/api/admin/page-seo";
import type { SeoFieldsProps } from "@/types/components/shared/admin-seo";
import type {
  PageSeoEditorText,
  PageSeoFormValues,
} from "@/types/forms/admin-page-seo";

export type SeoFieldsInput = Pick<
  SeoFieldsProps,
  "siteName" | "withBrand" | "defaults" | "fallbackFields"
>;

// Live counter and the preview's text (title with the site name, as the shop shows it).
export type SeoFieldsState = { titleCount: number; preview: PageSeoText };

export type PageSeoEditorInput = { page: AdminPageSeo; t: PageSeoEditorText };

export type PageSeoEditorState = {
  form: UseFormReturn<PageSeoFormValues>;
  onSubmit: (values: PageSeoFormValues) => Promise<void>;
  notice: string | null;
  stale: boolean;
  dirty: boolean;
  saving: boolean;
  discard: () => void;
  reload: () => void;
};
