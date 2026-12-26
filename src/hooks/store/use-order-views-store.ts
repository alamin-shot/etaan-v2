"use client";

import { useStore } from "zustand";

import { orderViewsStore } from "@/store/admin/order-views/order-views-store";
import type { OrderViewsStore } from "@/types/store/order-views";

export const useOrderViewsStore = <T>(
  selector: (state: OrderViewsStore) => T,
) => useStore(orderViewsStore, selector);
