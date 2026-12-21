import { cn } from "@/lib/cn";
import { initials } from "@/lib/text/initials";
import type { AvatarProps } from "@/types/components/ui/avatar";

// Round tile with a person's initials. Decorative: the name always stands next to it or on the
// button around it. The letters are drawn with CSS, so they never count as that button's label.
export function Avatar({ name, className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      data-initials={initials(name)}
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-accent-soft text-xs font-semibold text-accent select-none before:content-[attr(data-initials)]",
        className,
      )}
    />
  );
}
