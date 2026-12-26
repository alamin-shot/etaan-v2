"use client";

import { LazyDeleteDialog } from "./LazyDeleteDialog";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useCategoryRow } from "@/hooks/admin/categories/use-category-row";
import { fill } from "@/lib/text/fill";
import type { CategoryRowProps } from "@/types/components/pages/admin-categories";

// Move up / down within its group and delete (empty only, after a confirm), L3.
export function CategoryRowActions({ row, can, t }: CategoryRowProps) {
  const c = t.categories;
  const actions = useCategoryRow(row.id, c);
  const name = { name: row.name };
  return (
    <div className="flex items-center justify-end gap-1">
      {can.edit ? (
        <>
          <IconButton
            icon={<Icon name="chevron-up" />}
            variant="ghost"
            size="sm"
            label={fill(c.moveUp, name)}
            disabled={actions.moving}
            onClick={() => actions.move("up")}
          />
          <IconButton
            icon={<Icon name="chevron-down" />}
            variant="ghost"
            size="sm"
            label={fill(c.moveDown, name)}
            disabled={actions.moving}
            onClick={() => actions.move("down")}
          />
        </>
      ) : null}
      {can.arrange && row.productCount ? (
        <Button
          href={`/admin/products/arrange?category=${encodeURIComponent(row.id)}`}
          prefetch={false}
          variant="ghost"
          size="sm"
          aria-label={fill(c.arrangeNamed, name)}
        >
          {c.arrange}
        </Button>
      ) : null}
      {can.delete && row.deletable ? (
        <IconButton
          icon={<Icon name="trash" />}
          variant="ghost"
          size="sm"
          label={fill(c.delete, name)}
          onClick={actions.askDelete}
        />
      ) : null}
      {actions.error ? (
        <p role="alert" className="text-sm text-danger">
          {actions.error}
        </p>
      ) : null}
      {actions.deleteAsked ? (
        <LazyDeleteDialog name={row.name} actions={actions} t={t} />
      ) : null}
    </div>
  );
}
