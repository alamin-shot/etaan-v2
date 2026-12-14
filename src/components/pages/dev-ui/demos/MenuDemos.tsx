"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Dropdown } from "@/components/ui/dropdown";
import { Popover } from "@/components/ui/popover";
import { Select } from "@/components/ui/select";
import { Tooltip } from "@/components/ui/tooltip";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";

export function MenuDemos({ copy }: PreviewSectionContentProps) {
  const [sort, setSort] = useState<string>();
  const pop = useDisclosure();
  const anchor = useRef<HTMLButtonElement>(null);
  const sortOptions = [
    { value: "newest", label: copy.newest },
    { value: "price-asc", label: copy.priceLow },
    { value: "price-desc", label: copy.priceHigh, disabled: true },
  ];
  const accountItems = [
    { id: "orders", label: copy.orders, icon: "bag" as const },
    { id: "wishlist", label: copy.wishlist, icon: "heart" as const },
    { id: "signout", label: copy.signOut },
  ];

  return (
    <div className="flex flex-wrap items-end gap-4">
      <Select
        label={copy.sort}
        options={sortOptions}
        value={sort}
        onChange={setSort}
        placeholder={copy.choose}
        className="w-60"
      />
      <Dropdown label={copy.account} items={accountItems} />
      <Button
        ref={anchor}
        variant="outline"
        onClick={pop.onToggle}
        aria-expanded={pop.open}
      >
        {copy.popover}
      </Button>
      <Popover
        open={pop.open}
        onClose={pop.onClose}
        anchorRef={anchor}
        role="dialog"
        label={copy.popover}
        className="w-64 p-4 text-sm"
      >
        {copy.popoverText}
      </Popover>
      <Tooltip content={copy.tooltip}>
        <Button variant="ghost">{copy.info}</Button>
      </Tooltip>
    </div>
  );
}
