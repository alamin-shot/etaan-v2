"use client";

import { useProductsNotice } from "@/hooks/admin/products/use-products-notice";
import { cn } from "@/lib/cn";

// "2 products updated." above the list, also when the list is empty afterwards.
export function ProductsNotice() {
  const notice = useProductsNotice();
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
