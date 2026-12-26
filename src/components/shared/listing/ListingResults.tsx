import { ListingResultsView } from "./ListingResultsView";
import { ErrorView } from "@/components/shared/error-view";
import { listingLabels } from "@/lib/catalog/listing-labels";
import { mergePages } from "@/lib/catalog/merge-pages";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { parseListingParams } from "@/lib/params/listing/parse-listing-params";
import { restoredPages } from "@/lib/params/listing/restored-pages";
import { toProductQuery } from "@/lib/params/listing/to-product-query";
import { listProductsCached } from "@/services/catalog/list-products-cached";
import type { ListingResultsProps } from "@/types/components/shared/listing-results";

// The dynamic hole (D-067): reads the URL on the server, so a shared filter link is right on first
// paint. `?page=n` renders pages 1..n (capped, D-217), fetched in parallel.
export async function ListingResults({
  searchParams,
  facets,
  ...props
}: ListingResultsProps) {
  const { category, collection, defaultSort } = props;
  const params = parseListingParams(await searchParams, defaultSort);
  const queries = restoredPages(params.page).map((page) =>
    toProductQuery(params, {
      page,
      facets,
      ...(category ? { category } : {}),
      ...(collection ? { collection } : {}),
    }),
  );
  const [t, common, ...results] = await Promise.all([
    getDictionary("catalog"),
    getDictionary("common"),
    ...queries.map((query) => listProductsCached(query)),
  ]);
  const merged = mergePages(results);
  if (!merged || !queries[0]) {
    const errors = await getDictionary("errors");
    return (
      <ErrorView
        variant="section"
        title={errors.errorTitle}
        description={errors.errorText}
      />
    );
  }
  return (
    <ListingResultsView
      {...props}
      params={params}
      products={merged.products}
      baseQuery={queries[0]}
      pagination={merged.pagination}
      labels={listingLabels(t, common)}
      text={t}
    />
  );
}
