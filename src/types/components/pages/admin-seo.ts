import type { SeoListRow } from "@/types/admin/seo-list";
import type { AdminPageSeo, PageSeoDefaults } from "@/types/api/admin/page-seo";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";
import type { AdminMessages } from "@/types/forms/admin";
import type { SeoText } from "@/types/forms/admin-page-seo";

export type SeoViewProps = StaffAuthViewProps;

export type SeoFiltersProps = { t: AdminMessages };

export type SeoPagesTableProps = { rows: SeoListRow[]; t: SeoText };

export type PageSeoEditorViewProps = {
  params: Promise<{ page: string }>;
};

export type PageSeoFormProps = {
  page: AdminPageSeo;
  defaults: PageSeoDefaults;
  siteName: string;
  url: string;
  canSave: boolean;
  t: AdminMessages;
};
