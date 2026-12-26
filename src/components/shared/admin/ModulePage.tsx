import { Suspense } from "react";

import { PageHeader } from "./PageHeader";
import { ListSkeleton } from "./list/ListSkeleton";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { ModulePageProps } from "@/types/components/shared/admin-page";

// The frame of an admin page (plan 24): the heading paints with the shell, the content streams into
// its own hole. Editors get a link back to their list.
export function ModulePage<T extends string>({
  title,
  description,
  actions,
  back,
  skeleton,
  narrow = false,
  children,
}: ModulePageProps<T>) {
  return (
    <div className={cn("flex flex-col gap-6", narrow && "max-w-3xl")}>
      <div className="flex flex-col gap-2">
        {back ? (
          <Button
            href={back.href}
            variant="link"
            size="sm"
            iconLeft={<Icon name="chevron-left" />}
            className="self-start"
          >
            {back.label}
          </Button>
        ) : null}
        <PageHeader title={title} description={description}>
          {actions ? (
            <div className="flex flex-wrap items-center gap-2">{actions}</div>
          ) : null}
        </PageHeader>
      </div>
      <Suspense fallback={skeleton ?? <ListSkeleton top="tabs" />}>
        {children}
      </Suspense>
    </div>
  );
}
