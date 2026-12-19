"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import type { UnsavedGuardState } from "@/types/hooks/admin-product-editor";

// Unsaved edits (D-262): a link to another page or Back asks first in our own dialog; closing or
// reloading the tab gets the browser's prompt (browsers allow no custom text there). Back works
// through one extra history entry: the first Back stays here and asks.
export function useUnsavedChangesGuard(dirty: boolean): UnsavedGuardState {
  const router = useRouter();
  const [target, setTarget] = useState<`/${string}` | "back" | null>(null);
  const dirtyRef = useRef(dirty);
  const leaving = useRef(false);
  // The extra entry is added once per editor (refs survive the dev double effect run).
  const twin = useRef(false);
  useEffect(() => {
    dirtyRef.current = dirty;
  }, [dirty]);
  useEffect(() => {
    if (!twin.current) {
      window.history.pushState(window.history.state, "", window.location.href);
      twin.current = true;
    }
    const onPop = () => {
      if (leaving.current || !twin.current) return;
      if (!dirtyRef.current) {
        twin.current = false;
        window.history.back();
        return;
      }
      window.history.pushState(window.history.state, "", window.location.href);
      setTarget("back");
    };
    const onUnload = (event: BeforeUnloadEvent) => {
      if (dirtyRef.current && !leaving.current) event.preventDefault();
    };
    const onClick = (event: MouseEvent) => {
      if (!dirtyRef.current || leaving.current || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const link =
        event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      event.preventDefault();
      event.stopPropagation();
      setTarget(`/${url.pathname.slice(1)}${url.search}`);
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("beforeunload", onUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("beforeunload", onUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return {
    open: target !== null,
    stay: () => setTarget(null),
    leave: () => {
      leaving.current = true;
      if (target === "back") window.history.go(-2);
      else if (target) router.push(target);
      setTarget(null);
    },
  };
}
