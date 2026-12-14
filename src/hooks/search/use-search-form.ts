"use client";

import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { useForm } from "react-hook-form";

import { lazyResolver } from "@/lib/form/lazy-resolver";
import { searchUrl } from "@/lib/params/search/search-url";
import type {
  SearchFormOptions,
  SearchFormState,
  SearchValues,
} from "@/types/forms/search";

// The search text → /search?q=… as a real navigation (push, §13.4).
export function useSearchForm({
  locale,
  tooShort,
  initial = "",
  onSubmitted,
}: SearchFormOptions): SearchFormState {
  const router = useRouter();
  const resolver = useMemo(
    () =>
      lazyResolver<SearchValues>(async () => {
        const [{ zodResolver }, { createSearchSchema }] = await Promise.all([
          import("@hookform/resolvers/zod"),
          import("@/validations/search-form-schema"),
        ]);
        return zodResolver(createSearchSchema({ tooShort }));
      }),
    [tooShort],
  );
  const form = useForm<SearchValues>({
    resolver,
    values: { q: initial },
  });
  return {
    form,
    onSubmit: ({ q }) => {
      router.push(searchUrl(locale, q));
      onSubmitted?.();
    },
  };
}
