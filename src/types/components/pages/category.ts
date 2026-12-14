import type { ReactNode } from "react";

import type { CategoryPage } from "@/types/api/catalog";
import type { Locale } from "@/types/i18n/locale";
import type { RawSearchParams } from "@/types/params/listing";

export type CategoryViewProps = {
  /** "men/shirts" */
  path: string;
  locale: Locale;
  searchParams: Promise<RawSearchParams>;
};

export type CategoryPageViewProps = Omit<CategoryViewProps, "path"> & {
  category: CategoryPage;
};

export type CategoryHeaderProps = {
  category: CategoryPage;
  locale: Locale;
  /** The URL-dependent toolbar (density, filter), streamed in its own Suspense hole. */
  toolbar: ReactNode;
};

export type SubCategoryTabsProps = { category: CategoryPage; locale: Locale };

export type LandingViewProps = { category: CategoryPage; locale: Locale };
