import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { fill } from "@/lib/text/fill";
import type { SavedViewProps } from "@/types/components/shared/admin-workspace";

// One saved view: a link, and a way to remove it.
export function SavedView({ view, onRemove, removeLabel }: SavedViewProps) {
  return (
    <span className="inline-flex items-center">
      <Button
        href={view.href}
        prefetch={false}
        size="sm"
        variant={view.current ? "secondary" : "outline"}
        aria-current={view.current ? "page" : undefined}
      >
        {view.name}
      </Button>
      <IconButton
        label={fill(removeLabel, { name: view.name })}
        icon={<Icon name="close" size={16} />}
        size="sm"
        onClick={() => onRemove(view.name)}
      />
    </span>
  );
}
