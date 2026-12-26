import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { fill } from "@/lib/text/fill";
import type { ListItemCardProps } from "@/types/components/shared/admin-editor";

// One item of an ordered list in an editor: its name, up, down and remove, and its fields below.
export function ListItemCard({
  name,
  index,
  list,
  keep = false,
  t,
  children,
}: ListItemCardProps) {
  const button = { size: "sm", variant: "ghost" } as const;
  return (
    <li className="flex min-w-0 flex-col gap-4 rounded-control border border-border p-4">
      <div className="flex items-center gap-1">
        <h3 className="me-auto min-w-0 text-sm font-semibold break-words">
          {name}
        </h3>
        <IconButton
          label={fill(t.up, { name })}
          icon={<Icon name="chevron-up" />}
          disabled={index === 0}
          onClick={() => list.move(index, index - 1)}
          {...button}
        />
        <IconButton
          label={fill(t.down, { name })}
          icon={<Icon name="chevron-down" />}
          disabled={index === list.items.length - 1}
          onClick={() => list.move(index, index + 1)}
          {...button}
        />
        {keep ? null : (
          <IconButton
            label={fill(t.remove, { name })}
            icon={<Icon name="trash" />}
            onClick={() => list.remove(index)}
            {...button}
          />
        )}
      </div>
      {children}
    </li>
  );
}
