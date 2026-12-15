import { ProductRail } from "@/components/shared/product-rail";
import { railQuery } from "@/lib/catalog/rail-query";
import { listProductsCached } from "@/services/catalog/list-products-cached";
import type { ProductRailSectionProps } from "@/types/components/shared/content-sections";

// A content-managed rail ("Best sellers"); hidden when its products fail to load.
export async function ProductRailSection({
  section,
  cardLabels,
  carouselLabels,
  viewAllLabel,
}: ProductRailSectionProps) {
  const result = await listProductsCached(railQuery(section.query));
  if (!result.ok) return null;
  return (
    <div className="px-gutter">
      <ProductRail
        title={section.title}
        products={result.data}
        labels={cardLabels}
        carouselLabels={carouselLabels}
        viewAll={{ href: section.viewAllHref, label: viewAllLabel }}
      />
    </div>
  );
}
