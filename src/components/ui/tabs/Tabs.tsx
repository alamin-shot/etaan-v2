"use client";

import { useId } from "react";

import { TabIndicator } from "./TabIndicator";
import { tabClasses, tabListClasses } from "./tab-classes";
import { TabsPanels } from "./TabsPanels";
import { useTabsKeyboard } from "@/hooks/common/use-tabs-keyboard";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import type { TabsProps } from "@/types/components/ui/tabs";

// In-page tabs (ARIA tabs pattern): arrow keys move and select, Home/End jump; one panel shown.
// The underline slides and the panel slides in from the side of the change (D-206).
export function Tabs({
  label,
  items,
  value,
  onChange,
  variant = "underline",
  className,
}: TabsProps) {
  const baseId = useId();
  const { listRef, onKeyDown } = useTabsKeyboard(onChange);

  return (
    <div className={className}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className={tabListClasses[variant]}
      >
        {items.map((item) => (
          <button
            key={item.id}
            id={`${baseId}-tab-${item.id}`}
            type="button"
            role="tab"
            data-id={item.id}
            aria-selected={item.id === value}
            aria-controls={`${baseId}-panel-${item.id}`}
            tabIndex={item.id === value ? 0 : -1}
            onClick={() => onChange(item.id)}
            className={cn(
              tabClasses[variant],
              variant === "underline" && "px-0",
            )}
          >
            {item.label}
            {item.note ? (
              <Badge size="sm" variant="warning" className="ms-2">
                {item.note}
              </Badge>
            ) : null}
          </button>
        ))}
        {variant === "underline" ? <TabIndicator value={value} /> : null}
      </div>
      <TabsPanels items={items} value={value} baseId={baseId} />
    </div>
  );
}
