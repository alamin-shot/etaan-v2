"use client";

import { cloneElement } from "react";

import { useTooltip } from "@/hooks/common/use-tooltip";
import { cn } from "@/lib/cn";
import type { TooltipProps } from "@/types/components/ui/overlay";

// Short help text on hover or keyboard focus; the trigger is described by it.
export function Tooltip({ content, side = "top", children }: TooltipProps) {
  const { id, open, wrapperProps } = useTooltip();

  return (
    // The wrapper only listens for hover/focus bubbling up from the focusable child.

    <span className="relative inline-flex" {...wrapperProps}>
      {cloneElement(children, { "aria-describedby": id })}
      <span
        id={id}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 z-(--z-dropdown) w-max max-w-60 -translate-x-1/2 rounded-sm",
          "bg-bg-inverse px-2 py-1 text-xs text-fg-inverse",
          // Fade + small slide from the trigger side, both ways (visibility flips at the end of closing).
          "transition-[opacity,translate,visibility] duration-(--duration-fast) ease-out",
          side === "top" ? "bottom-full mb-2" : "top-full mt-2",
          open && "translate-y-0 opacity-100",
          !open && "invisible opacity-0",
          !open && (side === "top" ? "translate-y-1" : "-translate-y-1"),
        )}
      >
        {content}
      </span>
    </span>
  );
}
