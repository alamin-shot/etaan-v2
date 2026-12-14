"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// false on the server and during hydration, true right after: for values only the browser knows.
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
