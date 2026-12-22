"use client";

import { useFormContext, useWatch } from "react-hook-form";

import type { SeoFieldsInput, SeoFieldsState } from "@/types/hooks/admin-seo";

const text = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

// What the search fields show live (L4, D-278): the title's length and the Google preview,
// where an empty field falls back like the shop does (D-268, D-278).
export function useSeoFields({
  siteName,
  withBrand = true,
  defaults,
  fallbackFields,
}: SeoFieldsInput): SeoFieldsState {
  const { control } = useFormContext();
  const [title, description, ownTitle, ownDescription] = useWatch({
    control,
    name: [
      "seoTitle",
      "seoDescription",
      fallbackFields?.title ?? "seoTitle",
      fallbackFields?.description ?? "seoDescription",
    ],
  });
  const shownTitle = text(title) || defaults?.title || text(ownTitle);
  return {
    titleCount: text(title).length,
    preview: {
      title:
        shownTitle && withBrand
          ? `${shownTitle} | ${siteName}`
          : shownTitle || siteName,
      description:
        text(description) || defaults?.description || text(ownDescription),
    },
  };
}
