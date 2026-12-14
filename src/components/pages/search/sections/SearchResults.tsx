import { connection } from "next/server";

import { ErrorView } from "@/components/shared/error-view";
import {
  ListingResultsView,
  ListingToolbar,
} from "@/components/shared/listing";
import { SEARCH_DEFAULT_SORT } from "@/constants/catalog/listing";
import { PRODUCT_SORTS } from "@/constants/catalog/product-sorts";
import { listingLabels } from "@/lib/catalog/listing-labels";
import { mergePages } from "@/lib/catalog/merge-pages";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { parseListingParams } from "@/lib/params/listing/parse-listing-params";
import { restoredPages } from "@/lib/params/listing/restored-pages";
import { toProductQuery } from "@/lib/params/listing/to-product-query";
import { parseSearchText } from "@/lib/params/search/parse-search-text";
import { fill } from "@/lib/text/fill";
import { searchProducts } from "@/services/search/search-products";
import type { SearchViewProps } from "@/types/components/pages/search";

// The dynamic part: search text, filters, sort and page from the URL; the same toolbar, grid and
// Load more as a category (D-174). Filters come from the results themselves (facets of all matches).
export async function SearchResults({ locale, searchParams }: SearchViewProps) {
  const raw = await searchParams;
  const [t, catalog, common, errors] = await Promise.all([
    getDictionary(locale, "search"),
    getDictionary(locale, "catalog"),
    getDictionary(locale, "common"),
    getDictionary(locale, "errors"),
  ]);
  const q = parseSearchText(raw);
  if (!q) return <p className="py-16 text-center text-lg">{t.start}</p>;
  const params = parseListingParams(raw, SEARCH_DEFAULT_SORT);
  await connection(); // results are always fresh: never part of a prefetch
  const queries = restoredPages(params.page).map((page) =>
    toProductQuery(params, { locale, page }),
  );
  const merged = mergePages(
    await Promise.all(queries.map((query) => searchProducts({ ...query, q }))),
  );
  if (!merged?.facets || !queries[0]) {
    return (
      <ErrorView
        variant="section"
        title={errors.errorTitle}
        description={errors.errorText}
      />
    );
  }
  const { facets, ...results } = merged;
  // No product type among the matches = no matches at all; filters can't be the reason.
  if (facets.productType.length === 0) {
    return (
      <div className="flex flex-col gap-2 py-16 text-center">
        <h2 className="text-lg font-bold">
          {fill(t.nothingTitle, { query: q })}
        </h2>
        <p className="text-sm text-fg-muted">{t.nothingText}</p>
      </div>
    );
  }
  const labels = listingLabels(catalog, common);
  const scope = {
    locale,
    defaultSort: SEARCH_DEFAULT_SORT,
    sorts: PRODUCT_SORTS,
  } as const;
  const title = fill(t.resultsFor, { query: q });
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-3">
        <h2 className="min-w-0 font-bold wrap-anywhere">{title}</h2>
        <ListingToolbar {...scope} facets={facets} labels={labels} />
      </div>
      <ListingResultsView
        {...scope}
        {...results}
        q={q}
        params={params}
        baseQuery={queries[0]}
        basePath={`/${locale}/search`}
        listName={title}
        labels={labels}
        text={catalog}
      />
    </>
  );
}
