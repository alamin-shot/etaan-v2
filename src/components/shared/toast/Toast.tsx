import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import type { ToastProps } from "@/types/components/shared/toast";

// One toast: text and a close button. Read out politely; focus never moves to it.
export function Toast({ toast, closeLabel, onClose }: ToastProps) {
  return (
    <li className="rounded-md bg-surface pointer-events-auto flex items-start gap-3 border border-border p-4 text-sm text-fg shadow-lg">
      <p className="flex-1">{toast.message}</p>
      <IconButton
        label={closeLabel}
        icon={<Icon name="close" />}
        variant="ghost"
        size="sm"
        onClick={() => onClose(toast.id)}
      />
    </li>
  );
}
