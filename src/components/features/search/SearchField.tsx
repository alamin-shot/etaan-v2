"use client";

import { Form, TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { searchUrl } from "@/lib/params/search/search-url";
import type { SearchFieldProps } from "@/types/forms/search";

// Search input + button. `action` makes it work before (or without) JavaScript.
export function SearchField({
  form,
  onSubmit,
  locale,
  labels,
  onInput,
  className,
}: SearchFieldProps) {
  return (
    <Form
      form={form}
      onSubmit={onSubmit}
      role="search"
      aria-label={labels.title}
      action={searchUrl(locale)}
      className={cn("flex items-start gap-2", className)}
    >
      <TextField
        name="q"
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        label={labels.field}
        placeholder={labels.field}
        hideLabel
        onInput={onInput}
        className="min-w-0 flex-1"
      />
      <Button type="submit" className="px-3 sm:px-5">
        <Icon name="search" size={20} className="sm:hidden" />
        <span className="max-sm:sr-only">{labels.submit}</span>
      </Button>
    </Form>
  );
}
