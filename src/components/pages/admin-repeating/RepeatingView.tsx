import { RepeatingData } from "./RepeatingData";
import { ModulePage } from "@/components/shared/admin";
import { expensesHref } from "@/lib/admin/office-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/expenses/repeating: what comes back every month.
export async function RepeatingView() {
  const { repeating: t } = await getDictionary("adminOffice");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      back={{ href: expensesHref(), label: t.back }}
    >
      <RepeatingData />
    </ModulePage>
  );
}
