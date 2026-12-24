"use client";

import { CategoryTableRow } from "./CategoryTableRow";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { CategoryGroupProps } from "@/types/components/pages/admin-categories";

// A group and its categories; the arrow folds them. Everything is open at first and in the HTML.
export function CategoryGroup({ head, rows, can, t }: CategoryGroupProps) {
  const { open, onToggle } = useDisclosure(true);
  return (
    <>
      <tbody>
        <CategoryTableRow
          row={head}
          can={can}
          t={t}
          fold={rows.length ? { open, onToggle } : undefined}
        />
      </tbody>
      {rows.length ? (
        <tbody hidden={!open}>
          {rows.map((row) => (
            <CategoryTableRow key={row.id} row={row} can={can} t={t} />
          ))}
        </tbody>
      ) : null}
    </>
  );
}
