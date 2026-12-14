import { EmptyResults } from "./EmptyResults";
import { ListingGrid } from "./ListingGrid";
import { LoadMore } from "./LoadMore";
import { PageLinks } from "./PageLinks";
import { JsonLd } from "@/components/shared/json-ld";
import { ProductCard } from "@/components/shared/product-card";
import {
  FIRST_ROW_COUNT,
  LISTING_IMAGE_SIZES,
} from "@/constants/catalog/listing-grid";
import { serializeListingParams } from "@/lib/params/listing/serialize-listing-params";
import { searchUrl } from "@/lib/params/search/search-url";
import { itemListJsonLd } from "@/lib/seo/json-ld/item-list";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import { ListingStoreProvider } from "@/store/provider/ListingStoreProvider";
import type { ListingResultsViewProps } from "@/types/components/shared/listing-results";

// Count, grid, Load more and page links. The store provider gets a new key for every new view, so
// pages added by Load more never mix with a different filter, sort, density or page.
export function ListingResultsView(props: ListingResultsViewProps) {
  const { params, products, pagination, labels, text, locale, basePath } =
    props;
  if (pagination.total === 0) {
    return (
      <EmptyResults
        title={text.emptyTitle}
        text={text.emptyText}
        linkLabel={text.removeAll}
        href={props.q ? searchUrl(locale, props.q) : basePath}
      />
    );
  }
  const view = params.view;
  const links = products.slice(0, 24).map((product) => ({
    name: product.name,
    href: `/${locale}/p/${product.slug}`,
  }));
  return (
    <section className="flex flex-col gap-4">
      <JsonLd data={itemListJsonLd(props.listName, links)} />
      <h2 className="text-sm font-normal text-fg-muted tabular-nums">
        {fill(text.productCount, {
          count: formatNumber(pagination.total, locale),
        })}
      </h2>
      <ListingStoreProvider
        key={`${props.q ?? ""}${serializeListingParams(params, props.defaultSort)}`}
        init={{
          initialCount: products.length,
          lastPage: pagination.lastPage,
          totalPages: pagination.totalPages,
          total: pagination.total,
        }}
      >
        <ListingGrid view={view} locale={locale} labels={labels.card}>
          {products.map((product, index) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                locale={locale}
                labels={labels.card}
                sizes={LISTING_IMAGE_SIZES[view]}
                priority={index < FIRST_ROW_COUNT[view]}
                imageOnly={view === "compact"}
              />
            </li>
          ))}
        </ListingGrid>
        <LoadMore
          q={props.q}
          baseQuery={props.baseQuery}
          defaultSort={props.defaultSort}
          labels={labels}
          locale={locale}
        />
      </ListingStoreProvider>
      <PageLinks
        basePath={basePath}
        query={props.q}
        totalPages={pagination.totalPages}
        label={text.pages}
        pageLabel={text.pageLink}
        locale={locale}
      />
    </section>
  );
}
