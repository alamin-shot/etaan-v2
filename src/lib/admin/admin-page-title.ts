import "server-only";

import type { Metadata } from "next";

import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { AdminTitleKey } from "@/types/admin/nav";

// Metadata of an admin page: its title only (the layout adds "· {brand} Admin" and noindex).
export async function adminPageTitle(key: AdminTitleKey): Promise<Metadata> {
  const t = await getDictionary("admin");
  return { title: t[key] };
}
