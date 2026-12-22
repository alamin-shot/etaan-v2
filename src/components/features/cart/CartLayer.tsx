"use client";

import dynamic from "next/dynamic";

import { useCartDrawer } from "@/hooks/cart/use-cart-drawer";
import { useCartOwnerChange } from "@/hooks/cart/use-cart-owner-change";
import type { CartLayerProps } from "@/types/components/features/cart";

const CartDrawerView = dynamic(() =>
  import("./CartDrawerView").then((m) => m.CartDrawerView),
);

// The bag drawer for every page (L5). Its code loads only once it is first opened.
export function CartLayer({ labels }: CartLayerProps) {
  useCartOwnerChange();
  const drawer = useCartDrawer();
  if (!drawer.open && !drawer.cart) return null;
  return <CartDrawerView {...drawer} labels={labels} />;
}
