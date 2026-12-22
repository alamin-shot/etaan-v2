import { SeoView } from "@/components/pages/admin-seo";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("seoPagesTitle");

// SEO (L4, D-278): sitemap/robots status and the pages' search text.
export default function AdminSeoPage() {
  return <SeoView />;
}
