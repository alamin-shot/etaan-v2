"use client";

import { useRouter } from "next/navigation";

import type { NewMenuProps } from "@/types/components/layout/admin-workspace";

// Goes to the page or form of the chosen kind.
export function useNewMenu(items: NewMenuProps["items"]) {
  const router = useRouter();
  return (id: string) => {
    const item = items.find((one) => one.id === id);
    if (item) router.push(item.href);
  };
}
