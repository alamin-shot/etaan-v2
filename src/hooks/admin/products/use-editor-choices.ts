"use client";

import { useEffect, useRef } from "react";
import { useWatch } from "react-hook-form";
import type { UseFormReturn } from "react-hook-form";

import type { ProductOptions } from "@/types/api/admin/products";
import type { ProductFormValues } from "@/types/forms/admin-product";
import type { EditorChoices } from "@/types/hooks/admin-product-editor";

// What the chosen category allows (D-262): its size set (Baby: baby sizes), and the age group
// only for Juniors. Moving to another size set ticks all of its sizes.
export function useEditorChoices(
  form: UseFormReturn<ProductFormValues>,
  options: ProductOptions,
): EditorChoices {
  const [categoryId, ageGroup, slug, colours, chosenSizes, stock] = useWatch({
    control: form.control,
    name: ["categoryId", "ageGroup", "slug", "colours", "sizes", "stock"],
  });
  const { isDirty } = form.formState;
  const isJuniors = categoryId.startsWith("juniors/");
  const sizeSet =
    options.ageGroups.find((g) => g.value === ageGroup)?.sizeSet ??
    options.editorCategories.find((c) => c.value === categoryId)?.sizeSet ??
    null;
  const sizes = sizeSet ? (options.sizeSets[sizeSet] ?? []) : [];
  const shownSet = useRef(sizeSet);
  useEffect(() => {
    if (!isJuniors && ageGroup !== null) form.setValue("ageGroup", null);
    if (shownSet.current === sizeSet) return;
    shownSet.current = sizeSet;
    if (!isDirty) return; // "Discard" brought the saved sizes back
    form.setValue("sizes", sizeSet ? (options.sizeSets[sizeSet] ?? []) : [], {
      shouldDirty: true,
    });
  }, [form, isJuniors, ageGroup, sizeSet, isDirty, options.sizeSets]);
  return {
    sizes,
    slug,
    isJuniors,
    colours: options.colours,
    chosenColours: colours.flatMap((code) =>
      options.colours.filter((colour) => colour.value === code),
    ),
    chosenSizes,
    stockIndex: (colour, size) =>
      stock.findIndex((line) => line.colour === colour && line.size === size),
  };
}
