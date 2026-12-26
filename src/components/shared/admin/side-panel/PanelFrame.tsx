import { Suspense } from "react";

import { SidePanel } from "./SidePanel";
import { Skeleton } from "@/components/ui/skeleton";
import type { PanelFrameProps } from "@/types/components/shared/admin-side-panel";

// The quick view of a list page: open while the address names a row; its content streams in.
export function PanelFrame({ id, children, ...panel }: PanelFrameProps) {
  return (
    <SidePanel {...panel}>
      {id ? (
        <Suspense key={id} fallback={<Skeleton className="h-96 w-full" />}>
          {children}
        </Suspense>
      ) : null}
    </SidePanel>
  );
}
