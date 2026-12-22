import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { EditorTitleProps } from "@/types/components/shared/admin-panel";

// The top of an editor page: a link back to the list, the item's name and its badges.
export function EditorTitle<T extends string>({
  backHref,
  backLabel,
  title,
  children,
}: EditorTitleProps<T>) {
  return (
    <div className="flex flex-col gap-2">
      <Button
        href={backHref}
        variant="link"
        size="sm"
        iconLeft={<Icon name="chevron-left" />}
        className="self-start"
      >
        {backLabel}
      </Button>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-xl font-bold">{title}</h1>
        {children}
      </div>
    </div>
  );
}
