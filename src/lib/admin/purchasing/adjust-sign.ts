import type { AdjustFormValues } from "@/types/forms/admin-stock-adjust";

// Most reasons say the direction themselves; only "other" asks.
export const adjustSign = ({
  reason,
  direction,
}: Pick<AdjustFormValues, "direction"> & { reason: string }) =>
  reason === "found" || (reason === "other" && direction === "add") ? 1 : -1;
