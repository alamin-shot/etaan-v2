import type { ProductFormValues } from "@/types/forms/admin-product";

export type StockFormLine = ProductFormValues["stock"][number];
// The form's default stock (what the editor loaded), as react-hook-form types it.
export type StockLoaded =
  readonly (Partial<StockFormLine> | undefined)[] | undefined;

// Stock first (L2, D-267): `ok` false = stopped (stale or failed, already shown).
export type StockSaveResult =
  { ok: true; stock: StockFormLine[] | null } | { ok: false };
