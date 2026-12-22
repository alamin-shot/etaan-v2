import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import type { ToastProps } from "@/types/components/shared/toast";

// One toast: an optional photo (decorative: the text says it all), text, an optional action (e.g. "View bag") and a close button. Read out politely; focus never moves to it.
export function Toast({ toast, closeLabel, onClose }: ToastProps) {
  return (
    <li className="pointer-events-auto flex items-start gap-3 rounded-control border border-border bg-bg p-4 text-sm text-fg shadow-lg">
      {toast.image ? (
        <Image
          src={toast.image.src}
          alt=""
          width={40}
          height={50}
          sizes="40px"
          className="h-12.5 w-10 shrink-0 object-cover"
        />
      ) : null}
      <p className="flex-1 self-center">{toast.message}</p>
      {toast.action ? (
        <Button
          variant="link"
          size="sm"
          onClick={() => {
            toast.action?.onClick();
            onClose(toast.id);
          }}
        >
          {toast.action.label}
        </Button>
      ) : null}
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
