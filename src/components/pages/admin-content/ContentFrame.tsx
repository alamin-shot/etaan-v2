import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ContentFrameProps } from "@/types/components/pages/admin-content";

// The frame of one content editor: back to all content, and the page in the shop.
export async function ContentFrame({
  title,
  description,
  shopHref,
  children,
}: ContentFrameProps) {
  const t = await getDictionary("adminContent");
  return (
    <ModulePage
      title={title}
      description={description}
      back={{ href: "/admin/content", label: t.back }}
      skeleton={<EditorSkeleton />}
      actions={
        shopHref ? (
          <Button href={shopHref} target="_blank" variant="outline" size="sm">
            {t.openShop}
          </Button>
        ) : null
      }
      narrow
    >
      {children}
    </ModulePage>
  );
}
