import type { MouseEvent } from "react";

import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { productEditorHref } from "@/lib/admin/products/editor-values";
import { fill } from "@/lib/text/fill";
import type { RowActionsProps } from "@/types/components/pages/admin-products";

// The end of a product row (D-277): Edit, and ⋯ for the menu that all rows share.
export function RowActions({ row, actions, t }: RowActionsProps) {
  const { menu } = actions;
  const name = { name: row.name };
  return (
    <div className="flex items-center justify-end gap-1">
      <Button
        href={productEditorHref(row.id)}
        prefetch={false}
        variant="ghost"
        size="sm"
        iconLeft={<AdminIcon name="edit" size={16} />}
        aria-label={fill(t.editNamed, name)}
      >
        {t.edit}
      </Button>
      {actions.canOpenMenu ? (
        <IconButton
          icon={<AdminIcon name="more" />}
          variant="ghost"
          size="sm"
          label={fill(t.more, name)}
          aria-haspopup="menu"
          aria-expanded={menu.open && menu.row?.id === row.id}
          onClick={(event: MouseEvent<HTMLButtonElement>) =>
            menu.toggle(row, event.currentTarget)
          }
        />
      ) : null}
    </div>
  );
}
