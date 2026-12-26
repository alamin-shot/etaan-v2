import "server-only";

import { EXPENSE_CATEGORIES } from "@/constants/admin/expenses";
import { ORDER_TAGS } from "@/constants/admin/order-desk";
import { RETURN_REASONS } from "@/constants/admin/returns";
import { listChoices } from "@/lib/admin/lists/list-choices";
import type { OfficeText } from "@/types/forms/admin-office";
import type { OrderDeskText } from "@/types/forms/admin-order-desk";
import type { ReturnsText } from "@/types/forms/admin-return";

// The three lists that exist without the shop's own.
export const expenseKinds = (t: OfficeText) =>
  listChoices({
    kind: "expense-kinds",
    ids: EXPENSE_CATEGORIES,
    names: t.expenses.categories,
  });
export const orderTags = (t: OrderDeskText) =>
  listChoices({ kind: "order-tags", ids: ORDER_TAGS, names: t.tag });
export const returnReasons = (t: ReturnsText) =>
  listChoices({
    kind: "return-reasons",
    ids: RETURN_REASONS,
    names: t.reason,
  });
