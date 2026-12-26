import { RepeatingForm } from "./RepeatingForm";
import { RepeatingTable } from "./RepeatingTable";
import { expenseKinds } from "@/lib/admin/lists/fixed-choices";
import { REPEATING_HREF } from "@/lib/admin/office-href";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { repeatingListSchema } from "@/validations/api/admin/repeating-expense-schemas";

export async function RepeatingData() {
  const [{ permissions }, admin, office, result] = await Promise.all([
    requirePermission("expenses.view", REPEATING_HREF),
    getDictionary("admin"),
    getDictionary("adminOffice"),
    staffData(
      { method: "GET", path: "/admin/repeating-expenses" },
      repeatingListSchema,
    ),
  ]);
  const { items } = pageData(result, "Repeating expenses");
  const texts = {
    kinds: await expenseKinds(office),
    t: office.repeating,
    words: office.expenses,
    ui: uiText(admin),
  };
  return (
    <>
      {permissions.includes("expenses.create") ? (
        <div>
          <RepeatingForm expense={null} {...texts} />
        </div>
      ) : null}
      <RepeatingTable
        items={items}
        can={{
          edit: permissions.includes("expenses.edit"),
          delete: permissions.includes("expenses.delete"),
        }}
        texts={texts}
        t={admin.list}
      />
    </>
  );
}
