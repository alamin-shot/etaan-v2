"use client";

import { FormProvider } from "react-hook-form";

import type { FieldValues } from "react-hook-form";
import type { FormProps } from "@/types/components/shared/form";

// The one form wrapper (§1A.6): react-hook-form context + a native form with our own validation.
// method="dialog": pressed before the scripts are ready, the button does nothing. The browser's own
// way (GET) would put a phone number or password into the address bar. Search has its own `action`.
export function Form<T extends FieldValues>({
  form,
  onSubmit,
  onInvalid,
  children,
  className,
  ...rest
}: FormProps<T>) {
  return (
    <FormProvider {...form}>
      <form
        noValidate
        method={rest.action ? undefined : "dialog"}
        className={className}
        onSubmit={
          onSubmit
            ? form.handleSubmit(onSubmit, onInvalid)
            : (event) => event.preventDefault()
        }
        {...rest}
      >
        {children}
      </form>
    </FormProvider>
  );
}
