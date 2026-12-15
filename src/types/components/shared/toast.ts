import type { Toast } from "@/types/store/ui-feedback";

export type ToastProps = {
  toast: Toast;
  closeLabel: string;
  onClose: (id: string) => void;
};

export type ToasterProps = { closeLabel: string };
