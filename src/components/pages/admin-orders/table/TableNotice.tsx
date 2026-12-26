import { cn } from "@/lib/cn";
import type { TableNoticeProps } from "@/types/components/pages/admin-orders";

// What the last action on ticked rows did.
export function TableNotice({ notice }: TableNoticeProps) {
  if (!notice) return null;
  const failed = notice.kind === "error";
  return (
    <p
      role={failed ? "alert" : "status"}
      className={cn("text-sm", failed ? "text-danger" : "text-success")}
    >
      {notice.text}
    </p>
  );
}
