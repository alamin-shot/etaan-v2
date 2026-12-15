import { Suspense } from "react";

import { SearchResults } from "./sections/SearchResults";
import { SearchPageForm } from "@/components/features/search";
import { SimplePage } from "@/components/shared/simple-page";
import { ProductGridSkeleton } from "@/components/shared/skeleton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/pages/search";

// /search (D-174): a static shell with the field; the results stream in from the URL (D-067).
export async function SearchView({ searchParams }: SearchViewProps) {
  const t = await getDictionary("search");
  const { title, field, submit, tooShort } = t;
  return (
    <SimplePage title={title}>
      <Suspense fallback={<div className="h-11" aria-hidden="true" />}>
        <SearchPageForm labels={{ title, field, submit, tooShort }} />
      </Suspense>
      <Suspense fallback={<ProductGridSkeleton count={8} />}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </SimplePage>
  );
}
