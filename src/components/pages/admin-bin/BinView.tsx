import { BinData } from "./BinData";
import { ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/bin.
export async function BinView({ searchParams }: SearchViewProps) {
  const { bin: t } = await getDictionary("adminTools");
  return (
    <ModulePage title={t.heading} description={t.subtitle}>
      <BinData searchParams={searchParams} />
    </ModulePage>
  );
}
