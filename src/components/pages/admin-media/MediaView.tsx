import { MediaData } from "./MediaData";
import { ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/media: every uploaded photo and where it shows.
export async function MediaView({ searchParams }: SearchViewProps) {
  const { media: t } = await getDictionary("adminOffice");
  return (
    <ModulePage title={t.heading} description={t.subtitle}>
      <MediaData searchParams={searchParams} />
    </ModulePage>
  );
}
