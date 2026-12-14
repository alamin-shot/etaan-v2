"use client";

import { useEffect, useRef, useState } from "react";

import { addDays, addMonths, isWithin } from "@/lib/date/iso-date";
import type { CalendarOptions } from "@/types/components/ui/calendar";

const STEPS: Record<string, (iso: string, firstDay: number) => string> = {
  ArrowLeft: (iso) => addDays(iso, -1),
  ArrowRight: (iso) => addDays(iso, 1),
  ArrowUp: (iso) => addDays(iso, -7),
  ArrowDown: (iso) => addDays(iso, 7),
  PageUp: (iso) => addMonths(iso, -1),
  PageDown: (iso) => addMonths(iso, 1),
  Home: (iso, first) =>
    addDays(iso, -((new Date(iso).getUTCDay() - first + 7) % 7)),
  End: (iso, first) =>
    addDays(iso, 6 - ((new Date(iso).getUTCDay() - first + 7) % 7)),
};

// Date grid keyboard pattern: arrows by day/week, PageUp/PageDown by month, Home/End to the week's
// ends; the shown month follows the focused day (visual state, §10.5).
export function useCalendar({
  value,
  onChange,
  min,
  max,
  today,
  firstDay,
  focusOnMount,
}: CalendarOptions) {
  const [focused, setFocused] = useState(value ?? today);
  const gridRef = useRef<HTMLDivElement>(null);
  const moved = useRef(Boolean(focusOnMount));

  useEffect(() => {
    if (!moved.current) return;
    gridRef.current
      ?.querySelector<HTMLElement>(`[data-iso="${focused}"]`)
      ?.focus();
  }, [focused]);

  const onKeyDown = (event: { key: string; preventDefault: () => void }) => {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const next = step(focused, firstDay);
    moved.current = true;
    if (isWithin(next, min, max)) setFocused(next);
  };

  const showMonth = (months: number) =>
    setFocused((iso) => addMonths(iso, months));

  const pick = (iso: string) => {
    setFocused(iso);
    onChange(iso);
  };

  return {
    focused,
    month: focused.slice(0, 7),
    gridRef,
    onKeyDown,
    showMonth,
    pick,
  };
}
