import type { AdminOrderText } from "@/types/components/pages/admin-order";
import type { StockEditText } from "@/types/components/pages/admin-stock";
import type { AdminOverviewText } from "@/types/components/shared/admin";
import type { StaffCodeText, StaffLoginText } from "@/types/forms/admin";
import type { CategoryEditorErrors } from "@/types/forms/admin-category";
import type { PageSeoEditorErrors } from "@/types/forms/admin-page-seo";
import type { ProductEditorErrors } from "@/types/forms/admin-product";

// Module-level loaders: the staff form schemas load on the first check (§3.1).
const forms = () => import("@/validations/admin/staff-login-form-schemas");

export const loadStaffLoginSchema = async (t: StaffLoginText) =>
  (await forms()).createStaffLoginSchema(t);

export const loadStaffCodeSchema = async (t: StaffCodeText) =>
  (await forms()).createStaffCodeSchema(t);

export const loadOverviewRangeSchema = async (t: AdminOverviewText) =>
  (
    await import("@/validations/admin/overview-range-schema")
  ).createOverviewRangeSchema(t);

export const loadProductFormSchema = async (t: ProductEditorErrors) =>
  (
    await import("@/validations/admin/product-form-schema")
  ).createProductFormSchema(t);

export const loadCategoryFormSchema = async (t: CategoryEditorErrors) =>
  (
    await import("@/validations/admin/category-form-schema")
  ).createCategoryFormSchema(t);

export const loadPageSeoFormSchema = async (t: PageSeoEditorErrors) =>
  (
    await import("@/validations/admin/page-seo-form-schema")
  ).createPageSeoFormSchema(t);

export const loadStockFormSchema = async (t: StockEditText["errors"]) =>
  (await import("@/validations/admin/stock-form-schema")).createStockFormSchema(
    t,
  );

const orderForms = () => import("@/validations/admin/order-form-schemas");

export const loadShipSchema = async (t: AdminOrderText["errors"]) =>
  (await orderForms()).createShipFormSchema(t);

export const loadCancelSchema = async (t: AdminOrderText["errors"]) =>
  (await orderForms()).createCancelFormSchema(t);

export const loadNoteSchema = async (t: AdminOrderText["errors"]) =>
  (await orderForms()).createNoteFormSchema(t);
