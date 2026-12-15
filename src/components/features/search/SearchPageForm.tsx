"use client";

import { useSearchParams } from "next/navigation";

import { SearchField } from "./SearchField";
import { useSearchForm } from "@/hooks/search/use-search-form";
import type { SearchPageFormProps } from "@/types/forms/search";

// The field on the search page, filled with the current text (reads the URL: needs Suspense).
export function SearchPageForm({ labels }: SearchPageFormProps) {
  const initial = useSearchParams().get("q") ?? "";
  const { form, onSubmit } = useSearchForm({
    tooShort: labels.tooShort,
    initial,
  });
  return (
    <SearchField
      form={form}
      onSubmit={onSubmit}
      labels={labels}
      className="max-w-xl"
    />
  );
}
