"use client";

import { MenuLinkFields } from "./MenuLinkFields";
import { OrderedList } from "@/components/shared/admin/editor";
import { newMenuLink } from "@/lib/admin/content/menu-form";
import type { MenuLinksProps } from "@/types/components/pages/admin-shop-menu";

// A list of links staff order, shorten and extend.
export function MenuLinks({ name, max, targets, t }: MenuLinksProps) {
  return (
    <OrderedList
      name={name}
      itemName={t.link}
      max={max}
      add={t.addLink}
      empty={newMenuLink}
      t={t.list}
    >
      {(path) => <MenuLinkFields path={path} targets={targets} t={t} />}
    </OrderedList>
  );
}
