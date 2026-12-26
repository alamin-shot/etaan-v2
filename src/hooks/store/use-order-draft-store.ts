"use client";

import { useStore } from "zustand";

import { orderDraftStore } from "@/store/admin/order-draft/order-draft-store";
import type { OrderDraftStore } from "@/types/store/order-draft";

export const useOrderDraftStore = <T>(
  selector: (state: OrderDraftStore) => T,
) => useStore(orderDraftStore, selector);
