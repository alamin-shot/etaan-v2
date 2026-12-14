import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { AccordionProps } from "@/types/components/ui/disclosure";

// Native <details>/<summary>: works without JavaScript, keyboard and screen readers built in,
// content stays in the HTML for SEO (FAQ, product details). Server component.
export function Accordion({
  items,
  variant = "multiple",
  name,
  className,
}: AccordionProps) {
  return (
    <div className={cn("border-t border-border", className)}>
      {items.map((item) => (
        <details
          key={item.id}
          name={variant === "single" ? name : undefined}
          open={item.defaultOpen}
          className="ui-accordion group border-b border-border"
        >
          <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium caps [&::-webkit-details-marker]:hidden">
            {item.title}
            <Icon
              name="plus"
              size={16}
              className="transition-transform duration-(--duration-slow) ease-out group-open:rotate-45"
            />
          </summary>
          <div className="pb-5 text-sm text-fg-muted">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
