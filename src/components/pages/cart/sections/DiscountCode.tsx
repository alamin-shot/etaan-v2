"use client";

import { Form, FormAlert, TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useDiscountCode } from "@/hooks/cart/use-discount-code";
import type { DiscountCodeProps } from "@/types/components/pages/cart";

// One small code field above Checkout; once a code counts, only "Remove code" (D-310 Q5).
export function DiscountCode({ applied, labels }: DiscountCodeProps) {
  const { form, removal, onSubmit, onRemove } = useDiscountCode(labels);
  if (applied) {
    const problem = removal.formState.errors.root?.message;
    return (
      <Form form={removal} onSubmit={onRemove} className="flex flex-col gap-2">
        {problem ? <FormAlert tone="error">{problem}</FormAlert> : null}
        <Button
          type="submit"
          variant="link"
          size="sm"
          className="w-fit"
          loading={removal.formState.isSubmitting}
        >
          {labels.codeRemove}
        </Button>
      </Form>
    );
  }
  return (
    <Form
      form={form}
      onSubmit={onSubmit}
      className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3"
    >
      <TextField
        name="code"
        label={labels.codeLabel}
        placeholder={labels.codeLabel}
        hideLabel
        autoComplete="off"
        maxLength={40}
      />
      <Button
        type="submit"
        variant="secondary"
        loading={form.formState.isSubmitting}
      >
        {labels.codeApply}
      </Button>
    </Form>
  );
}
