import type { AdminPageSeo, PageSeoDefaults } from "@/types/api/admin/page-seo";
import type { AdminMessages } from "@/types/forms/admin";
import type { SeoText } from "@/types/forms/admin-page-seo";

export type SeoPagesTableProps = { items: AdminPageSeo[]; t: SeoText };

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
