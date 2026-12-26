import { Suspense } from "react";

import { RoleData } from "./RoleData";
import { EditorSkeleton } from "@/components/shared/admin";
import type { ItemViewProps } from "@/types/components/shared/admin-page";

// /admin/staff/roles/{id}: the role's name is its heading, so all of it streams in.
export const RoleView = ({ params }: ItemViewProps) => (
  <Suspense fallback={<EditorSkeleton />}>
    <RoleData params={params} />
  </Suspense>
);
