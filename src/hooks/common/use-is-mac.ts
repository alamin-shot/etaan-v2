"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

// True on Apple devices (⌘ shortcuts); false on the server and during hydration.
export function useIsMac() {
  return useSyncExternalStore(subscribe, isMac, () => false);
}
