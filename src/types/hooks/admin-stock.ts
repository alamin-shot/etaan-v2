import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { AdminProductDetail } from "@/types/api/admin/products";
import type {
  StockButtonProps,
  StockEditText,
} from "@/types/components/pages/admin-stock";
import type { SkuGridProps } from "@/types/components/shared/admin-product";
import type { StockFormLine } from "@/types/hooks/admin-product-stock";

export type StockFormValues = { stock: StockFormLine[] };

export type QuickStockInput = Pick<StockButtonProps, "colours"> & {
  id: string;
  onClose: () => void;
  t: StockEditText;
};

export type QuickStockState = {
  form: UseFormReturn<StockFormValues>;
  /** Null while the numbers load. */
  grid: Pick<SkuGridProps, "colours" | "sizes" | "stockIndex"> | null;
  error: string | null;
  saving: boolean;
  load: () => void;
  onSubmit: SubmitHandler<StockFormValues>;
};

export type LoadedStock = Pick<
  AdminProductDetail,
  "colours" | "sizes" | "stock"
>;
