import { Suspense } from "react";

import { PageSeoEditorView } from "@/components/pages/admin-seo-editor";
import { Skeleton } from "@/components/ui/skeleton";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("seoPageTitle");

// One page's search text (L4, D-278): dynamic per request; the form streams into this hole.
export default function AdminPageSeoPage({
  params,
}: PageProps<"/admin/seo/pages/[page]">) {
  return (
    <Suspense
      fallback={<Skeleton className="h-[34rem] max-w-3xl rounded-card" />}
    >
      <PageSeoEditorView params={params} />
    </Suspense>
  );
}
