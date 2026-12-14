import { RailTabs } from "./RailTabs";
import { ProductRail } from "@/components/shared/product-rail";
import { railQuery } from "@/lib/catalog/rail-query";
import { listProductsCached } from "@/services/catalog/list-products-cached";
import type { TabbedRailProps } from "@/types/components/shared/content-sections";

// "New in" with Men / Women / Juniors tabs: all tabs load in parallel on the server.
export async function TabbedRail({ section, ...context }: TabbedRailProps) {
  const results = await Promise.all(
    section.tabs.map((tab) =>
      listProductsCached(railQuery(tab.query, context.locale)),
    ),
  );
  const items = section.tabs.map((tab, index) => {
    const result = results[index];
    return {
      id: `${index}`,
      label: tab.label,
      content: (
        <ProductRail
          title={tab.label}
          headingLevel={3}
          products={result?.ok ? result.data : []}
          locale={context.locale}
          labels={context.cardLabels}
          carouselLabels={context.carouselLabels}
        />
      ),
    };
  });
  return (
    <section className="flex flex-col gap-4 px-gutter">
      <h2 className="text-lg font-bold caps">{section.title}</h2>
      <RailTabs label={section.title} items={items} />
    </section>
  );
}
