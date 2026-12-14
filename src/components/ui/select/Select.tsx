"use client";

import { useId } from "react";

import { SelectOptions } from "./SelectOptions";
import { FieldTrigger } from "@/components/ui/field";
import { FieldShell } from "@/components/ui/field";
import { Popover } from "@/components/ui/popover";
import { useListbox } from "@/hooks/common/use-listbox";
import type { SelectProps } from "@/types/components/ui/menu";

// Custom listbox select (Part 2d). A hidden input carries `name` for normal form posts.
export function Select(props: SelectProps) {
  const {
    label,
    options,
    value,
    onChange,
    placeholder,
    name,
    hint,
    error,
    disabled,
  } = props;
  const autoId = useId();
  const id = props.id ?? autoId;
  const listId = `${id}-listbox`;
  const {
    open,
    onClose,
    onToggle,
    triggerRef,
    listRef,
    choose,
    onTriggerKeyDown,
    onListKeyDown,
  } = useListbox(onChange);
  const current = options.find((option) => option.value === value);

  return (
    <FieldShell
      id={id}
      label={label}
      hint={hint}
      error={error}
      hideLabel={props.hideLabel}
      required={props.required}
      className={props.className}
    >
      <FieldTrigger
        ref={triggerRef}
        id={id}
        listId={listId}
        open={open}
        disabled={disabled}
        hint={hint}
        error={error}
        text={current?.label ?? placeholder}
        isPlaceholder={!current}
        onClick={onToggle}
        onKeyDown={onTriggerKeyDown}
      />
      {name ? <input type="hidden" name={name} value={value ?? ""} /> : null}
      <Popover
        open={open}
        onClose={onClose}
        anchorRef={triggerRef}
        matchWidth
        className="max-h-72"
      >
        {/* Keys are handled on the listbox (use-listbox). */}
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label}
          onKeyDown={onListKeyDown}
          className="py-1"
        >
          <SelectOptions options={options} value={value} onChoose={choose} />
        </ul>
      </Popover>
    </FieldShell>
  );
}
