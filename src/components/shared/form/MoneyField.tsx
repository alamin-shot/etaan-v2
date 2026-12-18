"use client";

import { MoneyInput } from "@/components/ui/money-input";
import { useFormMoneyField } from "@/hooks/form/use-form-money-field";
import type { MoneyFieldProps } from "@/types/components/shared/form";

// Whole-Taka price field wired to the surrounding <Form>; the form value is poisha (D-029).
export function MoneyField({ name, ...props }: MoneyFieldProps) {
  const { error, ...money } = useFormMoneyField(name);
  return <MoneyInput {...props} {...money} error={error} />;
}
