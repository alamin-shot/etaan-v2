"use client";

import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useItemProblems } from "@/hooks/admin/common/use-item-problems";
import { itemHref } from "@/lib/admin/items/item-href";
import { problemText } from "@/lib/admin/problem-text";
import type { ItemProblemsProps } from "@/types/components/shared/admin-items";

// What could not be done, for each thing the reason and where it is used, with links.
export function ItemProblems({ t }: ItemProblemsProps) {
  const { problems, close } = useItemProblems();
  if (!problems) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-card border border-danger p-4 text-sm"
    >
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-danger">{problems.text}</p>
        <ul className="flex flex-col gap-1">
          {problems.items.map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong>:{" "}
              {problemText(item, t.reasons, t.failed)}
              {item.uses.map((use) => {
                const href = itemHref(use.kind, use.id);
                return href ? (
                  <Link
                    key={`${use.kind}-${use.id}`}
                    href={href}
                    className="ms-2 underline underline-offset-4"
                  >
                    {use.label}
                  </Link>
                ) : (
                  <span key={`${use.kind}-${use.id}`} className="ms-2">
                    {use.label}
                  </span>
                );
              })}
            </li>
          ))}
        </ul>
      </div>
      <IconButton
        label={t.close}
        icon={<Icon name="close" />}
        variant="ghost"
        size="sm"
        onClick={close}
      />
    </div>
  );
}
