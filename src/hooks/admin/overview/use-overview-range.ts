"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadOverviewRangeSchema } from "@/lib/admin/schema-loaders";
import type { OverviewQuery } from "@/types/api/admin/overview";
import type { OverviewRange } from "@/types/admin/overview";
import type { AdminOverviewText } from "@/types/components/shared/admin";
import type { OverviewRangeValues } from "@/types/forms/admin";
import type { OverviewRangeState } from "@/types/hooks/admin";

// The overview date range lives in the URL (plan 16 §2): presets replace it at once (no history
// spam, §13.4); "Custom" opens From/To and applies them together, checked with the form schema.
export function useOverviewRange(
  value: OverviewQuery,
  t: AdminOverviewText,
): OverviewRangeState {
  const router = useRouter();
  const [custom, setCustom] = useState(value.range === "custom");
  const resolver = useLazyZodResolver(loadOverviewRangeSchema, t);
  const form = useForm<OverviewRangeValues>({
    resolver,
    defaultValues: { from: value.from ?? "", to: value.to ?? "" },
  });
  const go = (params: Record<string, string>) =>
    router.replace(`/admin?${new URLSearchParams(params).toString()}`, {
      scroll: false,
    });
  return {
    form,
    custom,
    active: custom ? "custom" : value.range,
    choose: (range: OverviewRange) => {
      if (range === "custom") return setCustom(true);
      setCustom(false);
      go({ range });
    },
    apply: (range: OverviewRangeValues) => go({ range: "custom", ...range }),
  };
}
