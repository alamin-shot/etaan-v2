import Link from "next/link";

import { SuggestedCategories } from "./SuggestedCategories";
import { SuggestedProducts } from "./SuggestedProducts";
import { searchUrl } from "@/lib/params/search/search-url";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { SearchSuggestionsProps } from "@/types/components/features/search";

// What is shown under the field. One status line says what happened (also to screen readers); the
// old suggestions stay while newer ones load, so nothing flickers.
export function SearchSuggestions({
  suggestions,
  locale,
  labels,
  price,
}: SearchSuggestionsProps) {
  const { status, query, result } = suggestions;
  const { products, categories } = result;
  const count = products.length + categories.length;
  const message =
    status === "failed"
      ? labels.failed
      : !query
        ? labels.prompt
        : count > 0
          ? fill(labels.suggestionCount, { count: formatNumber(count, locale) })
          : fill(labels.noSuggestions, { query });
  return (
    <div aria-busy={status === "loading"} className="flex flex-col gap-6">
      <p role="status" className="text-sm text-fg-muted">
        {message}
      </p>
      {count > 0 ? (
        <>
          <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
            <SuggestedCategories
              title={labels.categories}
              locale={locale}
              items={categories}
            />
            <SuggestedProducts
              title={labels.products}
              locale={locale}
              items={products}
              price={price}
            />
          </div>
          <Link
            href={searchUrl(locale, query)}
            className="flex min-h-11 items-center self-center text-sm font-bold underline underline-offset-4"
          >
            {labels.allResults}
          </Link>
        </>
      ) : null}
    </div>
  );
}
