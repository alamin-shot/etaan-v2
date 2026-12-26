import {
  emptyCategoryForm,
  toCategoryCreate,
} from "@/lib/admin/categories/category-form-values";
import {
  toCourierForm,
  toCourierWrite,
} from "@/lib/admin/delivery/courier-form";
import { EMPTY_SUPPLIER } from "@/lib/admin/purchasing/supplier-form";
import { saveWithAddress } from "@/lib/admin/save-with-address";
import type { QuickAddKind, QuickAddValues } from "@/types/admin/quick-add";
import type { Result } from "@/types/api/result";

// Saves the new one with the call its own page uses; the rest of its details start empty.
export async function saveNew(
  kind: QuickAddKind,
  { name, phone, swatch, parentId, sizeSet }: QuickAddValues,
  productIds: readonly string[],
  key: string,
): Promise<Result<{ id: string; name: string }>> {
  switch (kind) {
    case "supplier": {
      const { createSupplier } = await import("@/services/admin/purchasing");
      return createSupplier({ ...EMPTY_SUPPLIER, name, phone }, key);
    }
    case "courier": {
      const { createCourier } = await import("@/services/admin/delivery");
      const courier = { ...toCourierForm(), name, phone };
      return createCourier(toCourierWrite(courier), key);
    }
    case "category": {
      const { createCategory } = await import("@/services/admin/categories");
      const values = { ...emptyCategoryForm(), name, parentId, sizeSet };
      return saveWithAddress(name, (slug) =>
        createCategory(toCategoryCreate({ ...values, slug }, false)),
      );
    }
    case "colour": {
      const { addChoice } = await import("@/services/admin/lists");
      return addChoice("colours", { name, swatch }, key);
    }
    case "collection": {
      const { createCollection } =
        await import("@/services/admin/product-tools");
      const body = { name, active: true, productIds: [...productIds] };
      return createCollection(body, key);
    }
  }
}
