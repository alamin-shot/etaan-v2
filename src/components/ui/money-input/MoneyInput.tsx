"use client";

import { Input } from "@/components/ui/input";
import { useMoneyInput } from "@/hooks/common/use-money-input";
import type { MoneyInputProps } from "@/types/components/ui/money-input";

// Price entry (plan 07 §4): whole Taka with a ৳ prefix, poisha in and out (D-029, D-202).
export function MoneyInput({
  value,
  onChange,
  onBlur,
  ...props
}: MoneyInputProps) {
  const money = useMoneyInput(value, onChange);
  return (
    <Input
      {...props}
      prefix="৳"
      inputMode="numeric"
      autoComplete="off"
      value={money.text}
      onChange={money.onChange}
      onBlur={() => {
        money.onBlur();
        onBlur?.();
      }}
    />
  );
}
