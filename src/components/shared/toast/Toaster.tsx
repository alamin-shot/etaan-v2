"use client";

import { Toast } from "./Toast";
import { useToasts } from "@/hooks/ui/use-toasts";
import type { ToasterProps } from "@/types/components/shared/toast";

// The app's only toast area (bottom, above everything but the loader overlay). The live region
// is always in the page so screen readers announce new toasts.
export function Toaster({ closeLabel }: ToasterProps) {
  const { toasts, dismiss } = useToasts();
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-(--z-toast) mx-auto max-w-md p-4"
    >
      <ol className="flex flex-col gap-2">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            toast={toast}
            closeLabel={closeLabel}
            onClose={dismiss}
          />
        ))}
      </ol>
    </div>
  );
}
