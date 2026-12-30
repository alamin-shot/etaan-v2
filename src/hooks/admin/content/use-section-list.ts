"use client";

import { useState } from "react";
import { useWatch } from "react-hook-form";

import { SECTION_TYPES } from "@/constants/admin/content";
import { useFormList } from "@/hooks/admin/common/use-form-list";
import { emptySection } from "@/lib/admin/content/home-empty";
import type { HomeFormValues } from "@/types/forms/admin-content";

// The home page's sections: order, remove, and add one of the five kinds.
export function useSectionList() {
  const list = useFormList("sections");
  const sections = useWatch<HomeFormValues, "sections">({ name: "sections" });
  const [chosen, setChosen] = useState("");
  const type = SECTION_TYPES.find((id) => id === chosen);
  return {
    list,
    sections,
    chosen,
    setChosen,
    add: () => {
      if (!type) return;
      list.add(emptySection(type, crypto.randomUUID()));
      setChosen("");
    },
  };
}
