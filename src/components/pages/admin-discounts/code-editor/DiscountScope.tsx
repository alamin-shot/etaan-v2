"use client";

import { useWatch } from "react-hook-form";

import { ScopeProducts } from "./ScopeProducts";
import { CategoryTicks, FieldCard } from "@/components/shared/admin/editor";
import { FormAlert, RadioGroupField } from "@/components/shared/form";
import { DISCOUNT_SCOPES } from "@/constants/admin/discounts";
import { useFieldProblem } from "@/hooks/form/use-field-problem";
import type { DiscountScopeProps } from "@/types/components/pages/admin-discount";

// What the code works on: the whole shop, products or categories (plan 27).
export function DiscountScope({ categories, picker, t }: DiscountScopeProps) {
  const kind: unknown = useWatch({ name: "kind" });
  const type: unknown = useWatch({ name: "scope.type" });
  const problem = useFieldProblem("scope.categories");
  const s = t.scope;
  if (kind === "free_delivery")
    return (
      <FieldCard title={t.sections.scope} description={s.freeDelivery}>
        {null}
      </FieldCard>
    );
  return (
    <FieldCard title={t.sections.scope} description={s.hint}>
      <RadioGroupField
        name="scope.type"
        legend={s.legend}
        options={DISCOUNT_SCOPES.map((value) => ({
          value,
          label: s.types[value],
        }))}
      />
      {type === "products" ? <ScopeProducts picker={picker} t={s} /> : null}
      {type === "categories" ? (
        <>
          <p className="text-sm text-fg-muted">{s.categoriesHint}</p>
          <CategoryTicks name="scope.categories" categories={categories} />
          {problem ? <FormAlert tone="error">{problem}</FormAlert> : null}
        </>
      ) : null}
    </FieldCard>
  );
}
