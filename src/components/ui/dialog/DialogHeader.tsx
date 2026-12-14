import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { cn } from "@/lib/cn";
import type { DialogHeaderProps } from "@/types/components/ui/overlay";

export function DialogHeader({
  title,
  titleId,
  closeLabel,
  onClose,
  closePosition = "end",
}: DialogHeaderProps) {
  const start = closePosition === "start";
  return (
    <header
      className={cn(
        "flex items-center gap-4 border-b border-border",
        start
          ? "h-13 gap-2 px-gutter md:h-20"
          : "justify-between py-2 pr-2 pl-5",
      )}
    >
      <h2
        id={titleId}
        className={cn("text-sm font-bold caps", start && "order-last")}
      >
        {title}
      </h2>
      <IconButton
        label={closeLabel}
        icon={<Icon name="close" />}
        onClick={onClose}
        className={cn(start && "-ml-2.5")}
      />
    </header>
  );
}
