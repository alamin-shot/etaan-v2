import { LabelsPrintData } from "./LabelsPrintData";
import { PrintPage } from "@/components/shared/admin/print";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/orders/labels?ids=: one 10 × 15 cm label per parcel.
export function LabelsPrintView({ searchParams }: SearchViewProps) {
  return (
    <PrintPage>
      <LabelsPrintData searchParams={searchParams} />
    </PrintPage>
  );
}
