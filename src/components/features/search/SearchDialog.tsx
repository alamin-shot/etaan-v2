"use client";

import { SearchField } from "./SearchField";
import { SearchSuggestions } from "./SearchSuggestions";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useDialogElement } from "@/hooks/common/use-dialog-element";
import { useSearchDialog } from "@/hooks/search/use-search-dialog";
import type { SearchDialogProps } from "@/types/components/features/search";

// Suggestions as you type (D-140, D-217): full screen on phones, a panel under the top edge over the
// dimmed page on desktop. Native <dialog>: focus starts in the field, Esc closes and returns it.
export function SearchDialog(props: SearchDialogProps) {
  const { locale, labels } = props;
  const search = useSearchDialog(locale, labels.tooShort);
  const ref = useDialogElement(search.open, search.onClose);
  const hasText = search.form.formState.isDirty;
  return (
    <dialog
      ref={ref}
      aria-label={labels.title}
      data-search=""
      className="ui-dialog mx-auto mt-0 mb-auto h-dvh max-h-dvh w-full max-w-full md:mt-4 md:h-fit md:max-h-[calc(100dvh-2rem)] md:max-w-4xl md:shadow-lg"
    >
      <div className="flex max-h-[inherit] flex-col max-md:h-full">
        <div className="flex items-start gap-1 border-b border-border p-4 pr-2">
          <SearchField
            form={search.form}
            onSubmit={search.onSubmit}
            locale={locale}
            labels={labels}
            onInput={(event) => search.onText(event.currentTarget.value)}
            className="min-w-0 flex-1"
          />
          {hasText ? (
            <IconButton
              label={labels.clear}
              icon={<Icon name="close-circle" />}
              onClick={search.onClear}
            />
          ) : null}
          <IconButton
            label={labels.close}
            icon={<Icon name="close" />}
            onClick={search.onClose}
          />
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 md:p-6">
          <SearchSuggestions {...props} suggestions={search.suggestions} />
        </div>
      </div>
    </dialog>
  );
}
