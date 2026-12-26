import { Suspense } from "react";

import { NewLink } from "./NewLink";
import type { NewButtonProps } from "@/types/components/shared/admin-page";

// "New …" at the end of a title row. It waits for the session on its own; the page doesn't.
export function NewButton<T extends string>(props: NewButtonProps<T>) {
  return (
    <Suspense>
      <NewLink {...props} />
    </Suspense>
  );
}
