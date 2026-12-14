import "server-only";

import { getSizeGuideCached } from "@/services/catalog/get-size-guide-cached";
import { listSizeGuidesCached } from "@/services/catalog/list-size-guides-cached";
import type { SizeGuide } from "@/types/api/catalog";
import type { Locale } from "@/types/i18n/locale";

// Every guide for the size guide page. A failure goes to the error boundary.
export async function getAllSizeGuides(locale: Locale): Promise<SizeGuide[]> {
  const list = await listSizeGuidesCached(locale);
  if (!list.ok) throw new Error(`Size guides ${list.error.code}`);
  return Promise.all(
    list.data.map(async ({ id }) => {
      const guide = await getSizeGuideCached(id, locale);
      if (!guide.ok) throw new Error(`Size guide ${id} ${guide.error.code}`);
      return guide.data;
    }),
  );
}
