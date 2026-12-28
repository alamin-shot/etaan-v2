"use client";

import { useWatch } from "react-hook-form";

import { RadioGroupField, SelectField } from "@/components/shared/form";
import {
  ADJUST_DIRECTIONS,
  ADJUST_REASONS,
} from "@/constants/admin/purchasing";
import type { AdjustFieldsProps } from "@/types/components/pages/admin-stock-tools";

// Why; and for "Other" also which way.
export function AdjustFields({ t }: AdjustFieldsProps) {
  const reason: unknown = useWatch({ name: "reason" });
  const { adjust: a, history } = t;
  return (
    <>
      <SelectField
        name="reason"
        label={a.reason}
        placeholder={a.reasonPlaceholder}
        options={ADJUST_REASONS.map((value) => ({
          value,
          label: history.reasons[value],
        }))}
      />
      {reason === "other" ? (
        <RadioGroupField
          name="direction"
          legend={a.direction}
          options={ADJUST_DIRECTIONS.map((value) => ({
            value,
            label: a.directions[value],
          }))}
        />
      ) : null}
    </>
  );
}
