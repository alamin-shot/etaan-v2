"use client";

import { useId, useRef } from "react";

import { Calendar } from "@/components/ui/calendar";
import { FieldShell } from "@/components/ui/field";
import { Popover } from "@/components/ui/popover";
import { FieldTrigger } from "@/components/ui/field";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { formatIsoDate } from "@/lib/date/format-date";
import type { DatePickerProps } from "@/types/components/ui/calendar";

// Field + Calendar in a Popover (no third-party date UI, §1A.4b). Value is "YYYY-MM-DD".
export function DatePicker(props: DatePickerProps) {
  const {
    label,
    placeholder,
    hint,
    error,
    name,
    value,
    onChange,
    locale,
    className,
  } = props;
  const autoId = useId();
  const id = `${autoId}-date`;
  const { open, onClose, onToggle } = useDisclosure();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const choose = (iso: string) => {
    onChange(iso);
    onClose();
    triggerRef.current?.focus();
  };

  return (
    <FieldShell
      id={id}
      label={label}
      hint={hint}
      error={error}
      className={className}
    >
      <FieldTrigger
        ref={triggerRef}
        id={id}
        listId={`${id}-calendar`}
        open={open}
        hint={hint}
        error={error}
        popupRole="dialog"
        text={
          value
            ? formatIsoDate(value, locale, { dateStyle: "long" })
            : placeholder
        }
        isPlaceholder={!value}
        icon="calendar"
        onClick={onToggle}
      />
      {name ? <input type="hidden" name={name} value={value ?? ""} /> : null}
      <Popover
        open={open}
        onClose={onClose}
        anchorRef={triggerRef}
        id={`${id}-calendar`}
        role="dialog"
        label={label}
      >
        {open ? (
          <Calendar
            value={value}
            onChange={choose}
            min={props.min}
            max={props.max}
            locale={locale}
            labels={props.labels}
            today={props.today}
            focusOnMount
          />
        ) : null}
      </Popover>
    </FieldShell>
  );
}
