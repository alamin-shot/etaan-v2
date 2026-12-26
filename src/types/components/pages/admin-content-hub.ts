import type { ReactNode } from "react";

import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { ContentText } from "@/types/forms/admin-content";

export type HubItem = {
  href: `/admin/content/${string}`;
  label: string;
  text?: string;
  /** ⋯: copy, hide, delete. */
  menu?: ReactNode;
};

export type HubPanelProps = {
  id: string;
  title: string;
  /** "Add". */
  action?: ReactNode;
  items: HubItem[];
};

export type NewPageProps = { t: ContentText; ui: AdminUiText };
export type NewGuideProps = NewPageProps & {
  guides: FilterOption[];
  /** Empty while the shop's own lists are off. */
  sizeSets: FilterOption[];
};
