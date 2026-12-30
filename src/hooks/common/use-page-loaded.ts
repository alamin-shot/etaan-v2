"use client";

import { useEffect, useState } from "react";

import { pageLoaded } from "@/lib/dom/page-loaded";

// false until the page has loaded and is idle (lib/dom/page-loaded): for heavy extras that must wait.
export function usePageLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let mounted = true;
    void pageLoaded().then(() => {
      if (mounted) setLoaded(true);
    });
    return () => {
      mounted = false;
    };
  }, []);
  return loaded;
}
