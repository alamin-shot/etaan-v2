import { ExpensesData } from "./ExpensesData";
import { HeaderLink, ModulePage } from "@/components/shared/admin";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { REPEATING_HREF } from "@/lib/admin/office-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/expenses: what the shop pays besides goods.
export async function ExpensesView({ searchParams }: SearchViewProps) {
  const { expenses: t, repeating } = await getDictionary("adminOffice");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      actions={
        isModuleOn("repeating") ? (
          <HeaderLink href={REPEATING_HREF}>{repeating.link}</HeaderLink>
        ) : null
      }
    >
      <ExpensesData searchParams={searchParams} />
    </ModulePage>
  );
}
