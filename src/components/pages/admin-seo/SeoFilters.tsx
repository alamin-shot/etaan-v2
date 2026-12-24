import { FilterBar } from "@/components/shared/admin/list";
import { SEO_ROW_KINDS, SEO_TEXT_FILTERS } from "@/constants/seo/page-seo";
import type { SeoFiltersProps } from "@/types/components/pages/admin-seo";

// Search, kind of page, and own or automatic text; FilterBar keeps them in the URL.
export function SeoFilters({ t }: SeoFiltersProps) {
  const label = t.seo.filters;
  return (
    <FilterBar
      filters={[
        { kind: "search", name: "q", label: label.q },
        {
          kind: "select",
          name: "kind",
          label: label.kind,
          options: SEO_ROW_KINDS.map((value) => ({
            value,
            label: t.seo.kinds[value],
          })),
        },
        {
          kind: "select",
          name: "text",
          label: label.text,
          options: SEO_TEXT_FILTERS.map((value) => ({
            value,
            label: t.seo.texts[value],
          })),
        },
      ]}
      t={t.list}
    />
  );
}
