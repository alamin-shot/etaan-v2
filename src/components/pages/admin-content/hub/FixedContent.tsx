import { HubPanel } from "./HubPanel";
import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { pageData } from "@/lib/admin/page-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { listSizeGuidesCached } from "@/services/catalog/list-size-guides-cached";

// The seven pages and the shop's size guides, while nothing can be added.
export async function FixedContent() {
  const [{ groups, pages }, guides] = await Promise.all([
    getDictionary("adminContent"),
    listSizeGuidesCached(),
  ]);
  return (
    <>
      <HubPanel
        id="content-pages"
        title={groups.pages}
        items={CONTENT_PAGE_SLUGS.map((slug) => ({
          href: `/admin/content/pages/${slug}`,
          label: pages[slug],
        }))}
      />
      <HubPanel
        id="content-guides"
        title={groups.guides}
        items={pageData(guides, "Size guides").map(({ id, title }) => ({
          href: `/admin/content/size-guides/${id}`,
          label: title,
        }))}
      />
    </>
  );
}
